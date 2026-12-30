import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import HomestayCard from '../components/HomestayCard';
import { fetchHomestays } from '../services/api';
import { colors, space } from '../theme';
import type { Homestay, RootStackParamList } from '../types';

interface FavoritesScreenProps {
  homestays: Homestay[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
}

// Màn hình Yêu thích liệt kê các homestay người dùng đã đánh dấu
export default function FavoritesScreen({
  homestays,
  favoriteIds,
  onToggleFavorite,
}: FavoritesScreenProps) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [localList, setLocalList] = useState<Homestay[]>(homestays);
  const [loading, setLoading] = useState<boolean>(homestays.length === 0);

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
        Alert.alert('Lỗi', 'Không thể tải danh sách yêu thích.');
      } finally {
        setLoading(false);
      }
    };

    loadFallback();
  }, [homestays]);

  const favoriteHomestays = localList.filter((item) => favoriteIds.includes(item.id));

  if (loading) {
    return (
      <View style={styles.loadingBox}>
        <ActivityIndicator size="large" color={colors.brand} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Homestay yêu thích</Text>

      {favoriteHomestays.length === 0 ? (
        <Text style={styles.emptyText}>Chưa có homestay yêu thích nào.</Text>
      ) : (
        <FlatList
          data={favoriteHomestays}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <HomestayCard
              homestay={item}
              isFavorite={true}
              onPress={() => navigation.navigate('Detail', { homestay: item })}
              onLongPress={() => onToggleFavorite(item.id)}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: space.lg,
    gap: space.md,
    backgroundColor: colors.bg,
  },
  loadingBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.ink,
  },
  emptyText: {
    fontSize: 16,
    color: colors.mute,
  },
  listContent: {
    gap: space.sm,
    paddingBottom: space.md,
  },
});
