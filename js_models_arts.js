// Model trang bị, thông thạo (Mastery), Ý cảnh, thu hồn. Chỉ tra cứu/tính toán (xem js_systems_arts.js cho hành động)
// Trạng thái thêm vào save: S.mas {loại:{lv,xp}} · S.yi {loại:cấp} · S.equip {weapon,armor,art} · S.gear [id trang bị trong túi] · S.hon
const WTYPES = [
  { id: "quyen", name: "Quyền pháp", yi: "Quyền Ý" },
  { id: "kiem", name: "Kiếm", yi: "Kiếm Ý" },
  { id: "dao", name: "Đao", yi: "Đao Ý" },
  { id: "thuong", name: "Thương", yi: "Thương Ý" },
];
// atk: cộng % công khi đeo vũ khí cùng loại · eff: nhân hiệu quả vũ khí / chiêu thức cùng loại (chưa luyện = giảm 40%)
const MASLV = [
  { name: "Chưa nhập môn", atk: 0, eff: 0.6 },
  { name: "Nhập môn", atk: 0.03, eff: 0.85 },
  { name: "Tiểu Thành", atk: 0.08, eff: 1 },
  { name: "Đại Thành", atk: 0.15, eff: 1 },
  { name: "Viên Mãn", atk: 0.25, eff: 1 },
];
const MAS_XP = [10, 40, 120, 300]; // điểm để lên Nhập môn / Tiểu Thành / Đại Thành / Viên Mãn
const YI_MAX = 5, YI_DMG = 0.08, YI_CRIT = 0.04; // mỗi cấp Ý Cảnh: +8% sát thương chiêu, +4% bộc phát
const SOUL_ATK = 0.03, SOUL_BASE_CAP = 5; // mỗi hồn +3% công; Ma đạo tự thu tối đa 5 hồn

const WT = id => WTYPES.find(w => w.id === id);
const gearOf = id => EQUIPS.find(e => e.id === id);
const worn = slot => (S.equip && S.equip[slot] ? gearOf(S.equip[slot]) : null);
const slotsNow = () => SLOTS.concat(Array.from({ length: extraSlotN() }, (_, i) => ({ id: "ctl" + (i + 1), name: "Ô điều khiển " + (i + 1), any: true }))); // mỗi 100 Thần Thức +1 ô vũ khí/pháp bảo
const CTL_W = 0.25; // v5.2: ô điều khiển (mở nhờ Thần Thức) chỉ phát huy 25% công / khí huyết / giảm sát thương của món đang đeo
const wornW = () => slotsNow().map(s => [worn(s.id), s.any ? CTL_W : 1]).filter(x => x[0]); // [trang bị, hệ số ô]
const wornAll = () => slotsNow().map(s => worn(s.id)).filter(Boolean);
const masLv = wt => (S.mas && S.mas[wt] ? S.mas[wt].lv : 0);
const masEff = wt => (wt ? MASLV[masLv(wt)].eff : 1);
const masAtk = wt => (wt ? MASLV[masLv(wt)].atk : 0);
const yiLv = wt => (S.yi && S.yi[wt]) || 0;
const maDao = () => S.ma >= 30 || !!(S.titles && S.titles.maDau) || !!PH().devour;
const soulGear = () => wornAll().find(e => e.hon);
const soulOn = () => maDao() || !!soulGear();
const soulCap = () => (soulGear() ? soulGear().honCap : 0) + (maDao() ? SOUL_BASE_CAP : 0);
const boatSlots = () => 2 + (S.realm >= 6 ? 1 : 0); // số kỹ năng phi chu mang vào trận
const boatSel = () => { const b = worn("phichu"); if (!b || !b.skills) return []; const sel = S.boatSk && S.boatSk[b.id]; return sel ? sel.filter(id => b.skills.some(k => k.id === id)) : b.skills.slice(0, boatSlots()).map(k => k.id); }; // chưa chọn thì mặc định lấy những kỹ năng đầu
const boatSkills = () => boatSel().map(SK).filter(Boolean); // kỹ năng phi chu đã chọn, nối vào trận (battleInit)
const boatSpd = () => wornAll().reduce((a, e) => a + (e.speed || 0), 0); // tốc độ di chuyển cộng thêm từ phi chu
// ---- CÔNG = (thuần công gốc + thuần công trang bị) × (1 + % công) ----
// Thuần công (atkF): điểm công cố định của trang bị, tính từ e.atk gốc theo khí huyết cảnh giới của món đó. % công (atkP): chỉ còn một phần nhỏ, cộng dồn cùng thông thạo / hồn / buff và có TRẦN ATK_PCT_CAP.
const ATK_DIV = 9, ATK_FLAT_K = 0.8, ATK_PCT_SHARE = 0.2, ATK_PCT_CAP = 0.6; // chia khí huyết ra công gốc · hệ số thuần công trang bị · phần % giữ lại · trần % công
EQUIPS.forEach(e => { if (e.atk) { e.atkF = Math.max(1, Math.round(REALMS[e.realm || 0].hp / ATK_DIV * e.atk * ATK_FLAT_K)); e.atkP = +(e.atk * ATK_PCT_SHARE).toFixed(3); } });
const atkFlat = () => Math.floor(wornW().reduce((a, [e, k]) => a + (e.atkF || 0) * k * (e.slot === "weapon" ? masEff(e.wt) : 1), 0));
const atkPctRaw = () => { const w = worn("weapon"); return wornW().reduce((a, [e, k]) => a + (e.atkP || 0) * k, 0) + (w ? masAtk(w.wt) : 0) + (soulOn() ? (S.hon || 0) * SOUL_ATK : 0) + (O().weapon && !PH().noWeapon ? 0.1 : 0) + (S.buff && S.buff.bao > 0 ? 0.5 : 0); };
const atkPct = () => Math.min(ATK_PCT_CAP, atkPctRaw());
const gearHp = () => Math.floor(R().hp * wornW().reduce((a, [e, k]) => a + (e.hp || 0) * k, 0));
const gearDef = () => 1 - Math.min(0.7, wornW().reduce((a, [e, k]) => a + (e.def || 0) * k, 0));
const masCost = wt => Math.max(1, Math.floor(need() * 0.05 * (masLv(wt) + 1)));
const yiCost = wt => Math.max(1, Math.floor(need() * 0.4 * (yiLv(wt) + 1)));
const yiReq = wt => (yiLv(wt) === 0 ? 3 : 4); // cấp thông thạo tối thiểu để mở / nâng Ý Cảnh
const pc = x => Math.round(x * 100);
function gearDesc(g) {
  return [g.atkF ? `Thuần công +${g.atkF}${g.atkP ? ` · Công +${pc(g.atkP)}%` : ""}` : "", g.hp ? `Khí huyết +${pc(g.hp)}%` : "", g.def ? `Giảm ${pc(g.def)}% sát thương nhận` : "",
    g.thanB ? `Thân Pháp +${g.thanB}` : "", g.speed ? `Tốc độ di chuyển +${pc(g.speed)}%` : "", g.skills ? `Kỹ năng phi chu: ${g.skills.map(k => k.name).join(", ")}` : "", g.thucB ? `Thần Thức +${g.thucB}` : "", g.wt ? `thông thạo ${WT(g.wt).name}` : "", g.hon ? `thu hồn tối đa ${g.honCap}` : ""].filter(Boolean).join(" · ");
}
function addMas(wt, n) { // cộng điểm thông thạo, trả về dòng thông báo nếu lên cấp
  const e = S.mas && S.mas[wt]; if (!e || e.lv >= 4) return null; e.xp += n; let up = false;
  while (e.lv < 4 && e.xp >= MAS_XP[e.lv]) { e.xp -= MAS_XP[e.lv]; e.lv++; up = true; }
  return up ? `${WT(wt).name} đạt ${MASLV[e.lv].name}.` : null;
}
// Bổ sung trường mới cho save cũ / nhân vật mới (render gọi mỗi lần)
function ensureArts() {
  if (!S.mas) S.mas = {};
  WTYPES.forEach(w => { if (!S.mas[w.id]) S.mas[w.id] = { lv: w.id === "quyen" ? 1 : 0, xp: 0 }; });
  if (!S.yi) S.yi = {};
  if (!S.equip) S.equip = {}; SLOTS.forEach(s => { if (S.equip[s.id] === undefined) S.equip[s.id] = null; });
  if (S.thanHon == null) S.thanHon = rnd(10, 20);
  if (typeof ensureOrgans === "function") ensureOrgans();
  if (!S.gear) S.gear = [];
  if (S.realm === 9 && S.layer > R().layers) S.layer = R().layers; // save cũ: Độ Kiếp tối đa tầng 10 (Đại Viên Mãn)
  { const ids = slotsNow().map(s => s.id); ids.forEach(id => { if (S.equip[id] === undefined) S.equip[id] = null; }); Object.keys(S.equip).forEach(k => { if (!ids.includes(k)) { if (S.equip[k]) S.gear.push(S.equip[k]); delete S.equip[k]; } }); }
  if (S.hon == null) S.hon = 0;
  if (PH().noWeapon && S.equip.weapon) { S.gear.push(S.equip.weapon); S.equip.weapon = null; } // Kiếm Thai không dùng pháp khí
}
