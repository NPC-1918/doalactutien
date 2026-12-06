// ====== TRANG BỊ ====== slot: weapon (vũ khí) · armor (giáp trụ) · art (pháp bảo)
// wt: loại thông thạo (quyen/kiem/dao/thuong, xem WTYPES) · atk: cộng % công (0.15 = +15%) · hp: cộng % khí huyết gốc cảnh giới · def: giảm % sát thương nhận vào
// hon: pháp bảo thu hồn (Ma đạo) · honCap: số hồn tối đa · only: "maDao" = chỉ bán khi đã nhập Ma đạo
// realm: cấp bậc = cảnh giới tối thiểu để bán ở Tiệm VÀ để trang bị (tên phẩm cấp lấy từ GRADES[realm] trong data_realms.js)
const SLOTS = [{ id: "weapon", name: "Vũ khí" }, { id: "armor", name: "Giáp trụ" }, { id: "art", name: "Pháp bảo" }, { id: "dong", name: "Trùng Đồng" }, { id: "cot", name: "Chí Tôn Cốt" }];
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
EQUIPS.forEach(e => { e.grade = e.organ ? "Thiên phú" : GRADES[e.realm]; });
