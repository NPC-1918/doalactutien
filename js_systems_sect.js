// Luật tông môn: gia nhập, rời, chức vụ, bổng lộc, kho cống hiến, tu luyện linh mạch. Trạng thái: S.sectId (id địa điểm), S.sectName, S.sectRank, S.gong (cống hiến hiện có), S.gongEarned (tổng đã kiếm)
const inSect = () => S.sectId != null && !!placeOf(S.sectId);
const sectPlace = () => (inSect() ? placeOf(S.sectId) : null);
const sectRank = () => SECT_RANKS[S.sectRank || 0];
function addGong(n) { n = Math.floor(n); if (n <= 0) return; S.gong += n; S.gongEarned = (S.gongEarned || 0) + n; }

function joinReq(p) { // điều kiện gia nhập một tông môn
  if (inSect()) return { ok: false, text: `Đang là đệ tử ${S.sectName}` };
  if (p.kind === "ma" && !(maDao() || S.ma >= 10 || RACE().id === "ma")) return { ok: false, text: "Ma đạo chỉ nhận người mang Ma Khí (≥ 10)" };
  if (p.kind === "chinh" && S.ma >= 30) return { ok: false, text: "Chính đạo không nhận kẻ nhiễm Ma Khí nặng" };
  return { ok: true, text: "" };
}
function joinSect(id, free) {
  const p = placeOf(id); if (!free && !joinReq(p).ok) return;
  if (!free) { // khảo hạch
    const ch = Math.min(0.95, 0.45 + S.can * 0.008 + S.van * 0.003 + (S.realm >= 2 ? 0.2 : 0));
    advanceTime(0.1);
    if (Math.random() > ch) { log(`Khảo hạch của ${p.name} không đạt, hãy thử lại sau.`, "bad"); save(); return render(); }
  }
  S.sectId = id; S.sectName = p.name; S.sectRank = 0; S.stipendAt = S.clock; S.ms = []; S.msBoard = [];
  const lead = npcsAt(id).find(n => /môn|Giáo/.test(n.role)); if (lead && !relGet(lead.id)) S.rel[lead.id] = { fav: 5, met: S.clock };
  if (!free) { log(`Ngươi được ${p.name} thu nhận làm Ký danh đệ tử!`, "gold"); save(); render(); }
}
function leaveSect() {
  if (!inSect()) return;
  log(`Ngươi rời ${S.sectName}, mất toàn bộ cống hiến.`, "bad");
  S.sectId = null; S.sectName = null; S.sectRank = 0; S.gong = 0; S.ms = []; S.msBoard = [];
  save(); render();
}
const nextRank = () => SECT_RANKS[(S.sectRank || 0) + 1] || null;
function canPromote() { const n = nextRank(); return !!n && (S.gongEarned || 0) >= n.need && S.realm >= n.realm; }
function promote() {
  if (!canPromote()) return; S.sectRank++; const r = sectRank(), st = stg(100 * r.stipend * (S.realm + 1));
  S.stone += st; log(`Thăng làm ${r.name} của ${S.sectName}! Thưởng ${st} linh thạch.`, "gold"); save(); render();
}
const stipendReady = () => inSect() && (S.clock - (S.stipendAt || 0)) >= 1;
function claimStipend() {
  if (!stipendReady()) return; const r = sectRank(), yrs = Math.min(5, Math.floor(S.clock - (S.stipendAt || 0))), st = r.stipend * (S.realm + 1) ** 2 * yrs; // bổng lộc giữ nguyên, không nhân STONE_MUL
  S.stipendAt = S.clock; S.stone += st; addGong(yrs * (S.sectRank + 1) * (S.realm + 1)); log(`Lĩnh bổng lộc ${yrs} năm (${r.name}): +${st} linh thạch.`, "good"); save(); render();
}
// Kho cống hiến: [id, tên, giá gốc (nhân (cảnh giới+1)²), mô tả, hàm trao, điều kiện]
const bestPill = (grp, fx) => PILLS.filter(p => (!grp || p.group === grp) && (!fx || p.fx === fx) && p.realm <= S.realm).sort((a, b) => b.realm - a.realm)[0];
const SECT_STORE = [
  { id: "stone", name: "Túi linh thạch", base: 12, desc: () => `+${stg(120 * (S.realm + 1) ** 2)} linh thạch`, give: () => { S.stone += stg(120 * (S.realm + 1) ** 2); } },
  { id: "qi", name: "Đan tu vi ×3", base: 10, desc: () => { const p = bestPill("Tu vi"); return p ? `${p.name} Thượng Phẩm ×3` : "—"; }, ok: () => !!bestPill("Tu vi"), give: () => { const p = bestPill("Tu vi"), k = bagKey(p.id, 2); S.bag[k] = (S.bag[k] || 0) + 3; } },
  { id: "hp", name: "Đan hồi phục ×3", base: 6, desc: () => { const p = bestPill("Hồi phục"); return p ? `${p.name} Thượng Phẩm ×3` : "—"; }, ok: () => !!bestPill("Hồi phục"), give: () => { const p = bestPill("Hồi phục"), k = bagKey(p.id, 2); S.bag[k] = (S.bag[k] || 0) + 3; } },
  { id: "brk", name: "Đan đột phá", base: 40, desc: () => { const p = PILLS.find(p => p.fx === "brk" && p.at === S.realm); return p ? `${p.name} Thượng Phẩm` : "Cảnh giới này chưa có"; }, ok: () => PILLS.some(p => p.fx === "brk" && p.at === S.realm), give: () => { const p = PILLS.find(p => p.fx === "brk" && p.at === S.realm), k = bagKey(p.id, 2); S.bag[k] = (S.bag[k] || 0) + 1; } },
  { id: "herb", name: "Gói thảo dược", base: 8, desc: () => "4 thảo dược theo cảnh giới", give: () => { for (let i = 0; i < 4; i++) dropHerb(); } },
  { id: "can", name: "Tẩy Tủy Đan", base: 60, desc: () => `Căn cốt +6 (đã dùng ${S.tuyUsed}/3)`, ok: () => S.tuyUsed < 3, give: () => { const k = bagKey("tayTuy", 2); S.bag[k] = (S.bag[k] || 0) + 1; } },
];
const storeCost = o => o.base * (S.realm + 1) ** 2;
function buyStore(id) {
  const o = SECT_STORE.find(x => x.id === id), c = storeCost(o); if (!o || S.dead || S.gong < c || (o.ok && !o.ok())) return;
  S.gong -= c; o.give(); log(`Đổi ${c} cống hiến lấy: ${o.name}.`, "gold"); save(); render();
}
const trainCost = () => 5 * (S.realm + 1) ** 2;
function sectTrain() {
  if (S.dead || busy() || S.gong < trainCost()) return;
  S.gong -= trainCost(); const g = Math.max(1, Math.floor(rnd(6, 12) * (S.realm + 1) * 2 * qiMul() * 3)); gain(g); tick(1);
  log(`Tu luyện tại linh mạch ${S.sectName}, thu được ${g} linh khí (gấp ba).`, "good"); practiceMain(0.35, 1); save(); render();
}
