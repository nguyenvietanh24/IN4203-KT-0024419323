export interface Homestay {
  id: string;
  name: string;
  area: string;
  price: number; // Giá phòng (VNĐ / đêm)
  lat: number;
  lng: number;
  desc: string;
}

// Thông tin một lịch đặt phòng đã xác nhận
export interface BookingRecord {
  id: string;
  homestay: Homestay;
  customerName: string;
  phone: string;
  hasBreakfast: boolean;
  bookedAt: string;
}

// Các tab trong thanh chức năng phía dưới
export type MainTabParamList = {
  Home: undefined;
  Map: undefined;
  Favorites: undefined;
  Profile: undefined;
};

// Danh sách các màn hình của Stack chính và tham số truyền qua điều hướng
export type RootStackParamList = {
  MainTabs: undefined;
  Detail: { homestay: Homestay };
  Booking: { homestay: Homestay };
  Budget: { homestays: Homestay[] };
};
