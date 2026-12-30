import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import HomestayCard from '../components/HomestayCard';
import { fetchHomestays } from '../services/api';
import { colors, radius, space } from '../theme';
import type { Homestay, RootStackParamList } from '../types';

interface HomeScreenProps {
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onHomestaysLoaded?: (items: Homestay[]) => void;
}

export default function HomeScreen({
  favoriteIds,
  onToggleFavorite,
  onHomestaysLoaded,
}: HomeScreenProps) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [homestays, setHomestays] = useState<Homestay[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [keyword, setKeyword] = useState<string>('');

  // Gọi API giả lập tải danh sách homestay khi mở màn hình
  useEffect(() => {
    const loadHomestays = async () => {
      try {
        const data = await fetchHomestays();
        setHomestays(data);
        if (onHomestaysLoaded) {
          onHomestaysLoaded(data);
        }
      } catch {
        Alert.alert('Lỗi', 'Không thể tải danh sách homestay.');
      } finally {
        setLoading(false);
      }
    };

    loadHomestays();
  }, []);

  // Lọc danh sách theo từ khoá tìm kiếm không phân biệt hoa thường
  const filteredHomestays = homestays.filter((item) =>
    item.name.toLowerCase().includes(keyword.trim().toLowerCase())
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Tìm theo tên..."
        placeholderTextColor={colors.mute}
        value={keyword}
        onChangeText={setKeyword}
      />

      {!loading && (
        <Pressable
          style={styles.budgetButton}
          onPress={() => navigation.navigate('Budget', { homestays })}
        >
          <Text style={styles.budgetButtonText}>💰 Tìm theo ngân sách</Text>
        </Pressable>
      )}

      {loading ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color={colors.brand} />
        </View>
      ) : (
        <FlatList
          data={filteredHomestays}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <HomestayCard
              homestay={item}
              isFavorite={favoriteIds.includes(item.id)}
              onPress={() => navigation.navigate('Detail', { homestay: item })}
              onLongPress={() => onToggleFavorite(item.id)}
            />
          )}
          ListEmptyComponent={<Text style={styles.emptyText}>Không tìm thấy</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: space.md,
    gap: space.md,
    backgroundColor: colors.bg,
  },
  searchInput: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.mute,
    borderRadius: 12,
    paddingHorizontal: space.md,
    paddingVertical: 10,
    fontSize: 15,
    color: colors.ink,
  },
  budgetButton: {
    backgroundColor: colors.brand,
    paddingVertical: 12,
    paddingHorizontal: space.md,
    borderRadius: radius.pill,
    alignItems: 'center',
  },
  budgetButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  loadingBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    gap: space.sm,
    paddingBottom: space.md,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.mute,
    fontSize: 15,
    marginTop: space.lg,
  },
});
