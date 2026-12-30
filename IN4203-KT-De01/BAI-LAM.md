# IN4203 - Kiểm tra thực hành - Đề số 01

- Họ và tên: Nguyễn Việt Anh
- MSSV: 0024419323
- Lớp:ĐHCNTT24E-IT

## Phần 1. Chức năng đã làm

Ghi "xong", "một phần" hoặc "chưa làm".

| TT | Chức năng | Kết quả |
|---|---|---|
| 1 | Mở ứng dụng | xong |
| 2 | Thẻ homestay | xong |
| 3 | Danh sách | xong |
| 4 | Tìm kiếm | xong |
| 5 | Chi tiết | xong |
| 6 | Đặt phòng | xong |
| 7 | Xác nhận | xong |
| 8 | Cử chỉ | xong |

## Phần 2. Ý tưởng của em

- Tên chức năng: Gợi ý homestay theo ngân sách.
- Giúp ai, trong việc gì: Giúp sinh viên có số tiền cố định biết ngay những homestay nào ở được trong số đêm mình muốn, ưu tiên chỗ gần Trường nhất và biết rõ số tiền còn dư.
- Dùng kiến thức của bài nào: Bài 4/7 (điều hướng Stack, truyền params, tính khoảng cách `distanceKm`), Bài 5 (`FlatList`, lọc và sắp xếp mảng dữ liệu), Bài 8 (form nhập liệu và kiểm tra hợp lệ).
- Cách dùng thử (mở màn hình nào, chạm vào đâu):
  1. Ở màn Danh sách (`Home`), chờ tải xong rồi chạm nút **"💰 Tìm theo ngân sách"** dưới ô tìm kiếm.
  2. Nhập **Ngân sách (đ)** là `900000`, **Số đêm** là `3`, bấm **"Gợi ý"** -> ứng dụng hiện các homestay có giá ≤ 300.000 đ/đêm, xếp từ gần Trường nhất đến xa hơn, kèm tổng chi phí và số tiền còn dư.
  3. Thử nhập ngân sách `100000` rồi bấm **"Gợi ý"** -> hiện thông báo chưa có homestay nào vừa ngân sách.
  4. Thử để trống số đêm hoặc nhập `0` rồi bấm **"Gợi ý"** -> hiện thông báo lỗi màu đỏ ngay dưới ô nhập.
  5. Chạm vào một dòng kết quả -> mở màn hình **Chi tiết** của homestay đó để đặt phòng ngay.
