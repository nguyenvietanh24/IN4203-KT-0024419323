import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import type { Homestay } from '../types';
import { formatPrice } from '../utils/format';

interface HomestayCardProps {
  homestay: Homestay;
  isFavorite?: boolean;
  onPress?: () => void;
  onLongPress?: () => void;
}

// Thẻ hiển thị thông tin tóm tắt của một homestay theo bố cục hàng ngang
export default function HomestayCard({
  homestay,
  isFavorite = false,
  onPress,
  onLongPress,
}: HomestayCardProps) {
  // Lấy chữ cái đầu tiên của tên homestay để hiển thị trong ô vuông đại diện
  const firstLetter = homestay.name ? homestay.name.charAt(0).toUpperCase() : '?';

  return (
    <Pressable style={styles.card} onPress={onPress} onLongPress={onLongPress}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{firstLetter}</Text>
      </View>

      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {homestay.name}
          </Text>
          {isFavorite && <Text style={styles.heart}>♥</Text>}
        </View>
        <Text style={styles.area}>{homestay.area}</Text>
      </View>

      <Text style={styles.price}>{formatPrice(homestay.price)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: space.md,
    gap: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  info: {
    flex: 1,
    gap: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.ink,
    flexShrink: 1,
  },
  heart: {
    fontSize: 16,
    color: colors.accent,
  },
  area: {
    fontSize: 14,
    color: colors.mute,
  },
  price: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.brand,
  },
});
