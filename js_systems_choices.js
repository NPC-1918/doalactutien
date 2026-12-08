// Luật sự kiện lựa chọn A–F và Đạo Tâm Vấn Đáp. Dữ liệu: data_choices.js · Giao diện: js_views_choicePanel.js
// Trạng thái: S.pending = { src: "ev" | "dao", id } khi đang chờ người chơi chọn (khóa mọi hành động khác)
const CHOICE_KEYS = "ABCDEF";
const CHOICE_RATE = 0.12; // xác suất mỗi lần Lịch luyện gặp sự kiện lựa chọn

// Bổ sung các trường mới cho save cũ / nhân vật mới (render gọi mỗi lần)
function ensureExtra() {
  if (!S.titles) S.titles = {};
  if (S.tam == null) S.tam = 0;
  if (S.pending === undefined) S.pending = null;
  if (!S.buff) S.buff = {};
  if (S.daoAsked && S.daoRealm !== S.realm) S.daoAsked = false; // sang cảnh giới mới thì hỏi đạo lại ở Thiên Kiếp kế
  if (S.pending && !pendingChoice()) S.pending = null; // sự kiện không còn tồn tại thì bỏ
}

function pendingChoice() {
  const p = S.pending; if (!p) return null;
  return (p.src === "dao" ? DAO_QS : CHOICES).find(c => c.id === p.id) || null;
}

// Gọi từ ACTIONS.explore: trả true nếu mở một sự kiện lựa chọn (khi đó bỏ qua sự kiện thường)
function maybeChoice() {
  if (S.dead || Math.random() >= CHOICE_RATE) return false;
  const pool = CHOICES.filter(c => (c.minRealm || 0) <= S.realm && (c.maxRealm == null || c.maxRealm >= S.realm));
  if (!pool.length) return false;
  const c = wpick(pool.map(x => ({ ...x, w: x.w || 1 })));
  S.pending = { src: "ev", id: c.id };
  log(`Cơ duyên chợt đến: ${c.title}.`, "gold");
  return true;
}

// Gọi từ ACTIONS.breakthrough trước Thiên Kiếp
function askDao() {
  const c = DAO_QS[rnd(0, DAO_QS.length - 1)];
  S.pending = { src: "dao", id: c.id };
  log("Thiên Kiếp sắp giáng. Tâm ma hiện hình hỏi đạo.", "gold");
}

// Kiểm tra điều kiện của một lựa chọn → { ok, text }
function optReq(o) {
  const r = o.req || {}, parts = []; let ok = true;
  const chk = (cond, t) => { parts.push(t); if (!cond) ok = false; };
  if (r.stone) chk(S.stone >= r.stone, `${r.stone} linh thạch`);
  if (r.gong) chk(S.gong >= r.gong, `${r.gong} cống hiến`);
  if (r.van) chk(S.van >= r.van, `Khí vận ≥ ${r.van}`);
  if (r.can) chk(S.can >= r.can, `Căn cốt ≥ ${r.can}`);
  if (r.than) chk(S.than >= r.than, `Thân pháp ≥ ${r.than}`);
  if (r.ngo) chk(ngo() >= r.ngo, `Ngộ Tính ≥ ${r.ngo}`);
  if (r.realm) chk(S.realm >= r.realm, `Cảnh giới ≥ ${REALMS[r.realm].name}`);
  return { ok, text: parts.join(" · ") };
}

// Người chơi bấm một lựa chọn
function chooseOpt(i) {
  const c = pendingChoice(); if (!c || S.dead) return;
  const o = c.opts[i]; if (!o || !optReq(o).ok) return;
  const src = S.pending.src; S.pending = null;
  const r = o.req || {}; if (r.stone) S.stone -= r.stone; if (r.gong) S.gong -= r.gong;
  $("scene").hidden = true;
  applyFx(o.fx);
  if (src === "dao") { S.daoAsked = true; S.daoRealm = S.realm; log("Đạo tâm đã định. Hãy đột phá lần nữa.", "gold"); }
  save(); render();
}

// Áp dụng hiệu ứng (đệ quy khi có chance)
function applyFx(e) {
  if (!e) return;
  if (e.chance != null) {
    let p = e.chance; if (e.by) p += (S[e.by.stat] || 0) * e.by.per;
    return applyFx(Math.random() < Math.min(0.95, Math.max(0.05, p)) ? e.ok : e.no);
  }
  const m = S.realm + 1, qm = Math.max(0.5, typeof qiMul === "function" ? qiMul() : 1), add = [];
  if (e.qi) { const q = Math.floor(e.qi * m * qm * px("ngo")); gain(q); add.push(`+${q} linh khí`); }
  if (e.stone) { const s = e.stone > 0 ? stg(e.stone * m) : e.stone * m; S.stone = Math.max(0, S.stone + s); add.push(`${s > 0 ? "+" : ""}${s} linh thạch`); }
  if (e.gong) { if (e.gong > 0) addGong(e.gong); else S.gong = Math.max(0, S.gong + e.gong); }
  if (e.hp) S.hp = Math.max(1, Math.min(maxHp(), S.hp + Math.floor(maxHp() * e.hp)));
  if (e.van) S.van = Math.min(px("vanCap", 100), Math.max(0, S.van + e.van));
  ["can", "than", "thuc"].forEach(k => { if (e[k]) S[k] = Math.max(1, S[k] + e[k]); });
  ["ma", "tam"].forEach(k => { if (e[k]) S[k] = Math.max(0, (S[k] || 0) + e[k]); });
  if (e.toxin) S.toxin = Math.max(0, S.toxin + e.toxin);
  if (e.title) S.titles[e.title] = true;
  if (e.daoCut) S.buff.daoCut = Math.max(S.buff.daoCut || 0, e.daoCut);
  if (e.daoWin) S.buff.daoWin = true;
  if (e.text) log(e.text + (add.length ? ` (${add.join(", ")})` : ""), e.cls || "");
  if (e.life) { const l = e.life * 20 * m; S.life += l; log(`Thọ nguyên +${l}.`, "gold"); }
  if (e.hpmax) { const h = Math.floor(R().hp * e.hpmax); S.hpBonus += h; S.hp = Math.min(maxHp(), S.hp + h); }
  if (e.herb) { const [id, n] = Array.isArray(e.herb) ? e.herb : [e.herb, 1]; for (let i = 0; i < n; i++) dropHerb(id === "rand" ? null : id); }
  if (e.pill) { const pool = PILLS.filter(p => p.realm <= S.realm && hasFlag(p.only) && p.fx !== "can"), p = e.pill === "rand" ? pool[rnd(0, pool.length - 1)] : pillOf(e.pill), q = rnd(1, 2), k = bagKey(p.id, q); S.bag[k] = (S.bag[k] || 0) + 1; log(`Nhận được ${p.name} ${QUAL[q].name}.`, "gold"); }
  if (e.gear) giveGear(e.gear);
  if (e.scroll) { const pool = SKILLS.filter(k => k.src === "rare" && !S.skills[k.id] && !S.scrolls.includes(k.id) && k.realm <= S.realm + 1 && (k.kind === "aux" || fitElem(k))); if (pool.length) findScroll(pool); else { S.stone += stg(100 * m); log(`Không còn bí kíp phù hợp, thu được ${stg(100 * m)} linh thạch.`, "gold"); } }
  if (e.meet) meetHere(true);
  if (e.fight) {
    const f = e.fight, mo = pick();
    fight({ ...mo, name: f.name || mo.name, atk: mo.atk * (f.mul || 1), hp: mo.hp * (f.mul || 1), loot: mo.loot * (f.loot || 1), npc: f.npc ? npcName(f.npc) : undefined, duel: f.duel, win: f.win, lose: f.lose }, { crew: f.crew });
  }
}

function giveGear(mode) { // tặng một trang bị chưa có, bậc bằng cảnh giới hiện tại (hoặc thấp hơn một bậc)
  const own = id => S.gear.includes(id) || Object.values(S.equip).includes(id);
  let pool = mode === "tier" ? EQUIPS.filter(g => !g.only && g.realm <= S.realm && g.realm >= Math.max(0, S.realm - 1) && !own(g.id)) : EQUIPS.filter(g => g.id === mode && !own(g.id));
  if (!pool.length && mode === "tier") pool = EQUIPS.filter(g => !g.only && g.realm <= S.realm && !own(g.id));
  if (!pool.length) { S.stone += stg(50 * (S.realm + 1)); return log("Không còn trang bị mới, đổi lấy linh thạch.", "gold"); }
  const g = pool[rnd(0, pool.length - 1)]; S.gear.push(g.id); log(`Nhận được ${g.name} (${g.grade}). Mở Túi đồ để trang bị.`, "gold");
}

// Thưởng khi vượt Thiên Kiếp nhờ Đạo Tâm nghịch thiên (gọi từ ACTIONS.breakthrough)
function nghichThienWin() {
  S.can += 2; S.than += 2; S.thuc += 2; S.van = Math.min(px("vanCap", 100), S.van + 3);
  log("Đạo tâm nghịch thiên được thiên địa thừa nhận: Căn Cốt, Thân Pháp, Thần Thức +2, Khí Vận +3.", "gold");
}
