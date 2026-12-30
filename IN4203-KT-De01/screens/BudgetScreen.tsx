import { useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, radius, space } from '../theme';
import type { Homestay, RootStackParamList } from '../types';
import { distanceKm, SCHOOL } from '../utils/distance';
import { formatPrice } from '../utils/format';

type BudgetScreenProps = NativeStackScreenProps<RootStackParamList, 'Budget'>;

interface BudgetErrors {
  budget: string;
  nights: string;
}

interface BudgetResultItem {
  homestay: Homestay;
  total: number;
  left: number;
  km: number;
}

// Màn hình Phần 2: Gợi ý homestay phù hợp ngân sách và ưu tiên gần Trường nhất
export default function BudgetScreen({ route, navigation }: BudgetScreenProps) {
  const { homestays } = route.params;

  const [budget, setBudget] = useState<string>('');
  const [nights, setNights] = useState<string>('');
  const [errors, setErrors] = useState<BudgetErrors>({ budget: '', nights: '' });
  const [results, setResults] = useState<BudgetResultItem[]>([]);
  const [searched, setSearched] = useState<boolean>(false);

  // Kiểm tra ngân sách và số đêm phải là số nguyên dương hợp lệ
  const validate = (): boolean => {
    let budgetError = '';
    let nightsError = '';

    const cleanBudget = budget.trim();
    const cleanNights = nights.trim();

    if (!/^\d+$/.test(cleanBudget) || Number(cleanBudget) <= 0) {
      budgetError = 'Ngân sách phải là số lớn hơn 0';
    }

    if (!/^\d+$/.test(cleanNights) || Number(cleanNights) < 1) {
      nightsError = 'Số đêm phải từ 1 trở lên';
    }

    setErrors({ budget: budgetError, nights: nightsError });
    return budgetError === '' && nightsError === '';
  };

  // Lọc homestay vừa túi tiền, tính tiền dư và sắp xếp từ gần Trường nhất
  const handleSuggest = () => {
    if (!validate()) {
      return;
    }

    const budgetValue = Number(budget.trim());
    const nightsValue = Number(nights.trim());

    const matchedList = homestays
      .filter((item) => item.price * nightsValue <= budgetValue)
      .map((item) => {
        const total = item.price * nightsValue;
        return {
          homestay: item,
          total,
          left: budgetValue - total,
          km: distanceKm(SCHOOL, item),
        };
      })
      .sort((a, b) => a.km - b.km);

    setResults(matchedList);
    setSearched(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.formCard}>
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Ngân sách (đ)</Text>
          <TextInput
            style={styles.input}
            placeholder="Ví dụ: 900000"
            placeholderTextColor={colors.mute}
            keyboardType="number-pad"
            value={budget}
            onChangeText={(text) => {
              setBudget(text);
              if (errors.budget) {
                setErrors({ ...errors, budget: '' });
              }
            }}
          />
          {errors.budget !== '' && <Text style={styles.errorText}>{errors.budget}</Text>}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Số đêm</Text>
          <TextInput
            style={styles.input}
            placeholder="Ví dụ: 3"
            placeholderTextColor={colors.mute}
            keyboardType="number-pad"
            value={nights}
            onChangeText={(text) => {
              setNights(text);
              if (errors.nights) {
                setErrors({ ...errors, nights: '' });
              }
            }}
          />
          {errors.nights !== '' && <Text style={styles.errorText}>{errors.nights}</Text>}
        </View>

        <Pressable style={styles.suggestButton} onPress={handleSuggest}>
          <Text style={styles.suggestButtonText}>Gợi ý</Text>
        </Pressable>
      </View>

      {searched && (
        <FlatList
          data={results}
          keyExtractor={(item) => item.homestay.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <Pressable
              style={styles.resultCard}
              onPress={() => navigation.navigate('Detail', { homestay: item.homestay })}
            >
              <View style={styles.resultHeader}>
                <View style={styles.titleBlock}>
                  <Text style={styles.name}>{item.homestay.name}</Text>
                  <Text style={styles.area}>{item.homestay.area}</Text>
                </View>
                <Text style={styles.distanceBadge}>{item.km.toFixed(1)} km</Text>
              </View>

              <View style={styles.moneyRow}>
                <Text style={styles.totalText}>Tổng: {formatPrice(item.total)}</Text>
                <Text style={styles.leftText}>Còn dư: {formatPrice(item.left)}</Text>
              </View>
            </Pressable>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              Chưa có homestay nào vừa ngân sách, thử tăng tiền hoặc giảm số đêm
            </Text>
          }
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
  formCard: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.md,
    gap: space.sm,
  },
  fieldGroup: {
    gap: 4,
  },
  label: {
    fontSize: 14,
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
  suggestButton: {
    backgroundColor: colors.brand,
    paddingVertical: 12,
    borderRadius: radius.pill,
    alignItems: 'center',
    marginTop: 4,
  },
  suggestButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  listContent: {
    gap: space.sm,
    paddingBottom: space.md,
  },
  resultCard: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.md,
    gap: space.sm,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: space.sm,
  },
  titleBlock: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.ink,
  },
  area: {
    fontSize: 14,
    color: colors.mute,
  },
  distanceBadge: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.ink,
  },
  moneyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.brand,
  },
  leftText: {
    fontSize: 14,
    color: colors.ink,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.mute,
    fontSize: 15,
    marginTop: space.md,
    paddingHorizontal: space.md,
  },
});
