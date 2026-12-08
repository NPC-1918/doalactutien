// Nhiệm vụ tông môn ngẫu nhiên, KHÔNG LẶP LẠI (mỗi cặp mẫu × địa điểm chỉ ra một lần mỗi kiếp: S.msDone) và gắn với tọa độ trên bản đồ.
// S.msBoard: nhiệm vụ đang treo bảng · S.ms: nhiệm vụ đã nhận (place = nơi phải đến, exp = hạn chót tính theo S.clock)
const MS_MAX = 3;
const msKey = (t, pid) => `${t}:${pid}`;
function genMission() {
  const taken = new Set([...S.msBoard, ...S.ms].map(m => m.key)), here0 = sectPlace() || here();
  const opts = [];
  MISSION_TPLS.filter(t => (t.minRealm || 0) <= S.realm).forEach(t => world().places.forEach(p => {
    if (t.where.includes(p.kind) && p.id !== S.sectId && !S.msDone[msKey(t.id, p.id)] && !taken.has(msKey(t.id, p.id)) && !tooWeak(p)) opts.push([t, p]);
  }));
  if (!opts.length) return null;
  const [t, p] = opts[rnd(0, opts.length - 1)], r = S.realm + 1, near = Math.min(1.6, 0.6 + world().dist(here0, p) / 900);
  const npc = t.type === "deliver" ? npcsAt(p.id)[0] : null;
  return { id: (S.msN = (S.msN || 0) + 1), tpl: t.id, key: msKey(t.id, p.id), place: p.id, npc: npc ? npc.id : null, title: `${t.name} — ${p.name}`,
    desc: t.text(p.name, npc ? npc.name : ""), gong: Math.round(15 * r * r * t.g * near * (1 + S.sectRank * 0.1)), stone: stg(Math.round(40 * r * r * t.s * near)), exp: 0 };
}
function refreshBoard() { // luôn có sẵn tối đa 4 nhiệm vụ để chọn
  if (!inSect()) return;
  while (S.msBoard.length < 4) { const m = genMission(); if (!m) break; S.msBoard.push(m); }
}
function acceptMission(id) {
  const m = S.msBoard.find(x => x.id === id); if (!m || S.ms.length >= MS_MAX || S.dead) return;
  S.msBoard = S.msBoard.filter(x => x.id !== id);
  m.exp = S.clock + travelYears(here(), placeOf(m.place)) * 1.8 + 2;
  S.ms.push(m); log(`Nhận nhiệm vụ: ${m.title}. Tọa độ (${placeOf(m.place).x}, ${placeOf(m.place).y}), hạn ${fmtYears(m.exp - S.clock)}.`, "gold");
  refreshBoard(); save(); render();
}
function dropMission(id) {
  const m = S.ms.find(x => x.id === id); if (!m) return;
  S.ms = S.ms.filter(x => x.id !== id); S.msDone[m.key] = 1; S.gong = Math.max(0, S.gong - 5); log(`Bỏ nhiệm vụ ${m.title}, cống hiến -5.`, "bad"); save(); render();
}
function missionTick() { // nhiệm vụ quá hạn bị hủy
  if (!S.ms || !S.ms.length) return;
  const late = S.ms.filter(m => m.exp < S.clock); if (!late.length) return;
  late.forEach(m => { S.msDone[m.key] = 1; S.gong = Math.max(0, S.gong - 5); log(`Nhiệm vụ "${m.title}" quá hạn, cống hiến -5.`, "bad"); });
  S.ms = S.ms.filter(m => m.exp >= S.clock);
}
const msHere = () => (S.ms || []).filter(m => m.place === S.pos);
const msAt = pid => (S.ms || []).find(m => m.place === pid);
function doMission(id) {
  const m = S.ms.find(x => x.id === id); if (!m || S.dead || busy() || m.place !== S.pos) return;
  const t = MISSION_TPLS.find(x => x.id === m.tpl), mo = pick(), foe = () => fight({ ...mo, name: t.type === "fight" ? `Mục Tiêu: ${mo.name}` : mo.name, atk: mo.atk * (t.mul || 1), hp: mo.hp * (t.mul || 1), loot: mo.loot * 1.5 }, { where: here().name, hook: { type: "ms", id } });
  advanceTime(0.1);
  if (t.type === "fight") foe();
  else if (t.type === "gather") { if (Math.random() < 0.4) foe(); else { dropHerb(); dropHerb(); missionComplete(id); } }
  else if (t.type === "investigate") { if (Math.random() < 0.5) foe(); else missionComplete(id); }
  else { const n = m.npc != null ? npcById(m.npc) : null; if (n) { if (!relGet(n.id)) S.rel[n.id] = { fav: 0, met: S.clock }; S.rel[n.id].fav = relClamp(S.rel[n.id].fav + 8); } missionComplete(id); }
  save(); render();
}
function missionComplete(id) {
  const m = S.ms.find(x => x.id === id); if (!m) return;
  S.ms = S.ms.filter(x => x.id !== id); S.msDone[m.key] = 1; addGong(m.gong); S.stone += m.stone;
  const q = Math.floor(need() * 0.03); gain(q);
  log(`Hoàn thành nhiệm vụ "${m.title}": +${m.gong} cống hiến, +${m.stone} linh thạch, +${q} linh khí.`, "gold"); refreshBoard();
}
