import type { Homestay } from '../types';
import { distanceKm, SCHOOL } from './distance';
import { formatPrice } from './format';

// Sinh mã HTML bản đồ Leaflet + OpenStreetMap (kèm sơ đồ dự phòng khi mất mạng)
export function buildHomestayMapHtml(
  homestays: Homestay[],
  favoriteIds: string[],
  selectedId: string | null
): string {
  const markersData = homestays.map((item) => ({
    id: item.id,
    name: item.name,
    area: item.area,
    priceText: formatPrice(item.price),
    lat: item.lat,
    lng: item.lng,
    kmText: distanceKm(SCHOOL, item).toFixed(1) + ' km',
    isFavorite: favoriteIds.includes(item.id),
  }));

  const payloadJson = JSON.stringify({
    school: SCHOOL,
    markers: markersData,
    selectedId,
  }).replace(/</g, '\\u003c');

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Bản đồ Homestay</title>
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    html, body, #map { width: 100%; height: 100%; background: #FFF9F4; }
    .pin-school {
      background: #4A3525; color: #FFFFFF; padding: 4px 8px; border-radius: 999px;
      font-size: 12px; font-weight: 700; white-space: nowrap; border: 2px solid #FFFFFF;
      box-shadow: 0 2px 6px rgba(0,0,0,0.22);
    }
    .pin-homestay {
      background: #F39C6B; color: #FFFFFF; padding: 4px 8px; border-radius: 999px;
      font-size: 12px; font-weight: 700; white-space: nowrap; border: 2px solid #FFFFFF;
      box-shadow: 0 2px 6px rgba(0,0,0,0.2);
    }
    .pin-homestay.fav { background: #F25C6E; }
    .popup-box { min-width: 170px; color: #4A3525; }
    .popup-title { font-size: 15px; font-weight: 700; margin-bottom: 2px; }
    .popup-meta { font-size: 12px; color: #9C8270; margin-bottom: 4px; }
    .popup-price { font-size: 14px; font-weight: 700; color: #F39C6B; margin-bottom: 8px; }
    .popup-btn {
      width: 100%; border: none; background: #F39C6B; color: #FFFFFF;
      padding: 7px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; cursor: pointer;
    }
    #fallback {
      display: none; width: 100%; height: 100%; padding: 16px;
      flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: #4A3525;
    }
  </style>
</head>
<body>
  <div id="map"></div>
  <div id="fallback"></div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    const DATA = ${payloadJson};

    function sendOpenDetail(id) {
      const msg = JSON.stringify({ type: 'OPEN_DETAIL', id: id });
      if (window.ReactNativeWebView && window.ReactNativeWebView.postMessage) {
        window.ReactNativeWebView.postMessage(msg);
      } else if (window.parent) {
        window.parent.postMessage(msg, '*');
      }
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    if (typeof L !== 'undefined') {
      const map = L.map('map').setView([DATA.school.lat, DATA.school.lng], 11);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; OpenStreetMap'
      }).addTo(map);

      const bounds = [[DATA.school.lat, DATA.school.lng]];

      const schoolIcon = L.divIcon({
        className: '',
        html: '<div class="pin-school">🏫 ĐH Đồng Tháp</div>',
        iconAnchor: [55, 16]
      });
      L.marker([DATA.school.lat, DATA.school.lng], { icon: schoolIcon })
        .addTo(map)
        .bindPopup('<b>Trường Đại học Đồng Tháp</b><br/>Điểm mốc trung tâm');

      const markerMap = {};
      DATA.markers.forEach(function(item) {
        bounds.push([item.lat, item.lng]);
        const heart = item.isFavorite ? ' ♥' : '';
        const cls = item.isFavorite ? 'pin-homestay fav' : 'pin-homestay';
        const icon = L.divIcon({
          className: '',
          html: '<div class="' + cls + '">' + escapeHtml(item.name) + heart + '</div>',
          iconAnchor: [45, 16]
        });

        const popupHtml =
          '<div class="popup-box">' +
            '<div class="popup-title">' + escapeHtml(item.name) + heart + '</div>' +
            '<div class="popup-meta">' + escapeHtml(item.area) + ' · Cách Trường ' + escapeHtml(item.kmText) + '</div>' +
            '<div class="popup-price">' + escapeHtml(item.priceText) + ' / đêm</div>' +
            '<button class="popup-btn" onclick="sendOpenDetail(\\'' + escapeHtml(item.id) + '\\')">Xem chi tiết</button>' +
          '</div>';

        const m = L.marker([item.lat, item.lng], { icon: icon }).addTo(map).bindPopup(popupHtml);
        markerMap[item.id] = { marker: m, item: item };
      });

      if (DATA.selectedId && markerMap[DATA.selectedId]) {
        const target = markerMap[DATA.selectedId];
        map.setView([target.item.lat, target.item.lng], 13);
        target.marker.openPopup();
      } else if (bounds.length > 1) {
        map.fitBounds(bounds, { padding: [36, 36] });
      }
    } else {
      document.getElementById('map').style.display = 'none';
      const fb = document.getElementById('fallback');
      fb.style.display = 'flex';
      fb.innerHTML = '<b>Không tải được nền bản đồ trực tuyến</b><span>Hãy kiểm tra kết nối mạng hoặc chọn homestay ở thanh bên dưới.</span>';
    }
  </script>
</body>
</html>`;
}
