// Luật công pháp: học, trang bị, lĩnh ngộ, Tẩu Hỏa Nhập Ma, Tán Công Trùng Tu, chiêu thức trong chiến đấu
const demonicTaint = n => { S.ma += n; S.chinh = Math.max(0, S.chinh - n); };
function dropLayer() { // tụt một tầng tu vi
  if (S.layer > 1) S.layer--; else if (S.realm > 1) { S.realm--; S.layer = R().layers; } else S.qi = 0;
  S.hp = Math.min(S.hp, maxHp());
}
function addXp(id, n) { // cộng điểm lĩnh ngộ, trả về dòng thông báo nếu lên cấp
  const e = S.skills[id]; if (!e) return null; e.xp += n; let up = false;
  while (e.lv < 4 && e.xp >= XP_NEED[e.lv - 1]) { e.lv++; up = true; }
  return up ? `${SK(id).name} đạt ${MAST[e.lv - 1].name}.` : null;
}
function learnSkill(id) {
  const k = SK(id), L = learnInfo(k); if (S.dead || S.skills[id] || !L.can) return;
  S.stone -= L.stone; S.gong -= L.gong; S.scrolls = S.scrolls.filter(x => x !== id); S.skills[id] = { lv: 1, xp: 0 };
  if (k.artSk) { grantArt(id); log(`${k.name} là công pháp tấn công: kèm ${k.artSk.length} chiêu thức, tháo lắp ở Công pháp → ô chiến đấu (cần đang tu luyện công pháp này).`, "gold"); }
  if (k.src === "demonic") demonicTaint(k.ma || 10);
  log(`Học được ${k.name}${k.src === "demonic" ? " (Ma Khí tăng, Chính Khí giảm)" : ""}.`, "gold"); save(); render();
}
function toggleLoad(id) { // lắp / tháo chiêu vào ô chiến đấu (3 tấn công — 4 nếu có đặc quyền — và 2 phòng ngự)
  loadInit(); const k = SK(id); if (!k || S.dead || !S.skills[id]) return;
  const t = k.sub === "def" ? "def" : "atk", a = S.loadout[t], i = a.indexOf(id), tn = t === "atk" ? "tấn công" : "phòng ngự";
  if (i >= 0) a[i] = null;
  else if (!artOk(k)) return log(`${k.name} thuộc ${SK(k.art).name}: phải đang tu luyện công pháp đó mới lắp được.`, "bad");
  else { const e = a.indexOf(null); if (e < 0) return log(`Ô ${tn} đã đầy (${a.length} ô) — tháo một chiêu trước.`, "bad"); a[e] = id; }
  save(); render();
}
function unloadSlot(t, i) { loadInit(); S.loadout[t][i] = null; save(); render(); }
function toggleAux(id) {
  const k0 = SK(id); if (k0 && (k0.sub === "atk" || k0.sub === "def")) return toggleLoad(id);
  const i = S.aux.indexOf(id);
  if (i >= 0) S.aux.splice(i, 1);
  else if (S.aux.length >= auxSlots()) return log(`Chỉ trang bị tối đa ${auxSlots()} chiêu thức.`, "bad");
  else S.aux.push(id);
  save(); render();
}
function toggleBoatSk(id) { // chọn / bỏ kỹ năng của phi chu đang đứng
  const b = worn("phichu"); if (!b || S.dead) return;
  const cur = boatSel(), i = cur.indexOf(id);
  if (i >= 0) cur.splice(i, 1); else if (cur.length >= boatSlots()) return log(`Chỉ mang tối đa ${boatSlots()} kỹ năng phi chu vào trận.`, "bad"); else cur.push(id);
  S.boatSk = S.boatSk || {}; S.boatSk[b.id] = cur; save(); render();
}
const needsTan = id => id !== S.main && S.main !== "dan-khi"; // đổi từ tâm pháp nhập môn thì miễn phạt
function setMain(id) {
  if (S.dead || id === S.main || !S.skills[id]) return;
  const k = SK(id), old = SK(S.main);
  if (needsTan(id)) { // Tán Công Trùng Tu: giữ Căn Cốt & Ngộ Tính, mất tâm pháp cũ và một tầng
    delete S.skills[S.main]; dropArt(S.main); dropLayer();
    log(`Tán Công Trùng Tu: phế ${old.name}, tu vi tụt một tầng (giữ nguyên Căn Cốt, Ngộ Tính). Chuyển sang ${k.name}.`, "bad");
  } else log(`Bắt đầu tu luyện ${k.name}.`, "gold");
  S.main = id;
  if (unfit(k)) log(`${k.name} vượt khả năng hiện tại — ép luyện có thể Tẩu Hỏa Nhập Ma!`, "bad");
  if (mismatch()) log(`Tâm pháp hệ ${elemName(k.elem)} lệch với linh căn hệ ${elemName(S.elem)}: tu luyện chậm một nửa.`, "bad");
  save(); render();
}
function masterSkill(id) {
  const e = S.skills[id]; if (S.dead || !e || e.lv >= 4 || S.qi < masterCost(id)) return;
  S.qi -= masterCost(id); e.xp = Math.max(e.xp, XP_NEED[e.lv - 1]);
  log(addXp(id, 0) || "", "good"); save(); render();
}
function tauHoa(k) { // Tẩu Hỏa Nhập Ma
  const lose = Math.floor(maxHp() * 0.3); S.hp = Math.max(1, S.hp - lose); dropLayer();
  log(`Tẩu Hỏa Nhập Ma! Ép luyện ${k.name} vượt khả năng: mất ${lose} khí huyết (30%), tu vi tụt một tầng.`, "bad");
}
function practiceMain(chance, years) { // gọi sau mỗi lần tu luyện / bế quan
  if (S.dead) return;
  const k = mainSk(), up = addXp(k.id, years * 2); if (up) log(up, "good");
  if (k.src === "demonic") demonicTaint(years);
  if (unfit(k) && Math.random() < chance) tauHoa(k);
}
function findScroll(pool) { // kỳ ngộ: nhặt tàn quyển bí kíp hiếm (học miễn phí nếu đủ Ngộ Tính)
  pool = pool || SKILLS.filter(k => k.src === "rare" && !S.skills[k.id] && !S.scrolls.includes(k.id) && (k.kind === "aux" || fitElem(k))); const k = pool[rnd(0, pool.length - 1)];
  S.scrolls.push(k.id); log(`Kỳ ngộ! Nhặt được tàn quyển ${k.name} (cần Ngộ Tính ${k.ngo}, hiện ${ngo()}). Mở tab Tàng Kinh Các để lĩnh hội.`, "gold");
}

// ---- Chiến đấu ----
const battleInit = () => ({ mp: maxMp(), cd: {}, shield: 0, shieldV: 0, rage: 1, used: {}, counter: false, yi: null, skills: loadoutSkills().concat(equippedAux(), boatSkills()) });
const mark = (B, s) => { B.used[s.id] = (B.used[s.id] || 0) + 1; };
// Đòn đánh / chiêu thức trong trận: xem useCard() trong js_systems_combat.js (mỗi hiệp dùng nhiều thẻ chiêu, mỗi thẻ 1 lần)
function battleEnd(B) { // cộng lĩnh ngộ, Ma Khí, báo cáo chiêu thức đã dùng
  const names = [];
  for (const id in B.used) {
    const k = SK(id), up = addXp(id, B.used[id]); names.push(`${k.name} ×${B.used[id]}`);
    if (k.src === "demonic") demonicTaint(B.used[id]);
    if (up) log(up, "good");
    if (k.wt) { const u = addMas(k.wt, B.used[id]); if (u) log(u, "good"); }
  }
  const w = worn("weapon"); if (w) { const u = addMas(w.wt, 1); if (u) log(u, "good"); }
  if (names.length) log(`Thi triển: ${names.join(", ")}.${B.counter ? " Ngũ hành tương khắc +25%!" : ""}${B.yi ? ` ${B.yi} bộc phát!` : ""}`, "gold");
  else if (B.counter) log("Ngũ hành tương khắc +25% sát thương!", "gold");
}
