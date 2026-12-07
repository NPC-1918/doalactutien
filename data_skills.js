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
  // --- Phép thuật tinh thần (sức mạnh nhân theo Thần Thức) ---
  { id: "than-thuc-kich", name: "Thần Thức Kích", kind: "aux", sub: "atk", psy: true, src: "common", elem: null, mult: 1.5, mp: 0.18, cd: 1, price: 200, realm: 1, ngo: 10 },
  { id: "nhiep-hon", name: "Nhiếp Hồn Thuật", kind: "aux", sub: "atk", psy: true, src: "common", elem: null, mult: 2.4, mp: 0.22, cd: 2, price: 1800, realm: 3, ngo: 40, fx: "stun" },
  { id: "diet-hon", name: "Diệt Hồn Chỉ", kind: "aux", sub: "atk", psy: true, src: "common", elem: null, mult: 3.5, mp: 0.28, cd: 2, price: 9000, realm: 5, ngo: 80, fx: "stun" },
  // --- Tâm pháp ---
  { id: "dan-khi", name: "Dẫn Khí Nhập Môn", kind: "main", src: "common", elem: null, qi: 1, hp: 0, thuc: 0, realm: 0, ngo: 0, price: 0 },
  { id: "gia-truyen", name: "Hoàng Giai Gia Truyền Quyết", kind: "main", src: "sect", clan: true, elem: null, qi: 1.4, hp: 0.015, thuc: 0.3, realm: 0, ngo: 0, price: 0 },
  { id: "canh-kim", name: "Canh Kim Tâm Pháp", kind: "main", src: "common", elem: 0, qi: 1.3, hp: 0.015, thuc: 0.3, realm: 0, ngo: 10, price: 150 },
  { id: "thanh-moc", name: "Thanh Mộc Trường Xuân Công", kind: "main", src: "common", elem: 1, qi: 1.3, hp: 0.015, thuc: 0.3, realm: 0, ngo: 10, price: 150 },
  { id: "hau-tho", name: "Hậu Thổ Hoàng Đình Kinh", kind: "main", src: "common", elem: 2, qi: 1.3, hp: 0.015, thuc: 0.3, realm: 0, ngo: 10, price: 150 },
  { id: "huyen-thuy", name: "Huyền Thủy Quy Tức Quyết", kind: "main", src: "common", elem: 3, qi: 1.3, hp: 0.015, thuc: 0.3, realm: 0, ngo: 10, price: 150 },
  { id: "xich-viem", name: "Xích Viêm Tâm Kinh", kind: "main", src: "common", elem: 4, qi: 1.3, hp: 0.015, thuc: 0.3, realm: 0, ngo: 10, price: 150 },
  { id: "thai-thanh", name: "Thái Thanh Chính Khí Quyết", kind: "main", src: "sect", elem: null, qi: 1.6, hp: 0.02, thuc: 0.4, realm: 1, ngo: 20, price: 400, gong: 80 },
  { id: "huyen-thien", name: "Huyền Thiên Kiếm Điển", kind: "main", src: "sect", artSk: ["ht-phi-kiem", "ht-hoanh-khong", "ht-van-kiem", "ht-kiem-trao"], elem: 0, qi: 1.9, hp: 0.02, thuc: 0.4, realm: 2, ngo: 30, price: 900, gong: 160 },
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

// ====== BỔ SUNG CHO CÁC CẢNH GIỚI CAO (Luyện Hư → Độ Kiếp) ======
// realm: cảnh giới tối thiểu (tâm pháp & chiêu thức). Công pháp chỉ hiện trong Tàng Kinh Các khi realm <= cảnh giới hiện tại + 1.
const AUX_REALM = { "quyen-phap": 0, "kiem-quyet": 0, "dao-phap": 0, "thuong-phap": 0, "moc-tien": 0, "thach-pha": 0, "bang-tien": 0, "hoa-cau": 0, "ho-the": 0, "ngu-hanh": 0, "ngu-phong": 0, "dot-huyet": 0,
  "thai-thanh-kiem": 1, "kim-chung": 1, "lang-ba": 1, "huyet-anh": 1, "giai-the": 2, "loi-phap": 3, "bat-hoai": 3 };
SKILLS.forEach(k => { if (k.kind === "aux") k.realm = AUX_REALM[k.id] || 0; });

const MAIN_COMMON = { // tâm pháp phổ thông theo hệ, mỗi 2 cảnh giới một bậc: [Kim, Mộc, Thổ, Thủy, Hỏa]
  2: ["Ngọc Kim Chân Kinh", "Ất Mộc Hồi Xuân Quyết", "Huyền Thổ Trọng Sơn Quyết", "Quý Thủy Ngưng Sương Quyết", "Ly Hỏa Phần Thiên Quyết"],
  4: ["Thiên Kim Bất Hoại Quyết", "Cổ Thụ Trường Sinh Công", "Hậu Đức Tái Vật Công", "Bích Hải Triều Sinh Công", "Tam Muội Chân Hỏa Công"],
  6: ["Hỗn Nguyên Kim Chương", "Vạn Mộc Quy Nguyên Kinh", "Thái Nhạc Trấn Thiên Kinh", "Vạn Lưu Quy Tông Kinh", "Nam Minh Liệt Diệm Kinh"],
  8: ["Cửu Thiên Canh Kim Đại Pháp", "Thái Ất Sinh Mệnh Đại Pháp", "Bất Chu Địa Mẫu Đại Pháp", "Thiên Hà Nhược Thủy Đại Pháp", "Chu Tước Niết Bàn Đại Pháp"],
};
const MC = { 2: { qi: 1.7, hp: 0.02, thuc: 0.5, ngo: 20, price: 1500 }, 4: { qi: 2.4, hp: 0.022, thuc: 0.8, ngo: 35, price: 20000 }, 6: { qi: 3.2, hp: 0.025, thuc: 1.2, ngo: 60, price: 250000 }, 8: { qi: 4.2, hp: 0.028, thuc: 1.6, ngo: 100, price: 3000000 } };
Object.keys(MAIN_COMMON).forEach(r => MAIN_COMMON[r].forEach((name, e) => SKILLS.push({ id: `mc${r}-${e}`, name, kind: "main", src: "common", elem: e, realm: +r, ...MC[r] })));

// Tâm pháp tông môn / bí kíp hiếm / ma công
[
  { id: "tai-huyen", name: "Thái Huyền Đạo Tông Chân Kinh", src: "sect", elem: null, qi: 2.2, hp: 0.025, thuc: 0.7, realm: 3, ngo: 25, price: 8000, gong: 300 },
  { id: "tu-phu", name: "Tử Phủ Thái Hư Quyết", src: "sect", elem: null, qi: 3.1, hp: 0.026, thuc: 1.1, realm: 5, ngo: 47, price: 90000, gong: 1500 },
  { id: "van-phap", name: "Vạn Pháp Quy Nhất Kinh", src: "sect", elem: null, qi: 4.2, hp: 0.028, thuc: 1.5, realm: 7, ngo: 80, price: 1000000, gong: 6000 },
  { id: "dai-dao", name: "Đại Đạo Thiên Âm Kinh", src: "sect", elem: null, qi: 5.6, hp: 0.03, thuc: 2, realm: 9, ngo: 120, price: 12000000, gong: 25000 },
  { id: "hong-mong", name: "Hồng Mông Tử Khí Quyết", src: "rare", elem: null, qi: 3.4, hp: 0.035, thuc: 2, realm: 4, ngo: 60, price: 60000 },
  { id: "thai-so", name: "Thái Sơ Hỗn Độn Kinh", src: "rare", elem: null, qi: 4.6, hp: 0.04, thuc: 2.6, realm: 6, ngo: 95, price: 800000 },
  { id: "vo-thuong", name: "Vô Thượng Đại Đạo Kinh", src: "rare", elem: null, qi: 6, hp: 0.045, thuc: 3.2, realm: 8, ngo: 150, price: 10000000 },
  { id: "van-hon", name: "Vạn Hồn Phệ Thiên Công", src: "demonic", elem: 4, qi: 3, hp: 0.06, thuc: 0, realm: 3, ngo: 30, price: 6000, ma: 20 },
  { id: "tu-la", name: "Huyết Hải Tu La Kinh", src: "demonic", elem: 4, qi: 3.9, hp: 0.07, thuc: 0, realm: 5, ngo: 50, price: 80000, ma: 25 },
  { id: "diet-the", name: "Cửu U Diệt Thế Ma Điển", src: "demonic", elem: null, qi: 5.2, hp: 0.08, thuc: 0, realm: 7, ngo: 80, price: 1000000, ma: 35 },
  { id: "ma-than", name: "Thái Cổ Ma Thần Chân Kinh", src: "demonic", elem: null, qi: 6.8, hp: 0.09, thuc: 0, realm: 9, ngo: 120, price: 12000000, ma: 50 },
].forEach(k => SKILLS.push({ kind: "main", ...k }));

// Chiêu thức mới
[
  // công kích
  { id: "pha-thien", name: "Phá Thiên Chỉ", sub: "atk", src: "common", elem: null, mult: 3, mp: 0.25, cd: 2, price: 1500, fx: "stun", realm: 2 },
  { id: "liet-diem", name: "Liệt Diễm Phần Thiên Chưởng", sub: "atk", src: "common", elem: 4, mult: 4.5, mp: 0.28, cd: 2, price: 18000, fx: "burn", realm: 4 },
  { id: "doan-luu", name: "Thương Hải Đoạn Lưu Trảm", sub: "atk", src: "common", elem: 3, mult: 6.5, mp: 0.3, cd: 2, price: 220000, fx: "stun", realm: 6, wt: "dao", yi: "Đao Ý" },
  { id: "tinh-dau", name: "Chu Thiên Tinh Đấu Kiếm", sub: "atk", src: "common", elem: 0, mult: 10, mp: 0.32, cd: 2, price: 2800000, fx: "stun", realm: 8, wt: "kiem", yi: "Kiếm Ý" },
  { id: "pha-quan", name: "Huyền Thiên Phá Quân Thức", sub: "atk", src: "sect", elem: 0, mult: 4, mp: 0.3, cd: 2, price: 6000, gong: 280, fx: "stun", realm: 3, wt: "thuong", yi: "Thương Ý" },
  { id: "thai-hu-an", name: "Tử Phủ Thái Hư Ấn", sub: "atk", src: "sect", elem: null, mult: 5.6, mp: 0.3, cd: 2, price: 70000, gong: 1500, fx: "stun", realm: 5 },
  { id: "thien-ha", name: "Vạn Pháp Thiên Hà Quyết", sub: "atk", src: "sect", elem: 3, mult: 8, mp: 0.32, cd: 2, price: 800000, gong: 6000, fx: "stun", realm: 7 },
  { id: "vo-cuc", name: "Đại Đạo Vô Cực Thức", sub: "atk", src: "sect", elem: null, mult: 13, mp: 0.34, cd: 2, price: 9000000, gong: 25000, fx: "stun", realm: 9 },
  { id: "diet-the-chuong", name: "Hỗn Độn Diệt Thế Chưởng", sub: "atk", src: "rare", elem: null, mult: 7.5, mp: 0.4, cd: 3, price: 500000, ngo: 75, fx: "stun", realm: 5 },
  { id: "so-kiem", name: "Thái Sơ Hỗn Độn Kiếm", sub: "atk", src: "rare", elem: null, mult: 11, mp: 0.4, cd: 3, price: 6000000, ngo: 120, fx: "stun", realm: 7, wt: "kiem", yi: "Kiếm Ý" },
  { id: "hong-mong-quyet", name: "Hồng Mông Đạo Quyết", sub: "atk", src: "rare", elem: null, mult: 17, mp: 0.42, cd: 3, price: 60000000, ngo: 170, fx: "stun", realm: 9 },
  { id: "van-hon-tram", name: "Vạn Hồn Huyết Trảm", sub: "atk", src: "demonic", elem: 4, mult: 5, mp: 0.28, cd: 2, price: 5000, ma: 15, fx: "burn", realm: 3, wt: "dao", yi: "Đao Ý" },
  { id: "tu-la-kich", name: "Tu La Sát Thần Kích", sub: "atk", src: "demonic", elem: 4, mult: 7, mp: 0.3, cd: 2, price: 70000, ma: 20, fx: "burn", realm: 5, wt: "thuong", yi: "Thương Ý" },
  { id: "diet-the-quang", name: "Diệt Thế Ma Quang", sub: "atk", src: "demonic", elem: null, mult: 10, mp: 0.32, cd: 2, price: 900000, ma: 30, fx: "burn", realm: 7 },
  { id: "ma-than-an", name: "Thái Cổ Ma Thần Ấn", sub: "atk", src: "demonic", elem: null, mult: 15, mp: 0.34, cd: 2, price: 11000000, ma: 40, fx: "burn", realm: 9 },
  // phòng ngự
  { id: "huyen-quy", name: "Huyền Quy Tráo", sub: "def", src: "common", mp: 0.25, cd: 4, val: 0.5, dur: 3, price: 4000, realm: 3 },
  { id: "thanh-lien-ho", name: "Thanh Liên Hộ Thể Quang", sub: "def", src: "common", mp: 0.28, cd: 4, val: 0.6, dur: 3, price: 200000, realm: 6 },
  { id: "bat-diet", name: "Thái Hư Bất Diệt Thuẫn", sub: "def", src: "sect", mp: 0.3, cd: 5, val: 0.68, dur: 4, price: 60000, gong: 1500, realm: 5 },
  { id: "hon-do-chung", name: "Hỗn Độn Chung", sub: "def", src: "rare", mp: 0.32, cd: 5, val: 0.75, dur: 4, price: 5000000, ngo: 120, realm: 7 },
  // thân pháp
  { id: "truy-phong", name: "Truy Phong Độn Pháp", sub: "move", src: "common", val: 40, price: 3000, realm: 3 },
  { id: "suc-dia", name: "Súc Địa Thành Thốn", sub: "move", src: "sect", val: 70, price: 50000, gong: 1200, realm: 5 },
  { id: "na-di", name: "Na Di Hư Không Bộ", sub: "move", src: "rare", val: 110, price: 5000000, ngo: 120, realm: 7 },
  { id: "vo-cuc-don", name: "Thiên Địa Vô Cực Độn", sub: "move", src: "rare", val: 160, price: 50000000, ngo: 170, realm: 9 },
  // bí thuật
  { id: "phan-huyet", name: "Phần Huyết Đại Pháp", sub: "secret", src: "common", val: 0.7, hpCost: 0.25, price: 20000, realm: 4 },
  { id: "giai-the-dai", name: "Thiên Ma Giải Thể Đại Pháp", sub: "secret", src: "demonic", val: 1.4, hpCost: 0.35, price: 70000, ma: 25, realm: 5 },
  { id: "nghich-thien", name: "Nghịch Thiên Cải Mệnh Thuật", sub: "secret", src: "rare", val: 2, hpCost: 0.3, price: 8000000, ngo: 150, realm: 8 },
  // Chiêu của CÔNG PHÁP TẤN CÔNG (src "art"): tự có khi học công pháp đó, chỉ lắp vào ô chiến đấu được khi đang tu luyện nó; tháo lắp tự do ở Công pháp
  { id: "ht-phi-kiem", name: "Huyền Thiên Phi Kiếm", sub: "atk", src: "art", art: "huyen-thien", elem: 0, mult: 2.2, mp: 0.22, cd: 1, price: 0, fx: "stun", realm: 2, wt: "kiem", yi: "Kiếm Ý" },
  { id: "ht-hoanh-khong", name: "Kiếm Khí Hoành Không", sub: "atk", src: "art", art: "huyen-thien", elem: 0, mult: 3, mp: 0.28, cd: 2, price: 0, fx: "stun", realm: 2, wt: "kiem", yi: "Kiếm Ý" },
  { id: "ht-van-kiem", name: "Vạn Kiếm Quy Tông", sub: "atk", src: "art", art: "huyen-thien", elem: 0, mult: 4.2, mp: 0.36, cd: 3, price: 0, fx: "stun", realm: 2, wt: "kiem", yi: "Kiếm Ý" },
  { id: "ht-kiem-trao", name: "Kiếm Tráo Hộ Thân", sub: "def", src: "art", art: "huyen-thien", mp: 0.22, cd: 4, val: 0.55, dur: 3, price: 0, realm: 2 },
].forEach(k => SKILLS.push({ kind: "aux", ...k }));

// Phẩm cấp hiển thị theo cảnh giới yêu cầu
SKILLS.forEach(k => { const r = k.realm || 0; k.grade = `${SK_TIERS[r]} ${r % 2 ? "thượng phẩm" : "hạ phẩm"}`; });
