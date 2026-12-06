// ====== TRANG BỊ ====== slot: weapon (vũ khí) · armor (giáp trụ) · quan (quần) · giay (giày) · phichu (phi chu: tăng tốc di chuyển + kỹ năng chiến đấu riêng) · art (pháp bảo)
// wt: loại thông thạo (quyen/kiem/dao/thuong, xem WTYPES) · atk: cộng % công (0.15 = +15%) · hp: cộng % khí huyết gốc cảnh giới · def: giảm % sát thương nhận vào
// hon: pháp bảo thu hồn (Ma đạo) · honCap: số hồn tối đa · only: "maDao" = chỉ bán khi đã nhập Ma đạo
// realm: cấp bậc = cảnh giới tối thiểu để bán ở Tiệm VÀ để trang bị (tên phẩm cấp lấy từ GRADES[realm] trong data_realms.js)
const SLOTS = [{ id: "weapon", name: "Vũ khí" }, { id: "armor", name: "Giáp trụ" }, { id: "quan", name: "Quần" }, { id: "giay", name: "Giày" }, { id: "phichu", name: "Phi chu" }, { id: "art", name: "Pháp bảo" }, { id: "dong", name: "Trùng Đồng" }, { id: "cot", name: "Chí Tôn Cốt" }];
const EQUIPS = [
  // --- Phàm khí (Phàm Nhân) ---
  { id: "quyen-sao", name: "Thiết Quyền Sáo", slot: "weapon", wt: "quyen", atk: 0.12, price: 120, realm: 0 },
  { id: "thiet-kiem", name: "Thiết Kiếm", slot: "weapon", wt: "kiem", atk: 0.15, price: 150, realm: 0 },
  { id: "dai-dao", name: "Đại Đao", slot: "weapon", wt: "dao", atk: 0.18, price: 180, realm: 0 },
  { id: "thiet-thuong", name: "Hắc Thiết Thương", slot: "weapon", wt: "thuong", atk: 0.16, price: 170, realm: 0 },
  { id: "da-giap", name: "Da Thú Hộ Giáp", slot: "armor", hp: 0.15, def: 0.05, price: 120, realm: 0 },
  { id: "ngoc-boi", name: "Hộ Thân Ngọc Bội", slot: "art", hp: 0.1, def: 0.05, price: 400, realm: 0 },
  // --- Pháp khí (Luyện Khí) ---
  { id: "linh-kiem", name: "Linh Kiếm Thanh Phong", slot: "weapon", wt: "kiem", atk: 0.35, price: 900, realm: 1 },
  { id: "huyet-dao", name: "Huyết Ảnh Đao", slot: "weapon", wt: "dao", atk: 0.4, price: 1000, realm: 1 },
  { id: "linh-quyen", name: "Linh Thạch Quyền Sáo", slot: "weapon", wt: "quyen", atk: 0.33, price: 850, realm: 1 },
  { id: "linh-thuong", name: "Thanh Phong Thương", slot: "weapon", wt: "thuong", atk: 0.37, price: 950, realm: 1 },
  { id: "huyen-giap", name: "Huyền Thiết Giáp", slot: "armor", hp: 0.35, def: 0.12, price: 700, realm: 1 },
  { id: "linh-boi", name: "Thanh Linh Phù Ấn", slot: "art", atk: 0.08, hp: 0.15, def: 0.06, price: 1100, realm: 1 },
  { id: "thap-hon-phan", name: "Thập Hồn Phiên", slot: "art", atk: 0.1, hon: true, honCap: 10, price: 1500, realm: 1, only: "maDao" },
];
// --- Từ Trúc Cơ trở lên: sinh theo bậc (chỉ cần sửa các mảng dưới để cân chỉnh) ---
const TIER_ATK = [0.15, 0.38, 0.45, 0.55, 0.65, 0.75, 0.85, 0.95, 1.05, 1.15]; // % công của vũ khí theo bậc (v5.2: hạ từ tối đa 500% xuống ~115%)
const TIER_HP = [0.15, 0.35, 0.55, 0.8, 1.1, 1.5, 2, 2.6, 3.3, 4];        // % khí huyết của giáp
const TIER_DEF = [0.05, 0.12, 0.18, 0.24, 0.3, 0.34, 0.38, 0.42, 0.46, 0.5]; // % giảm sát thương của giáp
const tierPrice = (t, k = 1) => { const v = 900 * 4 ** (t - 1) * k, d = 10 ** (String(Math.round(v)).length - 2); return Math.round(v / d) * d; };
const PRE = [null, null, "Huyền Thiết", "Xích Tinh", "Tử Điện", "Thiên Cương", "Hỗn Nguyên", "Thái Hư", "Cửu Thiên", "Hồng Mông"];
const W_BASE = { quyen: ["Quyền Sáo", 0.95], kiem: ["Kiếm", 1], dao: ["Đao", 1.1], thuong: ["Thương", 1.05] };
const ARMOR_N = [null, null, "Hộ Tâm Giáp", "Xích Tinh Chiến Giáp", "Tử Điện Chiến Giáp", "Thiên Cương Bảo Giáp", "Hỗn Nguyên Đạo Bào", "Thái Hư Thánh Giáp", "Cửu Thiên Huyền Giáp", "Hồng Mông Thánh Y"];
const ART_N = [null, null, "Trấn Hồn Linh Châu", "Xích Tinh Kim Đỉnh", "Nguyên Anh Bảo Tháp", "Thiên Cương Ấn", "Hỗn Nguyên Châu", "Thái Hư Kính", "Cửu Thiên Ngọc Tỷ", "Hồng Mông Tử Khí Bình"];
for (let t = 2; t < REALMS.length; t++) {
  Object.keys(W_BASE).forEach(wt => EQUIPS.push({ id: `w${t}-${wt}`, name: `${PRE[t]} ${W_BASE[wt][0]}`, slot: "weapon", wt, atk: +(TIER_ATK[t] * (wt === "dao" ? 1.06 : wt === "quyen" ? 0.96 : 1)).toFixed(2), price: tierPrice(t, W_BASE[wt][1]), realm: t }));
  EQUIPS.push({ id: `a${t}`, name: ARMOR_N[t], slot: "armor", hp: TIER_HP[t], def: TIER_DEF[t], price: tierPrice(t, 0.8), realm: t });
  EQUIPS.push({ id: `p${t}`, name: ART_N[t], slot: "art", atk: +(TIER_ATK[t] * 0.3).toFixed(2), hp: +(TIER_HP[t] * 0.4).toFixed(2), def: +(TIER_DEF[t] * 0.35).toFixed(2), price: tierPrice(t, 1.3), realm: t });
}
// Pháp bảo thu hồn cao cấp (chỉ Ma đạo)
EQUIPS.push({ id: "van-hon-phan", name: "Vạn Hồn Phiên", slot: "art", atk: 0.25, hon: true, honCap: 30, price: tierPrice(4, 1.2), realm: 4, only: "maDao" });
EQUIPS.push({ id: "huyet-hai-phan", name: "Huyết Hải Hồn Phiên", slot: "art", atk: 0.6, hon: true, honCap: 80, price: tierPrice(7, 1.2), realm: 7, only: "maDao" });
// Trang bị đặc biệt (ô riêng): Trùng Đồng, Chí Tôn Cốt. organ: true => không bán ở tiệm, không vứt được; nhận miễn phí khi có thể chất tương ứng, hoặc móc / đào từ người khác (js_systems_organs.js)
EQUIPS.push({ id: "trung-dong", name: "Trùng Đồng", slot: "dong", atk: 0.35, def: 0.08, thucB: 20, price: 0, realm: 0, only: "organ", organ: true, desc: "Đôi mắt hai con ngươi: công +35%, giảm 8% sát thương, Thần Thức +20." });
EQUIPS.push({ id: "chi-ton-cot", name: "Chí Tôn Cốt", slot: "cot", hp: 0.5, atk: 0.1, def: 0.1, price: 0, realm: 0, only: "organ", organ: true, desc: "Xương chí tôn: khí huyết +50%, công +10%, giảm 10% sát thương." });
// ====== v5.4: ICON LƯỚI + TRANG BỊ MỚI ======
// Icon dùng chung 1 ảnh img_equips_sheet.jpg (lưới 8 cột × 5 hàng, ô 128px): e.ico = hàng×8 + cột. e.fx = bộ lọc màu CSS để icon dùng lại vẫn khác sắc (xoay màu theo bậc).
// Giáp trụ chưa có icon trong sheet (hiện chữ đầu tên). Trang bị có file riêng img_equips_<id>.png (vd thanh-ngoc-phi-kiem) thì không cần ico.
const EQ_FX = (h, sat) => h || sat ? `hue-rotate(${h || 0}deg)${sat && sat !== 1 ? ` saturate(${sat})` : ""}` : "";
// Vũ khí gốc, theo bậc 0..9 (Phàm Nhân … Độ Kiếp): [ô icon, xoay màu°, bão hòa]
const W_ICO = {
  quyen: [[20], [20, 200, 2], [20], [20, 170, 3], [20, 30, 2.5], [20, 40, 2], [20, 260, 2], [20, 300, 2.5], [20, 60, 2.5], [20, 10, 3]],
  kiem: [[21], [0], [21], [0, 170], [0, 130], [0, 30], [0, 100], [0, 300], [0, 60], [0, 225]],
  dao: [[22, 220], [22], [22, 190], [1], [1, 260], [1, 150], [22, 280], [1, 100], [22, 60], [1, 40]],
  thuong: [[2, 40], [23], [2], [23, 30], [2, 100], [23, 200], [2, 230], [23, 300], [2, 160], [23, 60]],
};
// Pháp bảo có sẵn (theo id)
const ART_ICO = { "ngoc-boi": [12], "linh-boi": [12, 100], "thap-hon-phan": [15], p2: [9], p3: [11], p4: [32], p5: [33, 170], p6: [16], p7: [37], p8: [33], p9: [10], "van-hon-phan": [15, 270], "huyet-hai-phan": [36, 150] };
EQUIPS.forEach(e => { const m = e.slot === "weapon" && e.wt ? W_ICO[e.wt] && W_ICO[e.wt][e.realm] : ART_ICO[e.id]; if (m) { e.ico = m[0]; const f = EQ_FX(m[1], m[2]); if (f) e.fx = f; } });

// Trang bị MỚI: [id, tên, ô, loại thông thạo (null = không), bậc, ico, kiểu / [ico, xoay màu]]
// Kiểu pháp bảo: atk = thiên công · def = thiên thủ · mix = cân bằng. Chỉ số tính theo TIER_* như trang bị sinh theo bậc.
const ART_STYLE = { atk: [0.5, 0.2, 0.15], def: [0.1, 0.6, 0.45], mix: [0.3, 0.4, 0.35] };
const NEW_GEAR = [
  // vũ khí
  ["thanh-lien-con", "Thanh Liên Côn", "weapon", "thuong", 1, 26],
  ["thanh-moc-phu", "Thanh Mộc Đại Phủ", "weapon", "dao", 1, 4],
  ["hai-trieu-xoa", "Hải Triều Tam Xoa", "weapon", "thuong", 2, 17],
  ["han-bang-phu", "Hàn Băng Phủ", "weapon", "dao", 2, 25],
  ["linh-moc-truong", "Linh Mộc Trượng", "weapon", "thuong", 3, 5],
  ["loi-dinh-tien", "Lôi Đình Tiên", "weapon", null, 3, 19], // roi: không có loại thông thạo, bù +8% công
  ["thai-duong-con", "Thái Dương Côn", "weapon", "thuong", 4, 18],
  ["thien-ma-phu", "Thiên Ma Phủ", "weapon", "dao", 4, [4, 180]],
  ["kim-long-kich", "Kim Long Họa Kích", "weapon", "thuong", 5, 3],
  ["thanh-ngoc-phi-kiem", "Thanh Ngọc Phi Kiếm", "weapon", "kiem", 5, null], // ảnh riêng img_equips_thanh-ngoc-phi-kiem.png
  ["thai-am-truong", "Thái Âm Nguyệt Trượng", "weapon", "thuong", 6, 39],
  ["phuong-hoang-kich", "Phượng Hoàng Liệt Hỏa Kích", "weapon", "thuong", 7, 24],
  ["cuu-thien-long-xoa", "Cửu Thiên Long Xoa", "weapon", "thuong", 8, 38],
  // pháp bảo
  ["thuy-truc-tieu", "Thúy Trúc Ngọc Tiêu", "art", null, 1, 7, "atk"],
  ["thanh-van-phien", "Thanh Vân Phiến", "art", null, 2, 27, "atk"],
  ["phong-thu-but", "Thanh Phong Thư Bút", "art", null, 2, 13, "mix"],
  ["bach-van-phat-tran", "Bạch Vân Phất Trần", "art", null, 2, 14, "def"],
  ["duong-nguyen-ho-lo", "Dưỡng Nguyên Hồ Lô", "art", null, 2, 31, "def"],
  ["kim-van-co-cam", "Kim Văn Cổ Cầm", "art", null, 3, 8, "mix"],
  ["than-quang-phien", "Thần Quang Chiết Phiến", "art", null, 3, 6, "atk"],
  ["kim-chung-trao", "Kim Chung Tráo", "art", null, 3, 30, "def"],
  ["tu-tieu-dich", "Tử Tiêu Phá Trận Địch", "art", null, 4, 28, "atk"],
  ["ngu-hanh-ky", "Ngũ Hành Kỳ", "art", null, 4, 36, "mix"],
  ["tinh-ha-cam", "Tinh Hà Cầm", "art", null, 5, 29, "mix"],
  ["linh-tuyet-phat-tran", "Linh Tuyết Phất Trần", "art", null, 5, 35, "def"],
  ["mac-long-but", "Mặc Long Phán Quan Bút", "art", null, 6, 34, "atk"],
];
NEW_GEAR.forEach(([id, name, slot, wt, t, ico, style]) => {
  const e = { id, name, slot, realm: t };
  if (slot === "weapon") { const k = wt ? 1 : 1.08; e.wt = wt || undefined; e.atk = +(TIER_ATK[t] * k).toFixed(2); e.price = tierPrice(t, 1.05 * k); }
  else { const m = ART_STYLE[style]; e.atk = +(TIER_ATK[t] * m[0]).toFixed(2); e.hp = +(TIER_HP[t] * m[1]).toFixed(2); e.def = +(TIER_DEF[t] * m[2]).toFixed(2); e.price = tierPrice(t, 1.3); }
  if (ico != null) { const a = [].concat(ico); e.ico = a[0]; const f = EQ_FX(a[1], a[2]); if (f) e.fx = f; }
  EQUIPS.push(e);
});
// ====== v5.5: Ô QUẦN + GIÀY, ICON GIÁP, AURA ======
// Sheet 2: img_equips_sheet2.jpg (lưới 8×8, ô 96px, e.sh = 2): ô 0–22 áo / giáp, 23–48 quần, 49–58 giày. Sheet 1 (vũ khí / pháp bảo) là mặc định.
const ARMOR_ICO = { "da-giap": 4, "huyen-giap": 6, a2: 8, a3: 10, a4: 12, a5: 11, a6: 13, a7: 18, a8: 15, a9: 17 };
EQUIPS.forEach(e => { if (e.slot === "armor" && ARMOR_ICO[e.id] != null) { e.ico = ARMOR_ICO[e.id]; e.sh = 2; } });
// Aura (viền sáng nhấp nháy) cho icon tối màu: khóa "sheet:ô" → màu. Chỉ hiện khi icon không bị đổi màu (fx).
const EQ_AURA = { "1:21": "#8f9bff", "1:22": "#e0463a", "2:16": "#d0453a", "2:19": "#a35bd6", "2:42": "#d0453a", "2:45": "#a35bd6", "2:57": "#e0463a", "3:7": "#e0463a" };
// Quần / giày / giáp mới: [id, tên, bậc, ô icon sheet 2, kiểu]
const BOOT_THAN = [1, 3, 6, 10, 15, 22, 30, 40, 52, 65]; // Thân Pháp cộng thêm theo bậc (giày)
const NEW_ARMOR = [
  ["tho-bo-y", "Thô Bố Y", 0, 0], ["boi-tam-giap", "Da Thú Bối Tâm", 0, 1], ["thanh-bo-dao-bao", "Thanh Bố Đạo Bào", 0, 2], ["mien-giap", "Miên Giáp", 0, 3],
  ["luc-diep-dao-y", "Lục Diệp Đạo Y", 1, 5], ["thanh-van-phap-bao", "Thanh Vân Pháp Bào", 1, 7], ["xich-viem-phap-bao", "Xích Viêm Pháp Bào", 2, 9],
  ["thanh-moc-ho-the", "Thanh Mộc Hộ Thể Bào", 3, 14], ["u-minh-hac-bao", "U Minh Hắc Bào", 4, 16], ["tu-anh-ma-bao", "Tử Ảnh Ma Bào", 5, 19],
  ["ngu-thai-tien-y", "Ngũ Thải Tiên Y", 6, 20], ["phuong-vu-hoa-bao", "Phượng Vũ Hỏa Bào", 7, 21], ["thanh-quang-chien-giap", "Thánh Quang Chiến Giáp", 8, 22],
];
const NEW_PANTS = [
  ["bo-kho-pha-cuu", "Bố Khố Phá Cựu", 0, 23], ["da-thu-kho", "Da Thú Khố", 0, 24], ["trien-cuoc-kho", "Triền Cước Khố", 0, 25], ["tho-bo-kho", "Thô Bố Khố", 0, 26],
  ["thiet-tat-kho", "Thiết Tất Khố", 1, 27], ["huyen-thiet-ho-thoi", "Huyền Thiết Hộ Thối", 1, 28], ["lu-hanh-kho", "Lữ Hành Khố", 1, 29], ["thanh-diep-kho", "Thanh Diệp Khố", 1, 31],
  ["thiet-ban-ho-kho", "Thiết Ban Hộ Khố", 2, 30], ["thanh-cuong-ho-thoi", "Thanh Cương Hộ Thối", 2, 32], ["bach-thiet-ho-thoi", "Bạch Thiết Hộ Thối", 2, 33], ["xich-hoa-kho", "Xích Hỏa Khố", 2, 34],
  ["liet-diem-kho", "Liệt Diễm Khố", 3, 35], ["han-tinh-ho-thoi", "Hàn Tinh Hộ Thối", 3, 36],
  ["loi-van-kho", "Lôi Văn Khố", 4, 37], ["huyen-bang-ho-thoi", "Huyền Băng Hộ Thối", 4, 38],
  ["thanh-phong-kho", "Thanh Phong Khố", 5, 39], ["thanh-linh-kho", "Thanh Linh Khố", 5, 40],
  ["huyet-ma-kho", "Huyết Ma Khố", 6, 42], ["tu-anh-ma-kho", "Tử Ảnh Ma Khố", 6, 45],
  ["tinh-ha-kho", "Tinh Hà Khố", 7, 43], ["tinh-than-kho", "Tinh Thần Khố", 7, 46],
  ["kim-long-chien-kho", "Kim Long Chiến Khố", 8, 41], ["phuong-vu-hoa-kho", "Phượng Vũ Hỏa Khố", 8, 47],
  ["thanh-quang-kho", "Thánh Quang Khố", 9, 44], ["thien-tien-kho", "Thiên Tiên Khố", 9, 48],
];
const NEW_BOOTS = [
  ["van-hanh-ngoa", "Vân Hành Ngoa", 0, 49], ["thuy-van-ngoa", "Thủy Vân Ngoa", 1, 50], ["hau-tho-ngoa", "Hậu Thổ Ngoa", 1, 51], ["liet-diem-ngoa", "Liệt Diễm Ngoa", 2, 52],
  ["thanh-moc-ngoa", "Thanh Mộc Ngoa", 3, 53], ["loi-quang-ngoa", "Lôi Quang Ngoa", 4, 54], ["han-bang-ngoa", "Hàn Băng Ngoa", 5, 55], ["kim-long-ngoa", "Kim Long Chiến Ngoa", 6, 56],
  ["u-minh-ma-ngoa", "U Minh Ma Ngoa", 7, 57], ["thien-vu-tien-ngoa", "Thiên Vũ Tiên Ngoa", 9, 58],
];
// Giáp mới = áo bào: khí huyết / giảm thương ×0.85 nhưng có thêm % công. Quần: ×0.4 khí huyết, ×0.25 giảm thương. Giày: ×0.25 khí huyết, ×0.15 giảm thương + Thân Pháp.
NEW_ARMOR.forEach(([id, name, t, ico]) => EQUIPS.push({ id, name, slot: "armor", realm: t, hp: +(TIER_HP[t] * 0.85).toFixed(2), def: +(TIER_DEF[t] * 0.85).toFixed(2), atk: +(TIER_ATK[t] * 0.12).toFixed(2), price: tierPrice(t, 0.8), ico, sh: 2 }));
NEW_PANTS.forEach(([id, name, t, ico]) => EQUIPS.push({ id, name, slot: "quan", realm: t, hp: +(TIER_HP[t] * 0.4).toFixed(2), def: +(TIER_DEF[t] * 0.25).toFixed(2), price: tierPrice(t, 0.5), ico, sh: 2 }));
NEW_BOOTS.forEach(([id, name, t, ico]) => EQUIPS.push({ id, name, slot: "giay", realm: t, hp: +(TIER_HP[t] * 0.25).toFixed(2), def: +(TIER_DEF[t] * 0.15).toFixed(2), thanB: BOOT_THAN[t], price: tierPrice(t, 0.55), ico, sh: 2 }));
// ====== v5.6: PHI CHU (ô riêng) ======
// Sheet 3: img_equips_sheet3.jpg (lưới 5×2, ô 128px, e.sh = 3). Số cột / hàng mỗi sheet: EQ_SHEETS (dùng trong imgTag).
const EQ_SHEETS = { 1: [8, 5], 2: [8, 8], 3: [5, 2] };
// speed: tốc độ di chuyển cộng thêm (0.3 = +30%, xem travelSpeed trong js_systems_travel.js).
// skills: danh sách kỹ năng chiến đấu của phi chu (3 kỹ năng mỗi chiếc). Không cần học, không lên thông thạo; chọn mang vào trận ở tab Công pháp (mục Phi chu kỹ),
// số ô chọn = boatSlots() (js_models_arts.js). sub: atk (mult) | def (val, dur) | mind (val, dur: tăng sát thương vài đòn). fx stun / burn hoạt động ngay.
const BOAT_SPEED = [0.3, 0.5, 0.8, 1.2, 1.8, 2.6, 3.6, 5, 7, 10];
const bAtk = (name, mult, mp, cd, fx) => ({ name, sub: "atk", mult, mp, cd, fx });
const bDef = (name, val, dur, mp, cd) => ({ name, sub: "def", val, dur, mp, cd });
const bMind = (name, val, dur, mp, cd) => ({ name, sub: "mind", val, dur, mp, cd });
const BOATS = [
  ["thanh-moc-tieu-chu", "Thanh Mộc Tiểu Chu", 0, 0, [bDef("Phong Hành Thuẫn", 0.2, 2, 0.1, 4), bAtk("Mộc Chu Đâm", 1.4, 0.12, 1), bMind("Thuận Phong Tụ Khí", 0.2, 3, 0.1, 5)]],
  ["khac-van-phi-chu", "Khắc Vân Phi Chu", 1, 1, [bDef("Vân Vụ Ẩn Độn", 0.3, 3, 0.12, 4), bAtk("Vân Long Hiện Trảo", 1.8, 0.16, 1), bMind("Ngự Vân Thuật", 0.25, 3, 0.12, 5)]],
  ["thuy-ngoc-lien-chu", "Thúy Ngọc Liên Chu", 2, 2, [bAtk("Liên Hoa Phá Lãng", 2.9, 0.24, 2), bDef("Thúy Liên Hộ Thể", 0.4, 3, 0.2, 4), bAtk("Ngọc Diệp Phi Đao", 2, 0.15, 1)]],
  ["ngan-nguyet-chu", "Ngân Nguyệt Chu", 3, 3, [bAtk("Ngân Nguyệt Trảm", 3.6, 0.26, 2, "stun"), bDef("Nguyệt Hoa Kết Giới", 0.45, 3, 0.22, 4), bAtk("Tinh Huy Phi Phiến", 2.6, 0.17, 1)]],
  ["kim-kiem-phi-chu", "Kim Kiếm Phi Chu", 4, 4, [bAtk("Kim Kiếm Phi Xạ", 4.8, 0.27, 2), bDef("Kiếm Khí Hộ Chu", 0.5, 3, 0.24, 4), bMind("Phi Kiếm Tụ Thế", 0.4, 3, 0.2, 5)]],
  ["phuong-thu-hoa-chu", "Phượng Thủ Hỏa Chu", 5, 5, [bAtk("Phượng Hỏa Phần Thiên", 6, 0.29, 3, "burn"), bDef("Niết Bàn Hỏa Tráo", 0.55, 3, 0.26, 4), bAtk("Hỏa Vũ Liên Châu", 4.2, 0.2, 1)]],
  ["loi-long-chien-ham", "Lôi Long Chiến Hạm", 6, 6, [bAtk("Lôi Long Oanh Kích", 7.2, 0.3, 3, "stun"), bDef("Lôi Điện Chướng", 0.6, 3, 0.28, 4), bMind("Long Tức Thuật", 0.5, 4, 0.24, 5)]],
  ["ma-cot-phuong-chu", "Ma Cốt Phương Chu", 7, 7, [bDef("Ma Cốt Giáp Tráo", 0.6, 4, 0.3, 5), bAtk("Cốt Trảo Xé Hồn", 8, 0.3, 3, "burn"), bMind("Huyết Tế Chiến Ý", 0.6, 4, 0.26, 5)]],
  ["bach-kim-thien-cung", "Bạch Kim Thiên Cung Phi Thuyền", 8, 8, [bAtk("Thiên Cung Thánh Quang Pháo", 10, 0.33, 3, "stun"), bDef("Thánh Quang Hộ Chu", 0.7, 4, 0.3, 5), bMind("Kim Luân Tụ Thế", 0.7, 4, 0.28, 5)]],
  ["hon-don-than-chu", "Hỗn Độn Hư Không Thần Chu", 9, 9, [bAtk("Hư Không Thôn Thiên", 12, 0.34, 3, "burn"), bDef("Hỗn Độn Hộ Giới", 0.75, 4, 0.32, 5), bAtk("Tinh Hà Chấn Động", 8.5, 0.26, 2, "stun")]],
];
const BOAT_SK = {}; // tra cứu kỹ năng phi chu theo id (SK() trong js_models_skills.js)
BOATS.forEach(([id, name, t, ico, sk]) => { sk.forEach((k, i) => { k.id = `pc-${id}-${i}`; k.kind = "aux"; k.boat = true; k.elem = null; BOAT_SK[k.id] = k; }); EQUIPS.push({ id, name, slot: "phichu", realm: t, speed: BOAT_SPEED[t], price: tierPrice(t, 1.5), ico, sh: 3, skills: sk }); });
EQUIPS.forEach(e => { e.grade = e.organ ? "Thiên phú" : GRADES[e.realm]; });
