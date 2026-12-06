// Luật di chuyển trên bản đồ + sự kiện thế cục. Trạng thái trong save: S.pos (id địa điểm), S.clock (tổng số năm, có phần lẻ), S.clock0 (mốc lúc sinh),
// S.fy (phần lẻ của tuổi chưa tròn năm), S.wev (sự kiện thế cục đang diễn ra), S.wevN (bộ đếm id), S.seed (seed thế giới của kiếp này)
const here = () => placeOf(S.pos);
const inMarket = () => MARKET_KINDS.includes(here().kind);
const busy = () => !!(S.pending || S.battle); // đang chờ lựa chọn hoặc đang giao chiến: khóa mọi hành động khác
const fmtDays = d => { d = Math.max(1, Math.round(d)); if (d < 30) return `${d} ngày`; const m = Math.floor(d / 30), r = d % 30; return `${m} tháng${r ? ` ${r} ngày` : ""}`; }; // 1 tháng = 30 ngày
const fmtYears = y => (y >= 1 ? `${y.toFixed(1).replace(".", ",")} năm` : fmtDays(y * 360));
const needRealm = p => `${REALMS[kindMin(p)].name}`; // tên cảnh giới tối thiểu để vào nơi này
const tooWeak = p => S.realm < kindMin(p);
const hasEvHere = () => !!(S.wev && S.wev.some(e => e.place === S.pos)) || (typeof msHere === "function" && msHere().length > 0);
const newSeed = () => (Math.floor(Math.random() * 2147483000) + 1);

// Chọn nơi xuất phát (thôn trấn) và tông môn ký danh; dùng khi tạo nhân vật mới / Luân hồi / nâng cấp save cũ
function startPlace() {
  const lang = world().places.filter(p => p.kind === "lang"), p = lang[rnd(0, lang.length - 1)];
  S.pos = p.id; S.home = p.name; S.clock = S.age; S.clock0 = S.age; S.fy = 0; S.wev = []; S.wevN = 0;
  S.rel = {}; S.sectId = null; S.sectName = null; S.sectRank = 0; S.ms = []; S.msBoard = []; S.msDone = {}; S.seenEv = {};
  if (O().sect) { const sects = world().places.filter(x => x.kind === "chinh"); joinSect(sects[rnd(0, sects.length - 1)].id, true); }
  for (let i = 0; i < 5; i++) spawnWEv(true);
}
// Nâng cấp save cũ (V1 → V2): thêm trường mới, đặt lại vị trí vì bản đồ đã dày hơn
function upgradeV2() {
  S.v2 = true; if (S.seed == null) S.seed = WORLD_SEED; S.lh = S.lh || 0; S.kiep = S.kiep || 1;
  const wasSect = !!(O() && O().sect), pos = S.pos; startPlace();
  if (!wasSect) { S.sectId = null; S.sectName = null; }
}
function ensureWorld() { // render gọi mỗi lần
  if (!S.v2) upgradeV2();
  if (S.pos == null || !placeOf(S.pos)) startPlace();
  if (S.clock == null) S.clock = S.age;
  if (S.clock0 == null) S.clock0 = 16;
  if (S.fy == null) S.fy = 0;
  if (!S.wev) S.wev = [];
  if (!S.rel) S.rel = {}; if (!S.ms) S.ms = []; if (!S.msBoard) S.msBoard = []; if (!S.msDone) S.msDone = {}; if (!S.seenEv) S.seenEv = {};
  if (S.battle === undefined) S.battle = null;
  if (S.sectRank == null) S.sectRank = 0;
}

// Thời gian di chuyển (năm): nhanh hơn khi cảnh giới cao, Thân Pháp tốt
const travelSpeed = () => 260 * world().speed * (1 + S.realm * 0.7) * (1 + thanNow() / 150) * (1 + boatSpd()); // world().speed: thế giới rộng hơn thì đi nhanh tương ứng, giữ nguyên cảm giác
const travelYears = (a, b) => Math.max(0.1, Math.round(world().dist(a, b) / travelSpeed() * 10) / 10);

// Cho thời gian trôi một quãng có phần lẻ; tuổi chỉ tăng khi đủ năm tròn
function advanceTime(y) {
  const total = (S.fy || 0) + y, whole = Math.floor(total + 1e-9);
  S.fy = total - whole; S.clock = (S.clock == null ? S.age : S.clock) + (y - whole);
  worldTick(y - whole);
  if (whole > 0) tick(whole); // tick tự cộng S.clock và gọi worldTick cho phần năm tròn
}

// Gọi từ tick(): hết hạn thì xóa, mỗi năm có thể sinh sự kiện mới (tối đa 7); nhiệm vụ quá hạn bị hủy
function worldTick(years) {
  if (!S.wev) return;
  S.wev = S.wev.filter(e => e.exp > S.clock);
  let p = years * 0.55;
  while (p > 0 && S.wev.length < 7) { if (Math.random() < Math.min(1, p)) spawnWEv(false); p -= 1; }
  if (typeof missionTick === "function") missionTick();
}
function spawnWEv(initial) {
  const ks = Object.keys(WEV_KINDS), tot = ks.reduce((s, k) => s + WEV_KINDS[k].w, 0);
  let x = Math.random() * tot, k = ks.find(q => (x -= WEV_KINDS[q].w) < 0) || ks[0];
  const K = WEV_KINDS[k], free = world().places.filter(p => K.places.includes(p.kind) && !S.wev.some(e => e.place === p.id));
  if (!free.length) return;
  const pl = free[rnd(0, free.length - 1)], t = K.titles[rnd(0, K.titles.length - 1)];
  S.wev.push({ id: ++S.wevN, k, place: pl.id, title: t[0], foe: t[1] || "", exp: S.clock + (initial ? rnd(12, 50) : rnd(8, 50)) / 10, organ: k === "thientai" ? ORGANS[rnd(0, 1)].id : undefined });
}

// Lên đường đến một địa điểm
function travelTo(id) {
  if (S.dead || busy() || id === S.pos) return;
  const to = placeOf(id), y = travelYears(here(), to); S.organTarget = null;
  if (tooWeak(to)) return log(`${to.name} quá nguy hiểm, cần đạt ${needRealm(to)} trở lên mới dám bước vào.`, "bad");
  log(`Lên đường đến ${to.name}, mất ${fmtYears(y)}.${boatSpd() ? ` (phi chu tăng tốc +${pc(boatSpd())}%)` : ""}`);
  advanceTime(y);
  if (S.dead) { save(); return render(); }
  const ambush = Math.random() < Math.min(0.6, y * 0.2); // gặp yêu thú dọc đường
  S.pos = id;
  const e = S.wev.find(v => v.place === id);
  log(`Đến ${to.name}.${e ? ` Nơi đây đang có: ${e.title}!` : ""}`, "gold");
  meetHere();
  if (ambush) fight(pick(), { where: "dọc đường" });
  save(); render();
}

// Gặp gỡ NPC tại nơi vừa đến (thêm vào tab Quan hệ)
function meetHere(force) {
  const pool = npcsAt(S.pos).filter(n => !relGet(n.id));
  if (!pool.length || (!force && Math.random() > 0.55)) return;
  const n = pool[rnd(0, pool.length - 1)]; S.rel[n.id] = { fav: rnd(0, 5), met: S.clock };
  log(`Ngươi gặp ${n.role} ${n.name} tại ${here().name}. (tab Cài đặt → Quan hệ)`, "gold");
}

// Tham gia sự kiện thế cục ở nơi đang đứng
const pick1 = a => a[rnd(0, a.length - 1)];
const WEV_RESOLVE = {
  tongmon(e) {
    const g = Math.floor(rnd(30, 60) * (S.realm + 1) * 2 * Math.max(0.5, qiMul())); gain(g); if (inSect()) S.gong += 5 * (S.realm + 1);
    if (Math.random() < 0.25) { const d = Math.floor(maxHp() * 0.2); S.hp = Math.max(1, S.hp - d); log(`${e.title}: giao đấu bị thương mất ${d} khí huyết, nhưng ngộ ra ${g} linh khí.`, "gold"); }
    else log(`${e.title}: quan sát các đạo hữu so tài, thu được ${g} linh khí${inSect() ? ", +cống hiến" : ""}.`, "good");
  },
  coduyen(e) {
    if (Math.random() < COD_STAT_P) { // 10%: cơ duyên ban thêm 1–2 điểm một chỉ số
      const n = rnd(1, 2), k = pick1([["can", "Căn Cốt"], ["van", "Khí Vận"], ["than", "Thân Pháp"], ["thuc", "Thần Thức"]]);
      S[k[0]] = Math.min(k[0] === "van" ? (PH().vanCap || 100) : 1e9, (S[k[0]] || 0) + n); log(`${e.title}: cơ duyên đến! ${k[1]} +${n}.`, "gold");
    }
    if (e.title === "Đại hội đấu giá" && auction(e)) return; // trang bị VIP chỉ bán ở đây
    const st = stg(rnd(30, 80) * (S.realm + 1)), q = rnd(10, 30) * (S.realm + 1); S.stone += st; gain(q);
    log(`${e.title}: kiếm được ${st} linh thạch, +${q} linh khí.`, "good"); if (Math.random() < 0.5) dropHerb();
  },
  hiemhoa(e) { const m = pick(); fight({ ...m, name: e.foe || m.name, atk: m.atk * 1.3, hp: m.hp * 1.3, loot: m.loot * 3 }, { where: here().name }); },
  thientai(e) { // thiên tài vừa sinh mang Trùng Đồng / Chí Tôn Cốt: có thể ra tay đoạt (nút ở Khám phá)
    const o = organOf(e.organ || "trung-dong"); S.organTarget = { id: o.id, from: `thiên tài vừa sinh ở ${here().name}`, kind: "genius" };
    log(`${e.title}: ngươi thấy một đứa trẻ mang ${o.name} bẩm sinh. Ngươi có thể ${o.act.toLowerCase()} nó — nhưng đó là việc ác.`, "gold");
  },
  lehoi(e) {
    S.hp = maxHp(); S.toxin = Math.max(0, S.toxin - 15); const st = stg(rnd(5, 15) * (S.realm + 1)); S.stone += st;
    log(`${e.title}: vui chơi thỏa thích, khí huyết đầy, Đan Độc -15, nhặt được ${st} linh thạch.`, "good");
  },
};
function attendEvent(id) {
  const e = (S.wev || []).find(v => v.id === id);
  if (!e || S.dead || busy() || e.place !== S.pos) return;
  S.wev = S.wev.filter(v => v.id !== id);
  WEV_RESOLVE[e.k](e); advanceTime(0.2); save(); render();
}

// Tọa độ: tìm địa điểm gần một điểm (x, y) nhất
function nearestPlace(x, y) {
  return world().places.reduce((b, p) => { const d = Math.hypot(p.x - x, p.y - y); return !b || d < b.d ? { p, d } : b; }, null);
}
