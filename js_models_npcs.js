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
const REL_TIERS = [[-100, "Cừu địch"], [-30, "Ác cảm"], [-5, "Xa lạ"], [10, "Quen biết"], [30, "Thân thiết"], [60, "Tri kỷ"], [90, "Sinh tử chi giao"]];
const relTier = f => REL_TIERS.filter(t => f >= t[0]).pop()[1];
const giftCost = () => 20 * (S.realm + 1) * (S.realm + 1);
// các mốc cảm tình: NPC tặng quà một lần
const REL_REWARDS = [30, 60, 90];
