// ====== CỬA TIỆM THEO TỪNG ĐỊA ĐIỂM ======
// Mỗi Thôn / Trấn / Thành / Phường thị có bộ cửa tiệm và hàng hóa riêng (sinh cố định theo seed thế giới, xem js_models_shops.js).
// Muốn thêm loại tiệm: thêm một mục vào SHOP_TYPES rồi đưa id vào SHOP_BY_KIND.
// cap: bậc hàng cao nhất mà loại địa điểm đó bán (bằng chỉ số cảnh giới) · pm: nhân giá · p: xác suất một mặt hàng có mặt ở tiệm
const SHOP_TYPES = {
  taphoa:  { name: "Tạp Hóa",       ico: "雜", desc: "Đồ dùng vặt, đan hồi phục và tu vi cơ bản" },
  duocquan:{ name: "Dược Quán",     ico: "藥", desc: "Đan dược các loại" },
  thaoduoc:{ name: "Thảo Dược Phô", ico: "草", desc: "Thảo dược chủ / phụ để luyện đan" },
  binhkhi: { name: "Binh Khí Phô",  ico: "兵", desc: "Vũ khí và giáp trụ" },
  phapbao: { name: "Pháp Bảo Các",  ico: "寶", desc: "Pháp bảo hộ thân" },
  chodem:  { name: "Chợ Đen",       ico: "暗", desc: "Hàng cấm, đan chiến đấu, pháp bảo Ma đạo" },
};
// Địa điểm → các tiệm có thể mở (tiệm tạp hóa luôn có; các tiệm khác theo xác suất). town = thôn lớn gọi là Trấn.
const SHOP_BY_KIND = {
  lang:   { cap: 1, p: 0.7, pm: 1,    shops: [["taphoa", 1]] },
  town:   { cap: 3, p: 0.85, pm: 1,   shops: [["taphoa", 1], ["duocquan", 0.75], ["binhkhi", 0.6], ["thaoduoc", 0.4]] },
  thanh:  { cap: 6, p: 0.95, pm: 1.05, shops: [["taphoa", 1], ["duocquan", 1], ["thaoduoc", 1], ["binhkhi", 1], ["phapbao", 0.7]] },
  phuong: { cap: 9, p: 1, pm: 1.12,   shops: [["duocquan", 1], ["thaoduoc", 1], ["phapbao", 1], ["binhkhi", 0.6], ["chodem", 1]] },
};
