import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';
import { distanceKm, SCHOOL } from '../utils/distance';
import { formatPrice } from '../utils/format';

type DetailScreenProps = NativeStackScreenProps<RootStackParamList, 'Detail'>;

// Màn hình hiển thị chi tiết homestay được truyền từ danh sách
export default function DetailScreen({ route, navigation }: DetailScreenProps) {
  const { homestay } = route.params;

  // Tính khoảng cách đường chim bay từ Trường tới homestay
  const distanceText = distanceKm(SCHOOL, homestay).toFixed(1) + ' km';

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.name}>{homestay.name}</Text>
        <Text style={styles.area}>Khu vực: {homestay.area}</Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Giá mỗi đêm:</Text>
          <Text style={styles.price}>{formatPrice(homestay.price)}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Cách Trường:</Text>
          <Text style={styles.distance}>{distanceText}</Text>
        </View>

        <View style={styles.descSection}>
          <Text style={styles.label}>Mô tả:</Text>
          <Text style={styles.desc}>{homestay.desc}</Text>
        </View>
      </View>

      <Pressable
        style={styles.bookButton}
        onPress={() => navigation.navigate('Booking', { homestay })}
      >
        <Text style={styles.bookButtonText}>Đặt phòng</Text>
      </Pressable>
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
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.lg,
    gap: space.sm,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.ink,
  },
  area: {
    fontSize: 15,
    color: colors.mute,
    marginBottom: space.sm,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.ink,
  },
  price: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.brand,
  },
  distance: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.ink,
  },
  descSection: {
    marginTop: space.sm,
    gap: 6,
  },
  desc: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.mute,
  },
  bookButton: {
    backgroundColor: colors.brand,
    paddingVertical: 14,
    borderRadius: radius.pill,
    alignItems: 'center',
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
