// ====== TRANG BỊ ====== slot: weapon (vũ khí) · armor (giáp trụ) · art (pháp bảo)
// wt: loại thông thạo (quyen/kiem/dao/thuong, xem WTYPES) · atk: cộng % công (0.15 = +15%) · hp: cộng % khí huyết gốc cảnh giới · def: giảm % sát thương nhận vào
// hon: pháp bảo thu hồn (Ma đạo) · honCap: số hồn tối đa · only: "maDao" = chỉ bán khi đã nhập Ma đạo · realm: cảnh giới tối thiểu để bán ở Tiệm
const SLOTS = [{ id: "weapon", name: "Vũ khí" }, { id: "armor", name: "Giáp trụ" }, { id: "art", name: "Pháp bảo" }];
const EQUIPS = [
  { id: "quyen-sao", name: "Thiết Quyền Sáo", slot: "weapon", wt: "quyen", atk: 0.12, price: 120, realm: 0 },
  { id: "thiet-kiem", name: "Thiết Kiếm", slot: "weapon", wt: "kiem", atk: 0.15, price: 150, realm: 0 },
  { id: "dai-dao", name: "Đại Đao", slot: "weapon", wt: "dao", atk: 0.18, price: 180, realm: 0 },
  { id: "thiet-thuong", name: "Hắc Thiết Thương", slot: "weapon", wt: "thuong", atk: 0.16, price: 170, realm: 0 },
  { id: "linh-kiem", name: "Linh Kiếm Thanh Phong", slot: "weapon", wt: "kiem", atk: 0.35, price: 900, realm: 1 },
  { id: "huyet-dao", name: "Huyết Ảnh Đao", slot: "weapon", wt: "dao", atk: 0.4, price: 1000, realm: 1 },
  { id: "da-giap", name: "Da Thú Hộ Giáp", slot: "armor", hp: 0.15, def: 0.05, price: 120, realm: 0 },
  { id: "huyen-giap", name: "Huyền Thiết Giáp", slot: "armor", hp: 0.35, def: 0.12, price: 700, realm: 1 },
  { id: "ngoc-boi", name: "Hộ Thân Ngọc Bội", slot: "art", hp: 0.1, def: 0.05, price: 400, realm: 0 },
  { id: "thap-hon-phan", name: "Thập Hồn Phiên", slot: "art", atk: 0.1, hon: true, honCap: 10, price: 1500, realm: 1, only: "maDao" },
];
