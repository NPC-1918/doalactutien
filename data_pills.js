// ====== ĐAN DƯỢC ======
// fx: qi (val × linh khí cần) · hp (val × khí huyết) · brk (+tỉ lệ đột phá đại cảnh giới, at = cảnh giới đang đứng) · kiep (giảm thiệt hại Tâm Ma)
// soul (+Thần Hồn vĩnh viễn) · bao (Bạo Huyết 3 trận) · thanh (Thanh Tâm, val lượt lịch luyện) · can (+căn cốt, tối đa 3 viên) · cold (áp chế hàn độc val năm)
// nhan (Trú Nhan, giá -10%) · life (+thọ, mỗi cảnh giới 1 viên)  · realm: cảnh giới tối thiểu để mua · only: cờ thể chất/xuất thân
const PILLS = [
  { id: "duongHon", name: "Dưỡng Hồn Đan", group: "Thần hồn", fx: "soul", val: 3, realm: 3, price: 1500 },
  { id: "tuKhi", name: "Tụ Khí Đan", group: "Tu vi", fx: "qi", val: 0.25, realm: 0, price: 30 },
  { id: "boiNguyen", name: "Bồi Nguyên Đan", group: "Tu vi", fx: "qi", val: 0.3, realm: 2, price: 300 },
  { id: "hoiXuan", name: "Hồi Xuân Đan", group: "Hồi phục", fx: "hp", val: 0.6, realm: 0, price: 15 },
  { id: "trucCo", name: "Trúc Cơ Đan", group: "Đột phá", fx: "brk", val: 0.25, at: 1, realm: 1, price: 200 },
  { id: "ketKim", name: "Kết Kim Đan", group: "Đột phá", fx: "brk", val: 0.2, at: 2, realm: 2, price: 800 },
  { id: "ngungAnh", name: "Ngưng Anh Đan", group: "Đột phá", fx: "brk", val: 0.2, at: 3, realm: 3, price: 3000 },
  { id: "doKiep", name: "Độ Kiếp Đan", group: "Đột phá", fx: "kiep", val: 0.5, realm: 3, price: 5000 },
  { id: "baoHuyet", name: "Bạo Huyết Đan", group: "Chiến đấu", fx: "bao", val: 3, realm: 1, price: 80 },
  { id: "thanhTam", name: "Thanh Tâm Đan", group: "Chiến đấu", fx: "thanh", val: 3, realm: 1, price: 60 },
  { id: "tayTuy", name: "Tẩy Tủy Đan", group: "Căn cốt", fx: "can", val: 6, realm: 0, price: 500 },
  { id: "duongViem", name: "Dương Viêm Đan", group: "Đặc thù", fx: "cold", val: 10, realm: 0, price: 40, only: "cold" },
  { id: "truNhan", name: "Trú Nhan Đan", group: "Đặc thù", fx: "nhan", val: 1, realm: 1, price: 300 },
  { id: "tangTho", name: "Tăng Thọ Đan", group: "Đặc thù", fx: "life", val: 30, realm: 1, price: 600 },
  // --- Cảnh giới cao (Nguyên Anh → Độ Kiếp) ---
  { id: "thienNguyen", name: "Thiên Nguyên Đan", group: "Tu vi", fx: "qi", val: 0.3, realm: 4, price: 3000 },
  { id: "honNguyen", name: "Hỗn Nguyên Đan", group: "Tu vi", fx: "qi", val: 0.3, realm: 6, price: 40000 },
  { id: "daiDao", name: "Đại Đạo Đan", group: "Tu vi", fx: "qi", val: 0.3, realm: 8, price: 600000 },
  { id: "sinhCo", name: "Sinh Cơ Đan", group: "Hồi phục", fx: "hp", val: 0.9, realm: 3, price: 1500 },
  { id: "hoanHon", name: "Cửu Chuyển Hoàn Hồn Đan", group: "Hồi phục", fx: "hp", val: 1, realm: 6, price: 30000 },
  { id: "hoaThan", name: "Hóa Thần Đan", group: "Đột phá", fx: "brk", val: 0.2, at: 4, realm: 4, price: 12000 },
  { id: "luyenHu", name: "Luyện Hư Đan", group: "Đột phá", fx: "brk", val: 0.2, at: 5, realm: 5, price: 50000 },
  { id: "hopThe", name: "Hợp Thể Đan", group: "Đột phá", fx: "brk", val: 0.2, at: 6, realm: 6, price: 200000 },
  { id: "daiThua", name: "Đại Thừa Đan", group: "Đột phá", fx: "brk", val: 0.2, at: 7, realm: 7, price: 800000 },
  { id: "dangKiep", name: "Đăng Kiếp Đan", group: "Đột phá", fx: "brk", val: 0.2, at: 8, realm: 8, price: 3000000 },
  { id: "tienKiep", name: "Tiên Kiếp Đan", group: "Đột phá", fx: "kiep", val: 0.7, realm: 7, price: 400000 },
  { id: "dienTho", name: "Diên Thọ Đan", group: "Đặc thù", fx: "life", val: 300, realm: 4, price: 8000 },
  { id: "truongSinh", name: "Trường Sinh Đan", group: "Đặc thù", fx: "life", val: 3000, realm: 7, price: 900000 },
];
