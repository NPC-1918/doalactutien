// ====== THẢO DƯỢC ====== type: main (chủ dược) / aux (phụ dược)
const HERBS = [
  { id: "linhThao", name: "Linh Thảo", type: "main", price: 8, realm: 0 },
  { id: "huyetSam", name: "Huyết Sâm", type: "main", price: 40, realm: 1 },
  { id: "longCot", name: "Long Cốt Hoa", type: "main", price: 200, realm: 2 },
  { id: "camThao", name: "Cam Thảo", type: "aux", price: 5, realm: 0 },
  { id: "hoaDiep", name: "Hỏa Diệp", type: "aux", price: 20, realm: 0 },
  // --- Cảnh giới cao ---
  { id: "huyetLinhChi", name: "Huyết Linh Chi", type: "main", price: 800, realm: 3 },
  { id: "thanhTamThao", name: "Thanh Tâm Thảo", type: "aux", price: 600, realm: 3 },
  { id: "tuKimSam", name: "Tử Kim Sâm", type: "main", price: 3000, realm: 4 },
  { id: "bangTamLien", name: "Băng Tâm Liên", type: "aux", price: 2500, realm: 4 },
  { id: "haThuO", name: "Thiên Niên Hà Thủ Ô", type: "main", price: 12000, realm: 5 },
  { id: "cuuUHoa", name: "Cửu U Hoa", type: "aux", price: 10000, realm: 5 },
  { id: "tuyetLien", name: "Vạn Niên Tuyết Liên", type: "main", price: 50000, realm: 6 },
  { id: "xichViemQua", name: "Xích Viêm Quả", type: "aux", price: 40000, realm: 6 },
  { id: "honNguyenThao", name: "Hỗn Nguyên Thảo", type: "main", price: 200000, realm: 7 },
  { id: "thaiHuLo", name: "Thái Hư Lộ", type: "aux", price: 150000, realm: 7 },
  { id: "boDe", name: "Đại Đạo Bồ Đề", type: "main", price: 800000, realm: 8 },
  { id: "linhNhu", name: "Thiên Địa Linh Nhũ", type: "aux", price: 600000, realm: 8 },
  { id: "tienLinhChi", name: "Tiên Linh Chi Vương", type: "main", price: 3000000, realm: 9 },
  { id: "tay_tuy_qua", name: "Tẩy Tủy Quả", type: "aux", qua: true, price: 2000000, realm: 9 }, // Linh Quả · Thiên Tài Địa Bảo: bắt buộc mỗi lần đột phá tầng ở Độ Kiếp
  { id: "hongMongLo", name: "Hồng Mông Tiên Lộ", type: "aux", price: 2400000, realm: 9 },
  // --- Dược liệu mới ---
  { id: "bachVanThao", name: "Bạch Vân Thảo", type: "aux", price: 30, realm: 1 },
  { id: "tuLinhLan", name: "Tử Linh Lan", type: "main", price: 180, realm: 2 },
  { id: "diaHoaLien", name: "Địa Hỏa Liên", type: "main", price: 900, realm: 3 },
  { id: "ngocTrucTuy", name: "Ngọc Trúc Tủy", type: "aux", price: 650, realm: 3 },
  { id: "loiKichQua", name: "Lôi Kích Quả", type: "aux", price: 2600, realm: 4 },
  { id: "nguyetQuangHoa", name: "Nguyệt Quang Hoa", type: "main", price: 13000, realm: 5 },
  { id: "huyenAmMocNhi", name: "Huyền Âm Mộc Nhĩ", type: "aux", price: 9500, realm: 5 },
  { id: "honDonLienTu", name: "Hỗn Độn Liên Tử", type: "aux", price: 650000, realm: 8 },
];
