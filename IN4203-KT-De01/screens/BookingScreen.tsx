import { useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, radius, space } from '../theme';
import type { BookingRecord, RootStackParamList } from '../types';
import { formatPrice } from '../utils/format';

type BookingScreenProps = NativeStackScreenProps<RootStackParamList, 'Booking'> & {
  onAddBooking: (record: BookingRecord) => void;
};

interface FormErrors {
  name: string;
  phone: string;
}

// Định dạng thời điểm đặt phòng ngắn gọn (VD: 30/12/2026 09:35)
function formatCurrentTime(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} ` +
    `${pad(now.getHours())}:${pad(now.getMinutes())}`
  );
}

// Màn hình nhập thông tin đặt phòng và hộp thoại xác nhận
export default function BookingScreen({
  route,
  navigation,
  onAddBooking,
}: BookingScreenProps) {
  const { homestay } = route.params;

  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [hasBreakfast, setHasBreakfast] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({ name: '', phone: '' });
  const [showModal, setShowModal] = useState<boolean>(false);

  // Kiểm tra dữ liệu hợp lệ trước khi mở hộp thoại xác nhận
  const validate = (): boolean => {
    let nameError = '';
    let phoneError = '';

    if (name.trim().length === 0) {
      nameError = 'Họ tên không được để trống';
    }

    if (!/^0\d{9}$/.test(phone)) {
      phoneError = 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0';
    }

    setErrors({ name: nameError, phone: phoneError });
    return nameError === '' && phoneError === '';
  };

  const handleConfirmPress = () => {
    if (validate()) {
      setShowModal(true);
    }
  };

  // Xử lý khi người dùng bấm Đồng ý trong Modal: lưu lịch đặt và quay về danh sách
  const handleAgreeBooking = () => {
    onAddBooking({
      id: String(Date.now()),
      homestay,
      customerName: name.trim(),
      phone,
      hasBreakfast,
      bookedAt: formatCurrentTime(),
    });
    setShowModal(false);
    Alert.alert('Thành công', 'Đặt phòng thành công!');
    navigation.popToTop();
  };

  return (
    <View style={styles.container}>
      <View style={styles.formCard}>
        <Text style={styles.homestayTitle}>{homestay.name}</Text>
        <Text style={styles.homestayPrice}>{formatPrice(homestay.price)} / đêm</Text>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Họ tên</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập họ tên khách đặt..."
            placeholderTextColor={colors.mute}
            value={name}
            onChangeText={(text) => {
              setName(text);
              if (errors.name) {
                setErrors({ ...errors, name: '' });
              }
            }}
          />
          {errors.name !== '' && <Text style={styles.errorText}>{errors.name}</Text>}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Số điện thoại</Text>
          <TextInput
            style={styles.input}
            placeholder="Ví dụ: 0912345678"
            placeholderTextColor={colors.mute}
            keyboardType="phone-pad"
            maxLength={10}
            value={phone}
            onChangeText={(text) => {
              setPhone(text);
              if (errors.phone) {
                setErrors({ ...errors, phone: '' });
              }
            }}
          />
          {errors.phone !== '' && <Text style={styles.errorText}>{errors.phone}</Text>}
        </View>

        <View style={styles.switchRow}>
          <Text style={styles.label}>Có ăn sáng</Text>
          <Switch
            value={hasBreakfast}
            onValueChange={setHasBreakfast}
            trackColor={{ false: colors.mute, true: colors.brand }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      <Pressable style={styles.submitButton} onPress={handleConfirmPress}>
        <Text style={styles.submitButtonText}>Xác nhận đặt phòng</Text>
      </Pressable>

      <Modal
        visible={showModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Xác nhận thông tin</Text>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Homestay:</Text>
              <Text style={styles.summaryValue}>{homestay.name}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Giá phòng:</Text>
              <Text style={styles.summaryValue}>{formatPrice(homestay.price)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Họ tên:</Text>
              <Text style={styles.summaryValue}>{name.trim()}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Số điện thoại:</Text>
              <Text style={styles.summaryValue}>{phone}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Ăn sáng:</Text>
              <Text style={styles.summaryValue}>{hasBreakfast ? 'Có' : 'Không'}</Text>
            </View>

            <View style={styles.modalActions}>
              <Pressable
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowModal(false)}
              >
                <Text style={styles.cancelButtonText}>Huỷ</Text>
              </Pressable>

              <Pressable
                style={[styles.modalButton, styles.agreeButton]}
                onPress={handleAgreeBooking}
              >
                <Text style={styles.agreeButtonText}>Đồng ý</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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
  formCard: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.lg,
    gap: space.md,
  },
  homestayTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.ink,
  },
  homestayPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.brand,
    marginBottom: 4,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.ink,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.mute,
    borderRadius: 12,
    paddingHorizontal: space.md,
    paddingVertical: 10,
    fontSize: 15,
    color: colors.ink,
    backgroundColor: colors.card,
  },
  errorText: {
    fontSize: 13,
    color: colors.accent,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4,
  },
  submitButton: {
    backgroundColor: colors.brand,
    paddingVertical: 14,
    borderRadius: radius.pill,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.md,
  },
  modalBox: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.lg,
    gap: space.sm,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.ink,
    marginBottom: 4,
    textAlign: 'center',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: space.sm,
    paddingVertical: 2,
  },
  summaryLabel: {
    fontSize: 14,
    color: colors.mute,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.ink,
    flexShrink: 1,
    textAlign: 'right',
  },
  modalActions: {
    flexDirection: 'row',
    gap: space.sm,
    marginTop: space.md,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: radius.pill,
    alignItems: 'center',
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: colors.mute,
    backgroundColor: colors.card,
  },
  cancelButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.ink,
  },
  agreeButton: {
    backgroundColor: colors.brand,
  },
  agreeButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});
