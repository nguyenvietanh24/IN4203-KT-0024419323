import { createElement, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import type { Homestay } from '../types';
import { buildHomestayMapHtml } from '../utils/mapHtml';

export interface HomestayMapViewProps {
  homestays: Homestay[];
  favoriteIds: string[];
  selectedId: string | null;
  onSelectDetail: (homestay: Homestay) => void;
}

// Hiển thị bản đồ OpenStreetMap tương tác trên trình duyệt Web bằng iframe
export default function HomestayMapView({
  homestays,
  favoriteIds,
  selectedId,
  onSelectDetail,
}: HomestayMapViewProps) {
  const html = buildHomestayMapHtml(homestays, favoriteIds, selectedId);

  useEffect(() => {
    const handleWindowMessage = (event: MessageEvent) => {
      if (typeof event.data !== 'string') {
        return;
      }
      try {
        const parsed = JSON.parse(event.data);
        if (parsed && parsed.type === 'OPEN_DETAIL' && typeof parsed.id === 'string') {
          const found = homestays.find((item) => item.id === parsed.id);
          if (found) {
            onSelectDetail(found);
          }
        }
      } catch {
        // Bỏ qua thông điệp từ các tiện ích trình duyệt bên ngoài
      }
    };

    window.addEventListener('message', handleWindowMessage);
    return () => {
      window.removeEventListener('message', handleWindowMessage);
    };
  }, [homestays, onSelectDetail]);

  return (
    <View style={styles.container}>
      {createElement('iframe', {
        title: 'Bản đồ Homestay',
        srcDoc: html,
        style: {
          border: 'none',
          width: '100%',
          height: '100%',
        },
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
});
