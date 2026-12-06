// ====== VẬT PHẨM TIỆM ====== (hp: hồi % khí huyết tối đa · tox: cộng/trừ Đan Độc · mua là dùng ngay; xử lý trong js_systems_shop.js · only: chỉ hiện nếu thể chất/xuất thân có cờ đó)
const ITEMS = [
  { id: "doc", name: "Thanh Độc Lộ", desc: "Giảm 20 Đan Độc", price: 80 },
  // --- Đồ linh tinh (bán ở Tạp Hóa; dùng ngay khi mua) ---
  { id: "thitheo", name: "Thịt Heo Kho", desc: "Hồi 15% khí huyết", price: 6, hp: 0.15 },
  { id: "banhbao", name: "Bánh Bao Nhân Thịt", desc: "Hồi 8% khí huyết", price: 3, hp: 0.08 },
  { id: "chaoga", name: "Cháo Gà Hầm", desc: "Hồi 20% khí huyết", price: 10, hp: 0.2 },
  { id: "gianuong", name: "Gà Nướng Mật Ong", desc: "Hồi 25% khí huyết", price: 14, hp: 0.25 },
  { id: "ruogao", name: "Rượu Gạo", desc: "Hồi 10% khí huyết, Đan Độc -3", price: 8, hp: 0.1, tox: -3 },
  { id: "tracuc", name: "Trà Cúc Thanh Nhiệt", desc: "Đan Độc -8", price: 15, tox: -8 },
  { id: "nuocsuoi", name: "Nước Suối Trong", desc: "Đan Độc -2", price: 2, tox: -2 },
];
