import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import BookingScreen from './screens/BookingScreen';
import BudgetScreen from './screens/BudgetScreen';
import DetailScreen from './screens/DetailScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import HomeScreen from './screens/HomeScreen';
import MapScreen from './screens/MapScreen';
import ProfileScreen from './screens/ProfileScreen';
import { colors } from './theme';
import type {
  BookingRecord,
  Homestay,
  MainTabParamList,
  RootStackParamList,
} from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

interface MainTabsProps {
  homestays: Homestay[];
  favoriteIds: string[];
  bookings: BookingRecord[];
  onToggleFavorite: (id: string) => void;
  onHomestaysLoaded: (items: Homestay[]) => void;
}

// Thanh chức năng 4 tab phía dưới tự động cộng vùng an toàn của thanh điều hướng điện thoại
function MainTabs({
  homestays,
  favoriteIds,
  bookings,
  onToggleFavorite,
  onHomestaysLoaded,
}: MainTabsProps) {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 8);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: colors.brand },
        headerTintColor: '#fff',
        tabBarActiveTintColor: colors.brand,
        tabBarInactiveTintColor: colors.mute,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: '#F3E3D5',
          height: 58 + bottomPadding,
          paddingTop: 6,
          paddingBottom: bottomPadding,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'compass-outline';
          if (route.name === 'Home') {
            iconName = 'compass-outline';
          } else if (route.name === 'Map') {
            iconName = 'map-outline';
          } else if (route.name === 'Favorites') {
            iconName = 'heart-outline';
          } else if (route.name === 'Profile') {
            iconName = 'person-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      {/* TODO 1: Tiêu đề màn hình chính kèm mã số sinh viên */}
      <Tab.Screen
        name="Home"
        options={{
          title: 'Homestay - 0024419323',
          tabBarLabel: 'Khám phá',
        }}
      >
        {() => (
          <HomeScreen
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
            onHomestaysLoaded={onHomestaysLoaded}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Map"
        options={{
          title: 'Bản đồ',
          tabBarLabel: 'Bản đồ',
        }}
      >
        {() => <MapScreen homestays={homestays} favoriteIds={favoriteIds} />}
      </Tab.Screen>

      <Tab.Screen
        name="Favorites"
        options={{
          title: 'Yêu thích',
          tabBarLabel: 'Yêu thích',
        }}
      >
        {() => (
          <FavoritesScreen
            homestays={homestays}
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Profile"
        options={{
          title: 'Tôi',
          tabBarLabel: 'Tôi',
        }}
      >
        {() => <ProfileScreen bookings={bookings} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  const [homestays, setHomestays] = useState<Homestay[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);

  // Đánh dấu hoặc bỏ đánh dấu yêu thích dùng chung cho các tab
  const toggleFavorite = (id: string) => {
    if (favoriteIds.includes(id)) {
      setFavoriteIds(favoriteIds.filter((favId) => favId !== id));
    } else {
      setFavoriteIds([...favoriteIds, id]);
    }
  };

  // Lưu lịch đặt phòng mới lên đầu danh sách ở mục Tôi
  const addBooking = (record: BookingRecord) => {
    setBookings([record, ...bookings]);
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: colors.brand },
            headerTintColor: '#fff',
          }}
        >
          <Stack.Screen name="MainTabs" options={{ headerShown: false }}>
            {() => (
              <MainTabs
                homestays={homestays}
                favoriteIds={favoriteIds}
                bookings={bookings}
                onToggleFavorite={toggleFavorite}
                onHomestaysLoaded={setHomestays}
              />
            )}
          </Stack.Screen>

          {/* TODO 5: Đăng ký màn hình Chi tiết */}
          <Stack.Screen
            name="Detail"
            component={DetailScreen}
            options={{ title: 'Chi tiết' }}
          />

          {/* TODO 6: Đăng ký màn hình Đặt phòng */}
          <Stack.Screen name="Booking" options={{ title: 'Đặt phòng' }}>
            {(props) => <BookingScreen {...props} onAddBooking={addBooking} />}
          </Stack.Screen>

          {/* Đăng ký màn hình Phần 2: Gợi ý theo ngân sách */}
          <Stack.Screen
            name="Budget"
            component={BudgetScreen}
            options={{ title: 'Gợi ý theo ngân sách' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
