import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import type { WebViewMessageEvent } from 'react-native-webview';
import type { Homestay } from '../types';
import { buildHomestayMapHtml } from '../utils/mapHtml';

export interface HomestayMapViewProps {
  homestays: Homestay[];
  favoriteIds: string[];
  selectedId: string | null;
  onSelectDetail: (homestay: Homestay) => void;
}

// Hiển thị bản đồ OpenStreetMap tương tác trên Android / iOS qua WebView
export default function HomestayMapView({
  homestays,
  favoriteIds,
  selectedId,
  onSelectDetail,
}: HomestayMapViewProps) {
  const html = buildHomestayMapHtml(homestays, favoriteIds, selectedId);

  const handleMessage = (event: WebViewMessageEvent) => {
    try {
      const parsed = JSON.parse(event.nativeEvent.data);
      if (parsed && parsed.type === 'OPEN_DETAIL' && typeof parsed.id === 'string') {
        const found = homestays.find((item) => item.id === parsed.id);
        if (found) {
          onSelectDetail(found);
        }
      }
    } catch {
      // Bỏ qua các thông điệp không thuộc định dạng JSON của bản đồ
    }
  };

  return (
    <View style={styles.container}>
      <WebView
        originWhitelist={['*']}
        source={{ html }}
        style={styles.webview}
        onMessage={handleMessage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
  webview: {
    flex: 1,
  },
});
