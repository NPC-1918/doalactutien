// ====== CÔNG PHÁP & THẦN THÔNG ======
// elem: 0 Kim · 1 Mộc · 2 Thổ · 3 Thủy · 4 Hỏa · null = vô hệ (theo hệ của tâm pháp chủ tu)
// Ngũ hành tương khắc: Kim→Mộc→Thổ→Thủy→Hỏa→Kim (thứ tự mảng ELEMS, khắc phần tử kế tiếp)
const ELEMS = ["Kim", "Mộc", "Thổ", "Thủy", "Hỏa"];
const COUNTER = 1.25; // +25% sát thương khi khắc hệ
// Độ thông thạo: eff (hiệu quả), mp (nhân tiêu hao linh lực), cd (giảm hồi chiêu), fx (mở hiệu ứng phụ), yi (mở Ý Cảnh)
const MAST = [
  { name: "Sơ Nhập Môn Kính", eff: 1, mp: 1, cd: 0 },
  { name: "Tiểu Thành", eff: 1.2, mp: 0.9, cd: 0 },
  { name: "Đại Thành", eff: 1.5, mp: 0.9, cd: 0, fx: true },
  { name: "Viên Mãn", eff: 2, mp: 0.9, cd: 1, fx: true, yi: true },
];
const XP_NEED = [15, 60, 180]; // điểm lĩnh ngộ cần để lên Tiểu Thành / Đại Thành / Viên Mãn

// kind: main (tâm pháp, chỉ trang bị 1) | aux (chiêu thức)
// src: common (phổ thông) | sect (tông môn / gia tộc) | rare (bí kíp hiếm) | demonic (ma công)
// main: qi (hệ số tu luyện) · hp (tỉ lệ khí huyết cảnh giới mỗi tầng) · thuc (Thần Thức mỗi tầng tổng) · realm (cảnh giới tối thiểu) · ngo (Ngộ Tính đề nghị)
// aux: sub atk|def|move|secret · mult (sát thương) · mp (tỉ lệ linh lực) · cd (hiệp hồi) · val · dur · hpCost · fx stun|burn · yi (tên Ý Cảnh)
// học: price (linh thạch) · gong (cống hiến, đệ tử tông môn) · clan (chỉ Thế Gia) · ngo (Ngộ Tính tối thiểu để đọc hiểu bí kíp hiếm) · ma (Ma Khí cộng thêm)
const SKILLS = [
  // --- Tâm pháp ---
  { id: "dan-khi", name: "Dẫn Khí Nhập Môn", kind: "main", src: "common", elem: null, qi: 1, hp: 0, thuc: 0, realm: 0, ngo: 0, price: 0 },
  { id: "gia-truyen", name: "Hoàng Giai Gia Truyền Quyết", kind: "main", src: "sect", clan: true, elem: null, qi: 1.4, hp: 0.015, thuc: 0.3, realm: 0, ngo: 0, price: 0 },
  { id: "canh-kim", name: "Canh Kim Tâm Pháp", kind: "main", src: "common", elem: 0, qi: 1.3, hp: 0.015, thuc: 0.3, realm: 0, ngo: 10, price: 150 },
  { id: "thanh-moc", name: "Thanh Mộc Trường Xuân Công", kind: "main", src: "common", elem: 1, qi: 1.3, hp: 0.015, thuc: 0.3, realm: 0, ngo: 10, price: 150 },
  { id: "hau-tho", name: "Hậu Thổ Hoàng Đình Kinh", kind: "main", src: "common", elem: 2, qi: 1.3, hp: 0.015, thuc: 0.3, realm: 0, ngo: 10, price: 150 },
  { id: "huyen-thuy", name: "Huyền Thủy Quy Tức Quyết", kind: "main", src: "common", elem: 3, qi: 1.3, hp: 0.015, thuc: 0.3, realm: 0, ngo: 10, price: 150 },
  { id: "xich-viem", name: "Xích Viêm Tâm Kinh", kind: "main", src: "common", elem: 4, qi: 1.3, hp: 0.015, thuc: 0.3, realm: 0, ngo: 10, price: 150 },
  { id: "thai-thanh", name: "Thái Thanh Chính Khí Quyết", kind: "main", src: "sect", elem: null, qi: 1.6, hp: 0.02, thuc: 0.4, realm: 1, ngo: 20, price: 400, gong: 80 },
  { id: "huyen-thien", name: "Huyền Thiên Kiếm Tông Tâm Pháp", kind: "main", src: "sect", elem: 0, qi: 1.9, hp: 0.02, thuc: 0.4, realm: 2, ngo: 30, price: 900, gong: 160 },
  { id: "hon-nguyen", name: "Thái Cổ Hỗn Nguyên Công", kind: "main", src: "rare", elem: null, qi: 2.5, hp: 0.03, thuc: 1, realm: 3, ngo: 60, price: 5000 },
  { id: "thanh-lien", name: "Cửu Chuyển Thanh Liên Quyết", kind: "main", src: "rare", elem: 1, qi: 2.8, hp: 0.025, thuc: 1.5, realm: 3, ngo: 70, price: 4500 },
  { id: "huyet-ma", name: "Huyết Ma Công", kind: "main", src: "demonic", elem: 4, qi: 2.2, hp: 0.04, thuc: 0, realm: 1, ngo: 15, price: 300, ma: 10 },
  { id: "thon-thien", name: "Thôn Thiên Ma Công", kind: "main", src: "demonic", elem: null, qi: 2.6, hp: 0.05, thuc: 0, realm: 2, ngo: 25, price: 900, ma: 15 },
  // --- Chiêu thức: công kích ---
  { id: "quyen-phap", name: "Hổ Quyền", kind: "aux", sub: "atk", src: "common", elem: null, mult: 1.3, mp: 0.15, cd: 1, price: 0, wt: "quyen", yi: "Quyền Ý" },
  { id: "kiem-quyet", name: "Kiếm Quyết", kind: "aux", sub: "atk", src: "common", elem: 0, mult: 1.6, mp: 0.2, cd: 1, price: 120, fx: "stun", yi: "Kiếm Ý", wt: "kiem" },
  { id: "dao-phap", name: "Đao Pháp", kind: "aux", sub: "atk", src: "common", elem: null, mult: 1.8, mp: 0.25, cd: 2, price: 150, fx: "stun", yi: "Đao Ý", wt: "dao" },
  { id: "thuong-phap", name: "Hàn Tinh Thương Pháp", kind: "aux", sub: "atk", src: "common", elem: null, mult: 1.7, mp: 0.22, cd: 1, price: 140, fx: "stun", yi: "Thương Ý", wt: "thuong" },
  { id: "moc-tien", name: "Thanh Mộc Tiễn", kind: "aux", sub: "atk", src: "common", elem: 1, mult: 1.5, mp: 0.15, cd: 1, price: 100, fx: "stun" },
  { id: "thach-pha", name: "Thạch Phá Thuật", kind: "aux", sub: "atk", src: "common", elem: 2, mult: 1.6, mp: 0.2, cd: 1, price: 110, fx: "stun" },
  { id: "bang-tien", name: "Băng Thủy Tiễn", kind: "aux", sub: "atk", src: "common", elem: 3, mult: 1.5, mp: 0.15, cd: 1, price: 100, fx: "stun" },
  { id: "hoa-cau", name: "Hỏa Cầu Thuật", kind: "aux", sub: "atk", src: "common", elem: 4, mult: 1.7, mp: 0.2, cd: 1, price: 130, fx: "burn" },
  { id: "thai-thanh-kiem", name: "Thái Thanh Kiếm Quyết", kind: "aux", sub: "atk", src: "sect", elem: 0, mult: 2.4, mp: 0.3, cd: 2, price: 500, gong: 60, fx: "stun", yi: "Kiếm Ý", wt: "kiem" },
  { id: "loi-phap", name: "Cửu Thiên Lôi Pháp", kind: "aux", sub: "atk", src: "rare", elem: null, mult: 3.5, mp: 0.4, cd: 3, price: 4000, ngo: 55, fx: "stun" },
  { id: "huyet-anh", name: "Huyết Ảnh Trảm", kind: "aux", sub: "atk", src: "demonic", elem: 4, mult: 2.6, mp: 0.25, cd: 2, price: 400, ma: 10, fx: "burn", yi: "Đao Ý", wt: "dao" },
  // --- Chiêu thức: phòng ngự ---
  { id: "ho-the", name: "Hộ Thể Cương Khí", kind: "aux", sub: "def", src: "common", mp: 0.2, cd: 4, val: 0.35, dur: 3, price: 100 },
  { id: "kim-chung", name: "Kim Chung Tráo", kind: "aux", sub: "def", src: "sect", mp: 0.25, cd: 4, val: 0.5, dur: 3, price: 450, gong: 60 },
  { id: "bat-hoai", name: "Bất Hoại Kim Thân", kind: "aux", sub: "def", src: "rare", mp: 0.3, cd: 5, val: 0.65, dur: 4, price: 4000, ngo: 50 },
  // --- Chiêu thức: thân pháp (nội tại, cộng Thân Pháp) ---
  { id: "ngu-phong", name: "Ngự Phong Quyết", kind: "aux", sub: "move", src: "common", val: 15, price: 120 },
  { id: "lang-ba", name: "Lăng Ba Vi Bộ", kind: "aux", sub: "move", src: "sect", val: 25, price: 400, gong: 50 },
  // --- Chiêu thức: bí thuật (hy sinh khí huyết, tăng sát thương cả trận) ---
  { id: "dot-huyet", name: "Đốt Huyết Thuật", kind: "aux", sub: "secret", src: "common", val: 0.4, hpCost: 0.2, price: 200 },
  { id: "giai-the", name: "Thiên Ma Giải Thể", kind: "aux", sub: "secret", src: "demonic", val: 0.8, hpCost: 0.3, price: 350, ma: 15 },
];
