// Model NPC trong thế giới (sinh theo seed => mỗi kiếp một bộ tên khác) + quan hệ. Chỉ tra cứu/tính toán, không ghi log.
// NPC thế giới: world().npcs[id] = { id, name, female, role, group, place }. Quan hệ lưu trong save: S.rel[id] = { fav, met } (id số = NPC thế giới; "x1","x2"... = kẻ địch / người gặp dọc đường, có name, role riêng)
function buildNpcs(places, seed) {
  const R = seededRng(seed + 99), one = a => a[Math.floor(R() * a.length)], used = new Set(), out = [];
  const gen = () => `${one(NAME_PARTS.ho)} ${one(NAME_PARTS.dem)} ${one(NAME_PARTS.ten)}`;
  const name = (group, female) => {
    for (let t = 0; t < 40; t++) {
      const g = group === "chinh" ? (female ? "chinhNu" : "chinhNam") : group;
      const n = R() < 0.5 ? one(NPC_NAMES[g] || NPC_NAMES.pham) : (group === "daoHieu" ? `${one(NAME_PARTS.ho)} ${one(NAME_PARTS.ten)} ${one(NAME_PARTS.hau)}` : gen());
      if (!used.has(n)) { used.add(n); return n; }
    }
    return gen() + " " + out.length;
  };
  const add = (p, role, group) => { const female = group === "chinh" ? R() < 0.5 : R() < 0.3; out.push({ id: out.length, name: name(group, female), female, role, group, place: p.id }); };
  places.forEach(p => {
    if (p.kind === "chinh" || p.kind === "trungLap") { add(p, "Chưởng môn", "daoHieu"); add(p, "Trưởng lão", "daoHieu"); add(p, "Trưởng lão", "chinh"); add(p, "Chân truyền đệ tử", "chinh"); add(p, "Nội môn đệ tử", "chinh"); }
    else if (p.kind === "ma") { add(p, "Giáo chủ", "ma"); add(p, "Hộ pháp", "ma"); add(p, "Ma tu", "ma"); add(p, "Đệ tử", "ma"); }
    else if (p.kind === "thanh") { add(p, "Thành chủ", "chinh"); add(p, "Chưởng quầy", "thuong"); add(p, "Luyện đan sư", "luyen"); }
    else if (p.kind === "phuong") { add(p, "Chủ phường thị", "thuong"); add(p, "Chưởng quầy", "thuong"); add(p, "Luyện đan sư", "luyen"); }
    else if (p.kind === "lang") { add(p, p.town ? "Trấn trưởng" : "Thôn trưởng", "pham"); if (p.town) add(p, "Chưởng quầy", "thuong"); add(p, "Thợ săn", "pham"); }
    else if (p.kind === "yeu") add(p, "Yêu Vương", "ma");
    else if (p.kind === "sonMach" && R() < 0.35) add(p, "Ẩn sĩ", "daoHieu");
  });
  return out;
}
const npcById = id => (typeof id === "string" ? null : world().npcs[id]);
const npcsAt = pid => world().npcs.filter(n => n.place === pid);
const relGet = id => (S.rel || {})[id] || null;
const relName = (id, r) => (r && r.name) || (npcById(+id) || {}).name || "Vô danh";
const relRole = (id, r) => (r && r.role) || (npcById(+id) || {}).role || "";
const relPlace = (id, r) => { const n = npcById(+id); return r && r.place != null ? r.place : n ? n.place : null; };
// Hảo cảm: -100 … +100, cứ 20 điểm lên / xuống một bậc (âm = thù hận). 5 ô hiển thị: ô đỏ = hảo cảm, ô đen = thù hận.
const REL_MAX = 100, relClamp = f => Math.max(-REL_MAX, Math.min(REL_MAX, f));
const REL_TIERS = [[-100, "Bất cộng đới thiên"], [-80, "Thâm thù đại hận"], [-60, "Cừu địch"], [-40, "Chán ghét"], [-20, "Ác cảm"], [0, "Xa lạ"], [20, "Quen biết"], [40, "Thân thiết"], [60, "Tri kỷ"], [80, "Sinh tử chi giao"], [100, "Chí giao"]];
const relTier = f => REL_TIERS.filter(t => f >= t[0]).pop()[1];
const giftCost = () => 20 * (S.realm + 1) * (S.realm + 1);
// các mốc cảm tình: NPC tặng quà một lần
const REL_REWARDS = [40, 60, 80];

// Hồ sơ NPC (cố định theo seed thế giới + id): tuổi, tu vi, linh căn, thể chất, avatar, câu nói
const npcH = (id, k) => hash2(typeof id === "string" ? id.length * 31 + (+id.slice(1) || 0) : +id, k, world().seed);
function npcProfile(id) {
  const n = npcById(+id), r = relGet(id), real = n ? npcRealm(n) : 1, life = REALMS[real].life;
  return { realm: real, age: Math.floor(life * (0.12 + 0.5 * npcH(id, 11))), life, xp: Math.floor(npcH(id, 12) * 100), root: ROOTS[Math.floor(npcH(id, 13) * ROOTS.length)], phys: PHYSIQUES[Math.floor(npcH(id, 14) * PHYSIQUES.length)],
    elem: Math.floor(npcH(id, 15) * 5), female: n ? n.female : false, group: n ? n.group : "pham" };
}
const npcQuote = id => { const g = npcProfile(id).group, q = NPC_QUOTES[g] || NPC_QUOTES.pham; return q[Math.floor(hash2(typeof id === "string" ? 7 : +id, dateInfo().year, world().seed) * q.length)]; };
// Tộc của NPC (cố định theo id + hạt giống thế giới): nhóm ma tu hay là Ma tộc; còn lại theo tỉ trọng RACES
function npcRace(id) {
  const g = (npcById(+id) || {}).group, h = npcH(id, 18);
  if (g === "ma" && h < 0.5) return RACE_BY("ma");
  let t = npcH(id, 19) * RACES.reduce((s, r) => s + r.w, 0);
  for (const r of RACES) { if ((t -= r.w) < 0) return r; }
  return RACES[0];
}
function npcAvatar(id, cls) {
  const p = npcProfile(id), r = npcRace(id), A = p.female ? r.art : (r.id === "nhan" ? NPC_ART.male : null);
  const row = A && (A.byRealm !== false) ? raceRow(r, p.realm) : Math.floor(npcH(id, 16) * (A ? A.rows : 1));
  return raceAvatar(r, p.female, Math.floor(npcH(id, 17) * (A ? A.cols : 1)), row, cls || "npc-av");
}

function sectAvatar(p, cls) { // huy hiệu tông môn / thế lực: ảnh riêng nếu có, không thì huy hiệu tự vẽ
  if (!p) return "";
  const sl = slug(p.name), words = sl.split("-"), hh = Math.abs(Math.floor(hash2(p.id * 3 + 1, 909, (typeof world === "function" ? world().seed : 1)) * 1e6)),
    g = (words.map(w => SECT_GLYPH[w]).find(Boolean)) || SECT_GLYPH_POOL[hh % SECT_GLYPH_POOL.length], shape = SECT_SHAPES[hh % SECT_SHAPES.length], k = PLACE_KINDS[p.kind] || { color: "#777" };
  const tone = p.kind === "ma" ? "ma" : p.kind === "chinh" ? "chinh" : "tl";
  return `<span class="${cls || "sect-av"} ${tone} ${shape}" style="--c:${k.color}"><b>${g}</b><img src="img_sect_${sl}.png" alt="" onerror="this.remove()"></span>`;
}
