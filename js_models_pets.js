// Model Ngự linh / Ngự thú (chỉ tra cứu / tính toán). Save: S.pets = { list: [pet], eggs: [egg], active: id|null, art: cấp Ngự Thú Quyết, nid }
// pet = { id, sp (id linh thú | "m<chỉ số yêu thú>"), name, sub, kind: "linh"|"thu", elem, glyph, g (giai 0..9), lv (1..3), xp, b (huyết mạch), bm (huyết mạch tối đa), sk: [id chiêu], carry }
const petSkill = id => PET_SKILLS.find(s => s.id === id);
const petOf = id => (S.pets ? S.pets.list.find(p => p.id === id) : null);
const petActiveObj = () => (S.pets && S.pets.active ? petOf(S.pets.active) : null);
const petArt = () => (S.pets ? S.pets.art || 0 : 0);
const petGiaiTxt = p => `${PET_GIAI[p.g]} ${PET_LV[p.lv - 1]}`;
const petHp = p => Math.floor(REALMS[p.g].hp * 0.9 * PET_BLOOD[p.b].m * (1 + 0.12 * (p.lv - 1)) * (p.kind === "linh" ? 1.3 : 1));
const petMul = () => 1 + PET_ART_DMG * petArt();
const petAtk = p => Math.floor(petHp(p) / 10 * petMul() * (1 + 0.04 * p.b));
const petMagic = p => Math.floor(petAtk(p) * 1.5); // pháp lực: dùng cho chiêu hệ
const petMp = p => 20 + 14 * p.g + 6 * p.b;
const petThan = p => 10 + 9 * p.g + 6 * p.b + (p.lv - 1) * 3;
const petCost = p => 3 * (p.g + 1) + 4 * p.b + (p.kind === "linh" ? 4 : 0); // ngự lực chiếm khi mang theo
const petCap = () => 30 + 22 * S.realm + Math.floor(thuc() / 8) + PET_ART_ARM * petArt(); // ngự lực tối đa
const petUsed = () => (S.pets ? S.pets.list.filter(p => p.carry).reduce((a, p) => a + petCost(p), 0) : 0);
const petXpNeed = p => Math.floor(40 * (p.g + 1) ** 1.6 * p.lv);
const petSlots = p => 2 + Math.floor(p.g / 3) + (p.b >= 3 ? 1 : 0); // số chiêu tối đa
const petFeedCost = p => Math.max(5, 12 * (p.g + 1) ** 1.5 | 0);
const petAdvCost = p => Math.floor(400 * (p.g + 1) ** 2.2);
const petBloodCost = p => Math.floor(1500 * (p.b + 1) ** 2 * (p.g + 1));
const petBloodRate = p => Math.max(0.1, 0.6 - 0.1 * p.b);
const petAdvRate = p => Math.max(0.25, 0.85 - 0.06 * p.g + 0.03 * petArt());
const petTameRate = g => Math.max(0.05, Math.min(0.9, 0.3 + PET_ART_TAME * petArt() + thuc() / (thuc() + 300) * 0.3 - 0.07 * Math.max(0, g - S.realm) + (S.van || 0) / 800));
const petTameCost = g => Math.floor(30 * (g + 1) ** 2);
const petName = sp => (sp.startsWith("m") ? (MONSTERS[+sp.slice(1)] || {}).name : (PET_LINH.find(x => x.id === sp) || {}).name) || sp;
const petElemTxt = p => elemName(p.elem);
function petDesc(p) { return `${p.kind === "linh" ? "Linh thú" : "Ngự thú"} · ${p.sub || p.name}`; }
