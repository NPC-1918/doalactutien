// Luật di chuyển trên bản đồ + sự kiện thế cục. Trạng thái trong save: S.pos (id địa điểm), S.clock (tổng số năm, có phần lẻ),
// S.fy (phần lẻ của tuổi chưa tròn năm), S.wev (danh sách sự kiện thế cục đang diễn ra), S.wevN (bộ đếm id)
const here = () => placeOf(S.pos);
const inMarket = () => MARKET_KINDS.includes(here().kind);
const fmtYears = y => (y >= 1 ? `${y.toFixed(1).replace(".", ",")} năm` : `${Math.max(1, Math.round(y * 12))} tháng`);
const hasEvHere = () => !!(S.wev && S.wev.some(e => e.place === S.pos));

// Chọn nơi xuất phát (thôn trấn) và tông môn ký danh; dùng khi tạo nhân vật mới / nâng cấp save cũ
function startPlace() {
  const lang = world().places.filter(p => p.kind === "lang"), p = lang[rnd(0, lang.length - 1)];
  S.pos = p.id; S.home = p.name; S.clock = S.age; S.fy = 0; S.wev = []; S.wevN = 0;
  if (O().sect) { const sects = world().places.filter(x => x.kind === "chinh"); S.sectName = sects[rnd(0, sects.length - 1)].name; }
  for (let i = 0; i < 4; i++) spawnWEv(true);
}
function ensureWorld() { // render gọi mỗi lần
  if (S.pos == null || !placeOf(S.pos)) startPlace();
  if (S.clock == null) S.clock = S.age;
  if (S.fy == null) S.fy = 0;
  if (!S.wev) S.wev = [];
}

// Thời gian di chuyển (năm): nhanh hơn khi cảnh giới cao, Thân Pháp tốt
const travelSpeed = () => 260 * (1 + S.realm * 0.7) * (1 + thanNow() / 150);
const travelYears = (a, b) => Math.max(0.1, Math.round(world().dist(a, b) / travelSpeed() * 10) / 10);

// Cho thời gian trôi một quãng có phần lẻ; tuổi chỉ tăng khi đủ năm tròn
function advanceTime(y) {
  const total = (S.fy || 0) + y, whole = Math.floor(total + 1e-9);
  S.fy = total - whole; S.clock = (S.clock == null ? S.age : S.clock) + (y - whole);
  worldTick(y - whole);
  if (whole > 0) tick(whole); // tick tự cộng S.clock và gọi worldTick cho phần năm tròn
}

// Gọi từ tick(): hết hạn thì xóa, mỗi năm có thể sinh sự kiện mới (tối đa 7)
function worldTick(years) {
  if (!S.wev) return;
  S.wev = S.wev.filter(e => e.exp > S.clock);
  let p = years * 0.55;
  while (p > 0 && S.wev.length < 7) { if (Math.random() < Math.min(1, p)) spawnWEv(false); p -= 1; }
}
function spawnWEv(initial) {
  const ks = Object.keys(WEV_KINDS), tot = ks.reduce((s, k) => s + WEV_KINDS[k].w, 0);
  let x = Math.random() * tot, k = ks.find(q => (x -= WEV_KINDS[q].w) < 0) || ks[0];
  const K = WEV_KINDS[k], free = world().places.filter(p => K.places.includes(p.kind) && !S.wev.some(e => e.place === p.id));
  if (!free.length) return;
  const pl = free[rnd(0, free.length - 1)], t = K.titles[rnd(0, K.titles.length - 1)];
  S.wev.push({ id: ++S.wevN, k, place: pl.id, title: t[0], foe: t[1] || "", exp: S.clock + (initial ? rnd(12, 50) : rnd(8, 50)) / 10 });
}

// Lên đường đến một địa điểm
function travelTo(id) {
  if (S.dead || S.pending || id === S.pos) return;
  const to = placeOf(id), y = travelYears(here(), to);
  if (to.kind === "biCanh" && S.realm < 1) return log(`${to.name} quá nguy hiểm, cần đạt Trúc Cơ trở lên mới dám bước vào.`, "bad");
  log(`Lên đường đến ${to.name}, mất ${fmtYears(y)}.`);
  advanceTime(y);
  if (!S.dead && Math.random() < Math.min(0.6, y * 0.2)) { S.pos = id; fight(pick()); } // gặp yêu thú dọc đường
  if (!S.dead) { S.pos = id; const e = S.wev.find(v => v.place === id); log(`Đến ${to.name}.${e ? ` Nơi đây đang có: ${e.title}!` : ""}`, "gold"); }
  save(); render();
}

// Tham gia sự kiện thế cục ở nơi đang đứng
const WEV_RESOLVE = {
  tongmon(e) {
    const g = Math.floor(rnd(30, 60) * (S.realm + 1) * 2 * Math.max(0.5, qiMul())); gain(g); if (O().sect) S.gong += 5;
    if (Math.random() < 0.25) { const d = Math.floor(maxHp() * 0.2); S.hp = Math.max(1, S.hp - d); log(`${e.title}: giao đấu bị thương mất ${d} khí huyết, nhưng ngộ ra ${g} linh khí.`, "gold"); }
    else log(`${e.title}: quan sát các đạo hữu so tài, thu được ${g} linh khí${O().sect ? ", +5 cống hiến" : ""}.`, "good");
  },
  coduyen(e) {
    const st = rnd(30, 80) * (S.realm + 1), q = rnd(10, 30) * (S.realm + 1); S.stone += st; gain(q);
    log(`${e.title}: kiếm được ${st} linh thạch, +${q} linh khí.`, "good"); if (Math.random() < 0.5) dropHerb();
  },
  hiemhoa(e) { const m = pick(); fight({ ...m, name: e.foe || m.name, atk: m.atk * 1.3, hp: m.hp * 1.3, loot: m.loot * 3 }); },
  lehoi(e) {
    S.hp = maxHp(); S.toxin = Math.max(0, S.toxin - 15); const st = rnd(5, 15) * (S.realm + 1); S.stone += st;
    log(`${e.title}: vui chơi thỏa thích, khí huyết đầy, Đan Độc -15, nhặt được ${st} linh thạch.`, "good");
  },
};
function attendEvent(id) {
  const e = (S.wev || []).find(v => v.id === id);
  if (!e || S.dead || S.pending || e.place !== S.pos) return;
  S.wev = S.wev.filter(v => v.id !== id);
  WEV_RESOLVE[e.k](e); advanceTime(0.2); save(); render();
}
