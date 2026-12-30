import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, radius, space } from '../theme';
import type { BookingRecord, RootStackParamList } from '../types';
import { formatPrice } from '../utils/format';

interface ProfileScreenProps {
  bookings: BookingRecord[];
}

// Màn hình Tôi hiển thị danh sách lịch đặt phòng đã xác nhận
export default function ProfileScreen({ bookings }: ProfileScreenProps) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Lịch đặt phòng</Text>

      {bookings.length === 0 ? (
        <Text style={styles.emptyText}>Chưa có lịch đặt nào.</Text>
      ) : (
        <FlatList
          data={bookings}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <Pressable
              style={styles.bookingCard}
              onPress={() => navigation.navigate('Detail', { homestay: item.homestay })}
            >
              <View style={styles.cardHeader}>
                <View style={styles.titleBlock}>
                  <Text style={styles.homestayName}>{item.homestay.name}</Text>
                  <Text style={styles.areaText}>{item.homestay.area}</Text>
                </View>
                <Text style={styles.priceText}>{formatPrice(item.homestay.price)}</Text>
              </View>

              <View style={styles.divider} />

              <Text style={styles.infoLine}>
                Khách đặt: <Text style={styles.infoBold}>{item.customerName}</Text>
              </Text>
              <Text style={styles.infoLine}>
                Số điện thoại: <Text style={styles.infoBold}>{item.phone}</Text>
              </Text>
              <Text style={styles.infoLine}>
                Ăn sáng:{' '}
                <Text style={styles.infoBold}>{item.hasBreakfast ? 'Có' : 'Không'}</Text>
              </Text>
              <Text style={styles.timeText}>Đặt lúc: {item.bookedAt}</Text>
            </Pressable>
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
  bookingCard: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.md,
    gap: 6,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: space.sm,
  },
  titleBlock: {
    flex: 1,
    gap: 2,
  },
  homestayName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.ink,
  },
  areaText: {
    fontSize: 14,
    color: colors.mute,
  },
  priceText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.brand,
  },
  divider: {
    height: 1,
    backgroundColor: colors.bg,
    marginVertical: 4,
  },
  infoLine: {
    fontSize: 14,
    color: colors.mute,
  },
  infoBold: {
    fontWeight: 'bold',
    color: colors.ink,
  },
  timeText: {
    fontSize: 12,
    color: colors.mute,
    marginTop: 2,
  },
});
