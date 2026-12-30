// Định dạng số tiền sang chuỗi có dấu chấm phân tách hàng nghìn (VD: 350.000 đ)
export function formatPrice(price: number): string {
  if (!Number.isFinite(price)) {
    return '0 đ';
  }
  return String(Math.round(price)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' đ';
}
