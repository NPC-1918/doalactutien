// ====== CẢNH GIỚI ======
// layers: số tầng · need: linh khí tầng 1 · life: thọ nguyên tối đa · hp: khí huyết gốc
// Thêm cảnh giới mới: thêm một dòng ở CUỐI mảng (chỉ số mảng = S.realm trong save). Nhớ thêm yêu thú (data_monsters.js) và trang bị (data_equip.js).
const REALMS = [
  { name: "Phàm Nhân", layers: 3, need: 30, life: 70, hp: 50 },
  { name: "Luyện Khí", layers: 9, need: 80, life: 120, hp: 150 },
  { name: "Trúc Cơ", layers: 3, need: 500, life: 250, hp: 650 },
  { name: "Kim Đan", layers: 3, need: 1500, life: 500, hp: 3000 },
  { name: "Nguyên Anh", layers: 3, need: 4000, life: 1000, hp: 10000 },
  { name: "Hóa Thần", layers: 3, need: 10000, life: 2000, hp: 30000 },
  { name: "Luyện Hư", layers: 3, need: 25000, life: 4000, hp: 90000 },
  { name: "Hợp Thể", layers: 3, need: 60000, life: 8000, hp: 250000 },
  { name: "Đại Thừa", layers: 3, need: 150000, life: 16000, hp: 700000 },
  { name: "Độ Kiếp", layers: 10, need: 400000, life: 30000, hp: 2000000 },
];
// Tên phẩm cấp pháp bảo / công pháp theo cảnh giới (dùng chung cho data_equip.js và data_skills.js)
const GRADES = ["Phàm khí", "Pháp khí", "Linh khí", "Pháp bảo", "Linh bảo", "Huyền bảo", "Cổ bảo", "Bản mệnh bảo", "Thông thiên linh bảo", "Tiên khí"];
const SK_TIERS = ["Hoàng giai", "Hoàng giai", "Huyền giai", "Huyền giai", "Địa giai", "Địa giai", "Thiên giai", "Thiên giai", "Tiên giai", "Tiên giai"];
