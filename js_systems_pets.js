// Luật Ngự linh / Ngự thú: thuần phục, ấp trứng, dưỡng, tấn giai, huyết mạch, chiêu thú, Ngự Thú Quyết, và thú tham chiến (móc vào js_systems_combat.js)
function ensurePets() {
  if (!S.pets) S.pets = { list: [], eggs: [], active: null, art: 0, nid: 1 };
  const P = S.pets; if (!P.list) P.list = []; if (!P.eggs) P.eggs = []; if (P.art == null) P.art = 0; if (!P.nid) P.nid = 1;
  if (P.active && !petOf(P.active)) P.active = null;
}
const petBlood = (best = 3) => { const pool = PET_BLOOD.slice(0, best + 1).map((x, i) => ({ ...x, i, w: x.w * (1 + 0.15 * petArt() * i) })); return wpick(pool).i; };
function petCreate(spec) { // spec: { sp, kind, g, b? } → pet mới (vào danh sách; tự mang theo nếu còn ngự lực)
  ensurePets();
  const lin = PET_LINH.find(x => x.id === spec.sp), mon = spec.sp.startsWith("m") ? MONSTERS[+spec.sp.slice(1)] : null;
  const b = spec.b != null ? spec.b : petBlood(spec.kind === "linh" ? 4 : 2);
  const p = { id: S.pets.nid++, sp: spec.sp, name: (lin || mon).name, sub: lin ? lin.sub : "Yêu thú thuần phục", kind: spec.kind, elem: (lin ? lin.elem : mon.elem) ?? -1, glyph: lin ? lin.glyph : (mon.name || "獸")[0], g: Math.min(9, spec.g), lv: 1, xp: 0, b, bm: Math.min(5, spec.kind === "linh" ? 5 : Math.max(b, 3)), sk: ["cao-xe"], carry: false };
  if (lin) p.sk.push(lin.sk);
  p.carry = petUsed() + petCost(p) <= petCap();
  S.pets.list.push(p); if (!S.pets.active && p.carry) S.pets.active = p.id;
  return p;
}
function petOffer(lead) { // gọi khi thắng trận: cho phép thuần phục kẻ vừa hạ
  ensurePets(); S.petOffer = null;
  if (!lead || lead.npc || lead.hodao || lead.duel || lead.minRealm == null) return;
  const idx = MONSTERS.findIndex(m => m.name === (lead.base || lead.name)); if (idx < 0) return;
  S.petOffer = { sp: "m" + idx, name: MONSTERS[idx].name, g: Math.min(9, lead.minRealm) };
  if (Math.random() < 0.06 + 0.02 * petArt()) { const l = PET_LINH.filter(x => x.g0 <= Math.max(2, S.realm)); if (l.length) { const x = l[rnd(0, l.length - 1)]; S.pets.eggs.push({ sp: x.id, g: Math.min(9, Math.max(x.g0, lead.minRealm)), left: rnd(2, 4), on: false }); log(`Nhặt được Linh thú đản (${x.name})! Mở Ngự linh → Ấp · Luyện để ấp.`, "gold"); } }
}
function petTame() {
  ensurePets(); const o = S.petOffer; if (!o || S.dead || S.battle) return;
  const cost = petTameCost(o.g); if (S.stone < cost) return log(`Cần ${cost} linh thạch để thuần phục ${o.name}.`, "bad");
  S.stone -= cost;
  if (Math.random() < petTameRate(o.g)) { const p = petCreate({ sp: o.sp, kind: "thu", g: o.g }); log(`Thuần phục thành công ${p.name} (${petGiaiTxt(p)}, ${PET_BLOOD[p.b].n})${p.carry ? "" : " — ngự lực không đủ, gửi vào Tất cả"}.`, "gold"); }
  else log(`Thuần phục ${o.name} thất bại, mất ${cost} linh thạch.`, "bad");
  S.petOffer = null; save(); render();
}
function petSetCarry(id, on) {
  const p = petOf(id); if (!p) return;
  if (on && !p.carry && petUsed() + petCost(p) > petCap()) return log(`Ngự lực không đủ (${petUsed()}/${petCap()}), cần ${petCost(p)}.`, "bad");
  p.carry = on; if (!on && S.pets.active === id) S.pets.active = null;
  if (on && !S.pets.active) S.pets.active = id; save(); render();
}
const petSetActive = id => { const p = petOf(id); if (!p || !p.carry) return; S.pets.active = S.pets.active === id ? null : id; save(); render(); };
function petRelease(id) { const p = petOf(id); if (!p) return; S.pets.list = S.pets.list.filter(x => x.id !== id); if (S.pets.active === id) S.pets.active = null; log(`Thả ${p.name} về núi rừng.`, ""); save(); render(); }
function petAddXp(p, n) { // lên kỳ tự động; đại viên mãn thì dừng ở mức đầy, chờ Tấn giai
  p.xp += Math.floor(n); let up = false;
  while (p.xp >= petXpNeed(p) && p.lv < 3) { p.xp -= petXpNeed(p); p.lv++; up = true; }
  if (p.lv >= 3 && p.xp > petXpNeed(p)) p.xp = petXpNeed(p);
  if (up) log(`${p.name} đột phá lên ${petGiaiTxt(p)}.`, "good");
}
function petFeed(id) { const p = petOf(id); if (!p || S.dead) return; const c = petFeedCost(p); if (S.stone < c) return log(`Cần ${c} linh thạch để bồi dưỡng.`, "bad"); if (p.lv >= 3 && p.xp >= petXpNeed(p)) return log(`${p.name} đã đầy tu vi, hãy Tấn giai.`, "bad"); S.stone -= c; petAddXp(p, petXpNeed(p) * 0.2 + 10); save(); render(); }
function petFuse(id, donor) { // Luyện hóa: hiến một thú khác để lấy tu vi
  const p = petOf(id), d = petOf(donor); if (!p || !d || p === d) return; if (p.lv >= 3 && p.xp >= petXpNeed(p)) return log(`${p.name} đã đầy tu vi.`, "bad");
  petAddXp(p, 25 * (d.g + 1) ** 1.6 * (1 + d.b * 0.5) * (d.lv)); S.pets.list = S.pets.list.filter(x => x.id !== donor); if (S.pets.active === donor) S.pets.active = null;
  log(`Luyện hóa ${d.name} để bồi dưỡng ${p.name}.`, "gold"); save(); render();
}
function petAdvance(id) {
  const p = petOf(id); if (!p || p.g >= 9 || p.lv < 3 || p.xp < petXpNeed(p)) return; const c = petAdvCost(p); if (S.stone < c) return log(`Cần ${c} linh thạch để tấn giai.`, "bad");
  S.stone -= c;
  if (Math.random() < petAdvRate(p)) { p.g++; p.lv = 1; p.xp = 0; log(`${p.name} tấn giai thành công: ${petGiaiTxt(p)}!`, "gold"); if (p.carry && petUsed() > petCap()) { p.carry = false; if (S.pets.active === id) S.pets.active = null; log(`Ngự lực không đủ, ${p.name} được thu về kho.`, "bad"); } }
  else { p.xp = Math.floor(petXpNeed(p) * 0.5); log(`${p.name} tấn giai thất bại, tu vi hao hụt.`, "bad"); }
  save(); render();
}
function petBloodUp(id) {
  const p = petOf(id); if (!p || p.b >= p.bm) return; const c = petBloodCost(p); if (S.stone < c) return log(`Cần ${c} linh thạch để nâng huyết mạch.`, "bad");
  S.stone -= c; if (Math.random() < petBloodRate(p)) { p.b++; log(`${p.name} thức tỉnh ${PET_BLOOD[p.b].n}!`, "gold"); } else log(`Nâng huyết mạch của ${p.name} thất bại.`, "bad"); save(); render();
}
function petLearn(id, skid) { // học chiêu từ sách (công pháp ngự thú)
  const p = petOf(id), s = petSkill(skid); if (!p || !s || p.sk.includes(skid)) return;
  if (p.g < s.g) return log(`${p.name} chưa đủ giai (cần ${PET_GIAI[s.g]}).`, "bad"); if (s.only && s.only !== p.sp) return;
  if (p.sk.length >= petSlots(p)) return log(`${p.name} hết chỗ học chiêu (${petSlots(p)}). Hãy quên bớt một chiêu.`, "bad"); if (S.stone < s.price) return log(`Cần ${s.price} linh thạch mua sách ${s.name}.`, "bad");
  S.stone -= s.price; p.sk.push(skid); log(`${p.name} lĩnh ngộ ${s.name}.`, "good"); save(); render();
}
const petForget = (id, skid) => { const p = petOf(id); if (!p || skid === "cao-xe") return; p.sk = p.sk.filter(x => x !== skid); save(); render(); };
function petArtUp() { // luyện Ngự Thú Quyết
  ensurePets(); const n = petArt() + 1, a = PET_ART[n]; if (!a) return; if (S.realm < a.realm) return log(`Cần đạt ${REALMS[a.realm].name} để luyện ${a.n}.`, "bad"); if (S.stone < a.cost) return log(`Cần ${a.cost} linh thạch.`, "bad");
  S.stone -= a.cost; S.pets.art = n; log(`Ngươi luyện thành ${a.n}: ngự lực +${PET_ART_ARM}, thuần phục +${PET_ART_TAME * 100}%, công thú +${PET_ART_DMG * 100}%.`, "gold"); save(); render();
}
function petIncubate(i) { const e = S.pets.eggs[i]; if (!e || e.on) return; const c = 200 * (e.g + 1); if (S.stone < c) return log(`Cần ${c} linh thạch để ấp trứng.`, "bad"); S.stone -= c; e.on = true; save(); render(); }
function petTick(years) { // gọi từ tick(): trứng đang ấp nở dần; thú mang theo tự tu luyện theo năm
  if (!S.pets) return; const P = S.pets;
  P.eggs.forEach(e => { if (e.on) e.left -= years; });
  const hatch = P.eggs.filter(e => e.on && e.left <= 0); P.eggs = P.eggs.filter(e => !(e.on && e.left <= 0));
  hatch.forEach(e => { const p = petCreate({ sp: e.sp, kind: "linh", g: e.g }); log(`Linh thú đản nở ra ${p.name} (${petGiaiTxt(p)}, ${PET_BLOOD[p.b].n})!`, "gold"); });
  P.list.filter(p => p.carry).forEach(p => petAddXp(p, years * 6 * (p.g + 1) ** 1.3));
}
// ---- Thú tham chiến: mỗi hiệp, sau khi ta "Kết lượt", thú ra đòn trước khi địch phản kích; địch có 25% đánh trúng thú thay vì ta ----
function petBattleInit() {
  const p = petActiveObj(); if (!p || !p.carry) return null; const mp = petMp(p);
  return { id: p.id, hp: petHp(p), hp0: petHp(p), mp, mp0: mp, cd: {}, down: false };
}
function petAct(b) {
  const pb = b.pet; if (!pb) return; const p = petOf(pb.id); if (!p) return;
  pb.mp = Math.min(pb.mp0, pb.mp + pb.mp0 / 3); for (const k in pb.cd) if (pb.cd[k] > 0) pb.cd[k]--;
  if (pb.hp <= 0) { if (!pb.down) { pb.down = true; bLine(b, `${p.name} trọng thương, không thể tham chiến.`); } return; }
  const first = selFoe(b); if (!first) return;
  const cand = p.sk.map(petSkill).filter(Boolean).filter(s => !(pb.cd[s.id] > 0) && pb.mp >= pb.mp0 * s.mp);
  const rate = s => { const e = s.elem == null ? p.elem : s.elem; return (e >= 0 ? petMagic(p) : petAtk(p)) * s.mult * (s.tgt === "all" ? 1.6 : s.tgt === "two" ? 1.3 : 1); };
  const s = cand.sort((x, y) => rate(y) - rate(x))[0] || petSkill("cao-xe");
  pb.mp -= pb.mp0 * s.mp; pb.cd[s.id] = s.cd + 1;
  const ts = cardTargets(b, s.tgt), mul = cardMul(b, s.tgt, ts.length), el = s.elem == null ? p.elem : s.elem, parts = [];
  ts.forEach(f => {
    let d = (el >= 0 ? petMagic(p) : petAtk(p)) * s.mult * mul * (0.8 + Math.random() * 0.4), tag = "pet";
    if (counters(el, f.m.elem)) { d *= COUNTER; tag = "khắc"; }
    d = hitFoe(b, f, d, tag); parts.push(`${foeLabel(b, f)} −${bFmt(d)}`);
  });
  bLine(b, `${p.name} thi triển ${s.name}: ${parts.join(", ")}.`); reportDeaths(b); selFoe(b);
}
function petHurt(b, f, nm) { // địch đánh trúng thú
  const pb = b.pet, p = petOf(pb.id); let d = f.atk * (0.8 + Math.random() * 0.4) * 0.6; pb.hp = Math.max(0, pb.hp - d);
  bLine(b, `${nm} đánh ${p.name}, thú mất ${bFmt(d)} khí huyết${pb.hp <= 0 ? " và gục xuống!" : ""}.`);
}
function petBattleEnd(b, win) { // thắng: thú nhận tu vi
  if (!b.pet) return; const p = petOf(b.pet.id); if (!p || win !== true) return;
  petAddXp(p, b.foes.reduce((a, f) => a + 6 * ((f.m.minRealm || 0) + 1) ** 1.5, 0));
}
