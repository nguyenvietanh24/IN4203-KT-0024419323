import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import HomestayMapView from '../components/HomestayMapView';
import { fetchHomestays } from '../services/api';
import { colors, radius, space } from '../theme';
import type { Homestay, RootStackParamList } from '../types';
import { distanceKm, SCHOOL } from '../utils/distance';
import { formatPrice } from '../utils/format';

interface MapScreenProps {
  homestays: Homestay[];
  favoriteIds: string[];
}

// Màn hình Bản đồ hiển thị vị trí Trường và các homestay kèm danh sách chọn nhanh
export default function MapScreen({ homestays, favoriteIds }: MapScreenProps) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [localList, setLocalList] = useState<Homestay[]>(homestays);
  const [loading, setLoading] = useState<boolean>(homestays.length === 0);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    if (homestays.length > 0) {
      setLocalList(homestays);
      setLoading(false);
      return;
    }

    const loadFallback = async () => {
      try {
        const data = await fetchHomestays();
        setLocalList(data);
      } catch {
        Alert.alert('Lỗi', 'Không thể tải dữ liệu bản đồ.');
      } finally {
        setLoading(false);
      }
    };

    loadFallback();
  }, [homestays]);

  // Sắp xếp homestay gần Trường lên trước ở thanh chọn nhanh bên dưới bản đồ
  const sortedList = [...localList].sort(
    (a, b) => distanceKm(SCHOOL, a) - distanceKm(SCHOOL, b)
  );

  if (loading) {
    return (
      <View style={styles.loadingBox}>
        <ActivityIndicator size="large" color={colors.brand} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.mapWrapper}>
        <HomestayMapView
          homestays={localList}
          favoriteIds={favoriteIds}
          selectedId={selectedId}
          onSelectDetail={(item) => navigation.navigate('Detail', { homestay: item })}
        />
      </View>

      <View style={styles.bottomSheet}>
        <Text style={styles.sheetHint}>
          Chạm thẻ để định vị trên bản đồ hoặc xem chi tiết:
        </Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={sortedList}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.chipList}
          renderItem={({ item }) => {
            const isSelected = selectedId === item.id;
            const km = distanceKm(SCHOOL, item).toFixed(1);
            return (
              <Pressable
                style={[styles.placeCard, isSelected && styles.placeCardSelected]}
                onPress={() => setSelectedId(item.id)}
              >
                <Text style={styles.placeName} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.placeMeta}>
                  {item.area} · {km} km
                </Text>
                <View style={styles.placeFooter}>
                  <Text style={styles.placePrice}>{formatPrice(item.price)}</Text>
                  <Pressable
                    onPress={() => navigation.navigate('Detail', { homestay: item })}
                    hitSlop={6}
                  >
                    <Text style={styles.detailLink}>Chi tiết →</Text>
                  </Pressable>
                </View>
              </Pressable>
            );
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  loadingBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
  },
  mapWrapper: {
    flex: 1,
  },
  bottomSheet: {
    backgroundColor: colors.bg,
    paddingVertical: space.sm,
    borderTopWidth: 1,
    borderTopColor: '#EADBC8',
    gap: space.sm,
  },
  sheetHint: {
    fontSize: 13,
    color: colors.mute,
    paddingHorizontal: space.md,
  },
  chipList: {
    paddingHorizontal: space.md,
    gap: space.sm,
  },
  placeCard: {
    width: 190,
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: 12,
    gap: 4,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  placeCardSelected: {
    borderColor: colors.brand,
  },
  placeName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.ink,
  },
  placeMeta: {
    fontSize: 13,
    color: colors.mute,
  },
  placeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  placePrice: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.brand,
  },
  detailLink: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.ink,
  },
});
