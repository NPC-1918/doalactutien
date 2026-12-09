// ====== NGỰ LINH / NGỰ THÚ (v8.0) ======
// Thêm linh thú mới: thêm 1 dòng vào PET_LINH. Thêm chiêu thú: thêm vào PET_SKILLS. Thêm sách công pháp ngự thú: thêm vào PET_ARTS / PET_BOOKS.
// Ngự thú = yêu thú thuần phục sau khi hạ gục (giai theo cảnh giới yêu thú). Linh thú = nở từ Linh thú đản (rơi khi thắng trận), huyết mạch cao hơn.
const PET_GIAI = ["Nhất giai", "Nhị giai", "Tam giai", "Tứ giai", "Ngũ giai", "Lục giai", "Thất giai", "Bát giai", "Cửu giai", "Thập giai"];
const PET_LV = ["sơ kỳ", "trung kỳ", "đại viên mãn"]; // 3 kỳ mỗi giai; đủ tu vi ở đại viên mãn mới Tấn giai
// m: hệ số chỉ số · w: tỉ trọng khi ngẫu nhiên huyết mạch (Thần huyết chỉ nâng được, không ngẫu nhiên ra)
const PET_BLOOD = [
  { n: "Phàm huyết", m: 1, w: 52 }, { n: "Linh huyết", m: 1.3, w: 28 }, { n: "Dị huyết", m: 1.7, w: 13 },
  { n: "Chân huyết", m: 2.2, w: 5 }, { n: "Thánh huyết", m: 2.9, w: 2 }, { n: "Thần huyết", m: 3.8, w: 0 },
];
// Linh thú (từ trứng): elem 0 Kim · 1 Mộc · 2 Thổ · 3 Thủy · 4 Hỏa · sk: chiêu riêng · g0: giai tối thiểu khi nở
const PET_LINH = [
  { id: "thanh-long", name: "Thanh Long", sub: "Thanh Lân Giao", elem: 1, glyph: "龍", g0: 2, sk: "long-ngam" },
  { id: "huyen-vu", name: "Huyền Vũ", sub: "Thủy Quy Thần", elem: 3, glyph: "玄", g0: 2, sk: "thuy-tran" },
  { id: "chu-tuoc", name: "Chu Tước", sub: "Hỏa Điểu Linh", elem: 4, glyph: "雀", g0: 2, sk: "ly-hoa" },
  { id: "bach-ho", name: "Bạch Hổ", sub: "Canh Kim Hổ", elem: 0, glyph: "虎", g0: 2, sk: "kim-trao" },
  { id: "ky-lan", name: "Kỳ Lân", sub: "Hậu Thổ Thụy Thú", elem: 2, glyph: "麟", g0: 3, sk: "dia-chan" },
  { id: "bang-phuong", name: "Băng Phượng", sub: "Hàn Băng Linh Điểu", elem: 3, glyph: "鳳", g0: 3, sk: "bang-tinh" },
  { id: "cuu-vi", name: "Cửu Vĩ Linh Hồ", sub: "Thanh Khâu Hồ", elem: 4, glyph: "狐", g0: 3, sk: "mi-hoac" },
  { id: "kim-bang", name: "Kim Sí Bằng", sub: "Thiên Phong Điểu", elem: 0, glyph: "鵬", g0: 4, sk: "phong-sat" },
];
// Chiêu của thú: elem null = theo hệ thú · mult: nhân công thú · mp: tỉ lệ linh lực thú · cd: hiệp hồi · g: giai tối thiểu · tgt: one | two | all · price: giá sách (linh thạch) · from: "base" = biết sẵn
const PET_SKILLS = [
  { id: "cao-xe", name: "Cào Xé", elem: null, mult: 1.2, mp: 0.08, cd: 0, g: 0, tgt: "one", from: "base", price: 0 },
  { id: "phe-can", name: "Phệ Cắn", elem: null, mult: 1.7, mp: 0.14, cd: 1, g: 1, tgt: "one", price: 150 },
  { id: "xung-sat", name: "Xung Sát", elem: null, mult: 1.5, mp: 0.16, cd: 1, g: 2, tgt: "two", price: 700 },
  { id: "long-ngam", name: "Thanh Long Ngâm", elem: 1, mult: 2.3, mp: 0.2, cd: 2, g: 2, tgt: "one", price: 2200, only: "thanh-long" },
  { id: "thuy-tran", name: "Huyền Vũ Trấn Thủy", elem: 3, mult: 2.1, mp: 0.2, cd: 2, g: 2, tgt: "two", price: 2200, only: "huyen-vu" },
  { id: "ly-hoa", name: "Ly Hỏa Chu Tước", elem: 4, mult: 2.4, mp: 0.22, cd: 2, g: 2, tgt: "one", price: 2200, only: "chu-tuoc" },
  { id: "kim-trao", name: "Canh Kim Trảo", elem: 0, mult: 2.4, mp: 0.22, cd: 2, g: 2, tgt: "one", price: 2200, only: "bach-ho" },
  { id: "dia-chan", name: "Địa Chấn Sơn Hà", elem: 2, mult: 2, mp: 0.24, cd: 2, g: 3, tgt: "all", price: 5200, only: "ky-lan" },
  { id: "bang-tinh", name: "Hàn Tinh Phá", elem: 3, mult: 2.2, mp: 0.22, cd: 2, g: 3, tgt: "two", price: 5200, only: "bang-phuong" },
  { id: "mi-hoac", name: "Mị Hoặc Hồ Hỏa", elem: 4, mult: 2.1, mp: 0.22, cd: 2, g: 3, tgt: "two", price: 5200, only: "cuu-vi" },
  { id: "phong-sat", name: "Phong Sát Vạn Lý", elem: 0, mult: 2.6, mp: 0.24, cd: 2, g: 4, tgt: "all", price: 14000, only: "kim-bang" },
  { id: "thien-uy", name: "Thiên Uy Chấn Thế", elem: null, mult: 2.8, mp: 0.26, cd: 3, g: 5, tgt: "all", price: 30000 },
  { id: "huyet-the", name: "Huyết Thế Cuồng Bạo", elem: null, mult: 3.6, mp: 0.3, cd: 3, g: 7, tgt: "one", price: 120000 },
  { id: "than-uy", name: "Thần Thú Uy Áp", elem: null, mult: 4.4, mp: 0.34, cd: 4, g: 8, tgt: "all", price: 400000 },
];
// Công pháp NGỰ THÚ của người tu: Ngự Thú Quyết. Mỗi cấp: +ngự lực, +% thuần phục, +% công thú, giảm giá nuôi
const PET_ART = [
  { n: "Chưa luyện", cost: 0 },
  { n: "Ngự Thú Quyết · Sơ nhập", cost: 300, realm: 0 },
  { n: "Ngự Thú Quyết · Tiểu thành", cost: 2500, realm: 1 },
  { n: "Ngự Thú Quyết · Đại thành", cost: 20000, realm: 3 },
  { n: "Ngự Thú Quyết · Viên mãn", cost: 150000, realm: 5 },
  { n: "Vạn Thú Tâm Kinh", cost: 1200000, realm: 7 },
];
const PET_ART_ARM = 14, PET_ART_TAME = 0.05, PET_ART_DMG = 0.08; // mỗi cấp: ngự lực · tỉ lệ thuần phục · công thú
