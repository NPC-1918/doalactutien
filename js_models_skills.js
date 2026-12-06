// Model công pháp & thần thông (chỉ tra cứu/tính toán, không ghi log). Xem data/skills.js
const SK = id => SKILLS.find(s => s.id === id) || (typeof BOAT_SK !== "undefined" ? BOAT_SK[id] : undefined); // kỹ năng phi chu (data_equip.js) tra cứu như công pháp
const elemName = e => (e == null || e < 0 ? "Vô hệ" : ELEMS[e]);
const counters = (a, b) => a != null && b != null && a >= 0 && b >= 0 && elemHit(a) === b; // a khắc b (ngũ hành + dị hệ, xem data_skills2.js)
const fitElem = k => S.elem < 0 || k.elem == null || k.elem === S.elem; // công pháp hợp hệ linh căn
const mainSk = () => SK(S.main) || SK("dan-khi");
const mast = id => MAST[(S.skills[id] ? S.skills[id].lv : 1) - 1];
const level = () => REALMS.slice(0, S.realm).reduce((s, r) => s + r.layers, 0) + S.layer; // tổng số tầng đã qua
const ngo = () => Math.floor(S.thuc * px("ngo")); // Ngộ Tính suy từ Thần Thức gốc
const unfit = k => k.realm > S.realm || ngo() < (k.ngo || 0); // ép luyện vượt cảnh giới / Ngộ Tính quá thấp → dễ Tẩu Hỏa Nhập Ma
const mismatch = () => { const e = mainSk().elem; return e != null && S.elem >= 0 && e !== S.elem; }; // lệch hệ (Tạp Linh Căn được miễn)
const mainQi = () => (1 + (mainSk().qi - 1) * mast(mainSk().id).eff) * (mismatch() ? 0.5 : 1);
const mainHp = () => Math.floor(R().hp * mainSk().hp * S.layer * mast(mainSk().id).eff);
const thucBase = () => S.thuc + Math.floor(mainSk().thuc * level() * mast(mainSk().id).eff);
const thuc = () => thucBase() + wornAll().reduce((a, e) => a + (e.thucB || 0), 0);
const auxSlots = () => 4 + (S.realm >= 3 ? 1 : 0) + (S.realm >= 5 ? 1 : 0) + (S.realm >= 7 ? 1 : 0) + (S.realm >= 9 ? 1 : 0);
const equippedAux = () => S.aux.map(SK).filter(Boolean);
const thanNow = () => S.than + wornAll().reduce((a, e) => a + (e.thanB || 0), 0) + Math.floor(equippedAux().filter(s => s.sub === "move").reduce((a, s) => a + s.val * mast(s.id).eff, 0));
const maxMp = () => Math.floor(30 * (S.realm + 1) * (1 + S.layer * 0.1) * (1 + thuc() / 100)); // linh lực mỗi trận (Thần Thức)
const spCost = s => Math.max(1, Math.floor(maxMp() * s.mp * mast(s.id).mp));
const cdOf = s => Math.max(0, s.cd - mast(s.id).cd);
const masterCost = id => Math.floor(need() * 0.5 * S.skills[id].lv); // điểm Tu Vi (linh khí) để lĩnh ngộ lên cấp

// Điều kiện học: trả về { can, text, stone, gong }
function learnInfo(k) {
  const stone = price(k), no = text => ({ can: false, text, stone: 0, gong: 0 }), yes = (text, st, g = 0) => ({ can: S.stone >= st && S.gong >= g, text, stone: st, gong: g });
  if (k.src === "sect") {
    if (k.clan) return O().cp ? yes("Gia truyền, miễn phí", 0) : no("Chỉ xuất thân Thế Gia");
    if (inSect() && k.gong) return yes(`${k.gong} cống hiến`, 0, k.gong);
    if (O().cp) return yes(`${stone} linh thạch (bí tịch gia tộc)`, stone);
    return no("Cần là đệ tử tông môn hoặc Thế Gia");
  }
  if (k.src === "rare") {
    if (ngo() < k.ngo) return no(`Cần Ngộ Tính ${k.ngo} (hiện ${ngo()}) để đọc hiểu`);
    return S.scrolls.includes(k.id) ? yes("Tàn quyển kỳ ngộ, miễn phí", 0) : yes(`${stone} linh thạch (Chợ Đen)`, stone);
  }
  if (k.src === "demonic") return yes(`${stone} linh thạch · +${k.ma || 10} Ma Khí, -Chính Khí`, stone);
  return yes(stone ? `${stone} linh thạch` : "Miễn phí", stone);
}

// Khởi tạo công pháp cho nhân vật mới (và nâng cấp save cũ)
function skillInit(rootIdx, originIdx) { // Biến Dị Linh Căn (chỉ số 3): dị hệ Lôi/Phong/Băng/Quang/Ám
  const cp = ORIGINS[originIdx].cp, main = cp ? "gia-truyen" : "dan-khi";
  return { elem: rootIdx === 0 ? -1 : rootIdx === 3 ? rnd(5, 9) : rnd(0, 4), main, aux: ["quyen-phap"], chinh: 100, scrolls: [],
    skills: { [main]: { lv: 1, xp: 0 }, "quyen-phap": { lv: 1, xp: 0 } } };
}
if (S.started && !S.skills) Object.assign(S, skillInit(S.root, S.origin));
