// Chiến đấu theo lượt kiểu HỘI ĐỒNG (v6.1): nhiều kẻ địch cùng lúc (tối đa BT_CFG.MAX_FOES), diễn ra trong màn hình giao chiến toàn màn hình (js_views_battlePanel.js)
// Trạng thái: S.battle = { foes: [{ m, hp, hp0, atk, stun, burn, charge, idx }], sel (mục tiêu đang chọn), round (Hiệp), mine (khí huyết ta, đồng bộ S.hp), where, hook, strong,
//   B (linh lực / hồi chiêu / hộ thể…), done { id: true } (chiêu đã dùng trong hiệp này), defend, soul, soul0, dodge, poisonK, lines[], hits[] (số sát thương hiện trên màn hình) }
// Mỗi HIỆP: ta dùng các chiêu (mỗi chiêu tối đa 1 lần/hiệp, tốn linh lực, có hồi chiêu) → bấm "Kết lượt" → từng kẻ địch còn sống phản kích → sang hiệp mới (hồi 1/3 linh lực, giảm hồi chiêu).
// Cứ 4 hiệp mỗi kẻ địch tụ lực rồi tung đòn nặng (so le theo thứ tự, nên Thủ thế). m.win / m.lose (xem applyFx) chạy khi thắng / thua · hook: { type: "ms", id } (nhiệm vụ tông môn)
let BT_RESULT = null; // kết quả trận vừa xong (chỉ để hiện màn tổng kết, không lưu vào save)
const MONS_BASE = m => m.base || (MONSTERS.find(x => x.minRealm === m.minRealm) || {}).name || m.name; // yêu thú gốc của kẻ địch bị đổi tên (dùng chọn ảnh)

function groupPlan(m, opts) { // danh sách tên kẻ đi theo cùng kẻ cầm đầu
  if (m.hodao || m.duel || opts.solo || opts.hook) return [];
  const maxN = BT_CFG.MAX_FOES - 1;
  if (opts.crew) return Array(Math.min(maxN, opts.crew[1])).fill(opts.crew[0]);
  if (opts.n != null) return Array(Math.max(0, Math.min(maxN, opts.n - 1))).fill(m.name); // ép số kẻ địch (thử nghiệm / sự kiện)
  const [p2, p3] = groupP(), r = Math.random(), n = r < p3 ? 2 : r < p3 + p2 ? 1 : 0;
  return Array(Math.min(maxN, n)).fill(m.name);
}
const foeLabel = (b, f) => { // "Sói Hoang 2" khi có nhiều kẻ trùng tên
  const same = b.foes.filter(x => x.m.name === f.m.name);
  return same.length > 1 ? `${f.m.name} ${same.indexOf(f) + 1}` : f.m.name;
};
const aliveFoes = b => b.foes.filter(f => !f.dead);
const foeNamesTxt = b => { const c = {}; b.foes.forEach(f => { const n = f.m.name + (f.m.npc && f === b.foes[0] ? " " + f.m.npc : ""); c[n] = (c[n] || 0) + 1; }); return Object.keys(c).map(n => (c[n] > 1 ? `${c[n]} ${n}` : n)).join(", "); };

function fight(m, opts = {}) {
  if (S.battle || S.dead) return;
  const hd = !!m.hodao, em = hd ? 1 : enemyMul(), where = opts.where || exploreSpot(), base = MONS_BASE(m);
  const hp0 = k => (hd ? m.hp : m.hp * (1 + (S.layer - 1) * 0.1) * em * MON_HP_MUL * (1 + MON_HP_REALM * (m.minRealm || 0))) * k, atk0 = k => (hd ? m.atk : m.atk * (1 + (S.layer - 1) * 0.1) * em * MON_ATK_MUL) * k;
  const lead = { m: { ...m, base }, hp: hp0(1), hp0: hp0(1), atk: atk0(1) };
  const crew = groupPlan(m, opts).map(name => ({ m: { name, base, elem: m.elem, psy: m.psy, minRealm: m.minRealm, realm: m.realm, loot: m.loot * BT_CFG.MINION_LOOT }, hp: hp0(BT_CFG.MINION_HP), hp0: hp0(BT_CFG.MINION_HP), atk: atk0(BT_CFG.MINION_ATK) }));
  const foes = [lead, ...crew].map((f, i) => ({ ...f, idx: i, stun: 0, burn: 0, charge: false, dead: false }));
  const power = foes.reduce((a, f) => a + f.hp0 * f.atk, 0), strong = hd || power > S.hp * atk() * 3; // địch (cả bầy) quá mạnh
  if (strong && !hd && PH().foresee) return log(`Thiên cơ báo hung, ngươi kịp tránh ${m.name}.`, "gold");
  S.battle = { foes, sel: 0, round: 1, mine: S.hp, where, hook: opts.hook || null, defend: false, done: {}, hits: [],
    B: battleInit(), soul: soulMax(), soul0: soulMax(), lines: [], strong, dodge: thanNow() / (thanNow() + 100), poisonK: PH().poison ? 0.04 : 0 };
  const b = S.battle, names = foeNamesTxt(b); b.pet = typeof petBattleInit === "function" ? petBattleInit() : null;
  bLine(b, `Gặp ${names}${m.npc ? " " + m.npc : ""} tại ${where}.${foes.length > 1 ? " Chúng đánh hội đồng!" : ""}${strong ? " Khí tức địch áp đảo — hãy cân nhắc đào tẩu!" : ""}`);
  log(`Giao chiến với ${names}${m.npc ? " " + m.npc : ""} tại ${where}.`, strong ? "bad" : "");
  if (m.npc && typeof rememberNpc === "function") rememberNpc(m.npc, m.name === "Kiếm Tu Khiêu Chiến" ? "Kiếm tu" : "Kẻ truy sát", -5);
  BT_RESULT = null;
  if (typeof focusBattle === "function") focusBattle();
  if (hd) hodaoOpen(b);
}
function battleUpgrade() { // save cũ (một kẻ địch) → dạng nhiều kẻ địch
  const b = S.battle; if (!b || b.foes) return;
  b.foes = [{ m: { ...b.m, base: MONS_BASE(b.m) }, hp: b.mhp, hp0: b.mhp0, atk: b.matk, stun: b.stun || 0, burn: b.burn || 0, charge: !!b.charge, idx: 0, dead: false }];
  b.sel = 0; b.done = {}; b.hits = []; b.defend = !!b.defend; b.poisonK = b.poison ? 0.04 : 0;
  ["m", "mhp", "mhp0", "matk", "stun", "burn", "charge", "poison"].forEach(k => delete b[k]);
}
battleUpgrade();

const BT_MAX_LINES = () => BT_CFG.LOG_MAX;
const bLine = (b, t) => { b.lines.push(t); while (b.lines.length > BT_MAX_LINES()) b.lines.shift(); };
const bFmt = n => Math.max(0, Math.floor(n)).toLocaleString("vi-VN");
const bFmt1 = n => (Math.round(n * 10) / 10).toLocaleString("vi-VN", { maximumFractionDigits: 1 }); // linh lực có phần thập phân: "6,3"
const bPop = (b, who, d, cls) => { b.hits.push({ who, d: Math.max(0, Math.floor(d)), cls: cls || "" }); }; // số sát thương nổi trên màn hình

// ---------- Chiêu của ta ----------
const selFoe = b => { const f = b.foes[b.sel]; if (f && !f.dead) return f; const a = aliveFoes(b)[0]; if (a) b.sel = a.idx; return a; };
function cardTargets(b, tgt) { // các kẻ địch trúng chiêu
  const first = selFoe(b); if (!first) return [];
  if (tgt === "all") return aliveFoes(b);
  if (tgt === "two") { const a = aliveFoes(b), i = a.indexOf(first); return a.length > 1 ? [first, a[(i + 1) % a.length]] : [first]; }
  return [first];
}
const cardMul = (b, tgt, n) => (n > 1 && BT_CFG.AOE[tgt] ? BT_CFG.AOE[tgt] : 1);
function cardPower(b, s) { // sát thương trung bình của một đòn lên 1 mục tiêu (chưa tính ngũ hành, ngẫu nhiên)
  const B = b.B; let p = atk() * B.rage * (B.mindLeft > 0 ? 1 + B.mindV : 1); if (!s) return p;
  p *= s.mult * mast(s.id).eff * (s.psy ? psyPow() : 1);
  if (s.wt) p *= masEff(s.wt) * (1 + masAtk(s.wt)) * (1 + YI_DMG * yiLv(s.wt));
  return p;
}
const skTgt = s => (SK(s.id) || s).tgt || "one"; // kiểu đánh luôn lấy từ dữ liệu mới nhất (save cũ chưa có tgt)
const cardElem = s => (s && s.elem != null ? s.elem : mainSk().elem ?? null);
// Danh sách thẻ chiêu hiển thị: { id, name, sk, sub, cost, cd, tgt, dmg, ok, why, used }
function battleCards(b) {
  const B = b.B, cd = s => B.cd[s.id] || 0, out = [];
  const add = (c) => { c.used = !!b.done[c.id]; c.cd = c.cd || 0; if (c.used) { c.ok = false; c.why = "đã dùng hiệp này"; } out.push(c); };
  const f0 = selFoe(b);
  const dmgOn = (s, tgt) => { const ts = cardTargets(b, tgt), n = ts.length || 1, f = f0 || ts[0]; return cardPower(b, s) * cardMul(b, tgt, n) * (f && counters(cardElem(s), f.m.elem) ? COUNTER : 1); };
  add({ id: "basic", name: "Quyền cước", sub: "atk", cost: 0, tgt: "one", dmg: dmgOn(null, "one"), ok: true, glyph: "拳" });
  const sk = B.skills || [];
  sk.filter(s => s.sub === "atk").forEach(s => { const cost = spCost(s), c = cd(s); add({ id: s.id, name: s.name, sk: s, sub: "atk", cost, cd: c, tgt: skTgt(s), dmg: dmgOn(s, skTgt(s)), ok: !c && B.mp >= cost, why: c ? `hồi ${c} hiệp` : "thiếu linh lực" }); });
  sk.filter(s => s.sub === "def").forEach(s => { const cost = spCost(s), c = cd(s), on = B.shield > 0; add({ id: s.id, name: s.name, sk: s, sub: "def", cost, cd: c, info: `giảm ${pc(Math.min(0.8, s.val * mast(s.id).eff))}% sát thương · ${s.dur} hiệp`, ok: !c && !on && B.mp >= cost, why: on ? "đang hiệu lực" : c ? `hồi ${c} hiệp` : "thiếu linh lực" }); });
  sk.filter(s => s.sub === "mind").forEach(s => { const cost = spCost(s), c = cd(s), on = B.mindLeft > 0; add({ id: s.id, name: s.name, sk: s, sub: "mind", cost, cd: c, info: `+${pc(s.val * mast(s.id).eff * (0.6 + 0.8 * thuc() / (thuc() + 300)))}% sát thương · ${s.dur} hiệp`, ok: !c && !on && B.mp >= cost, why: on ? "đang hiệu lực" : c ? `hồi ${c} hiệp` : "thiếu linh lực" }); });
  add({ id: "guard", name: "Thủ thế", sub: "guard", cost: 0, info: "đỡ đòn, hồi 20% linh lực", ok: true, glyph: "守" });
  return out;
}

function hitFoe(b, f, d, tag) { // gây sát thương lên một kẻ địch
  d = Math.max(0, d); f.hp -= d; bPop(b, f.idx, d, tag);
  if (f.hp <= 0) { f.hp = 0; f.dead = true; f.fresh = true; }
  return d;
}
function reportDeaths(b) { b.foes.forEach(f => { if (f.fresh) { f.fresh = false; bLine(b, `Hạ gục ${foeLabel(b, f)}!`); } }); }
function useCard(b, id) { // dùng một thẻ chiêu (mỗi thẻ tối đa 1 lần / hiệp) → true nếu đã dùng
  const B = b.B; if (b.done[id] || !selFoe(b)) return false;
  if (id === "guard") {
    b.done[id] = true; b.defend = true; B.mp = Math.min(maxMp(), B.mp + maxMp() * 0.2);
    bLine(b, "Ngươi vận công thủ thế, hồi 20% linh lực, hiệp này giảm mạnh sát thương nhận vào."); return true;
  }
  const s = id === "basic" ? null : (B.skills || []).find(x => x.id === id); if (id !== "basic" && !s) return false;
  const cost = s ? spCost(s) : 0; if (s && ((B.cd[id] || 0) > 0 || B.mp < cost)) return false;
  if (s) { B.mp -= cost; B.cd[id] = cdOf(s) + 1; mark(B, s); }
  b.done[id] = true;
  if (s && s.sub === "def") { if (B.shield > 0) { B.mp += cost; return false; } B.shield = s.dur; B.shieldV = Math.min(0.8, s.val * mast(s.id).eff); bLine(b, `Ngươi thi triển ${s.name}: giảm ${pc(B.shieldV)}% sát thương trong ${s.dur} hiệp.`); return true; }
  if (s && s.sub === "mind") { B.mindLeft = s.dur; B.mindV = s.val * mast(s.id).eff * (0.6 + 0.8 * thuc() / (thuc() + 300)); bLine(b, `Ngươi thi triển ${s.name}: +${pc(B.mindV)}% sát thương trong ${s.dur} hiệp.`); return true; }
  const tgt = s ? skTgt(s) : "one", ts = cardTargets(b, tgt), mul = cardMul(b, tgt, ts.length), M = s ? mast(s.id) : null, elem = cardElem(s);
  let crit = 1; // Viên Mãn / Ý Cảnh: 15% chí mạng x1.5
  if (s && ((M.yi || (s.wt && yiLv(s.wt) > 0)) && Math.random() < 0.15 + (s.wt ? YI_CRIT * yiLv(s.wt) : 0))) { crit = 1.5; B.yi = s.yi || "Ý Cảnh"; }
  const parts = [];
  ts.forEach(f => {
    let d = cardPower(b, s) * (0.8 + Math.random() * 0.4) * mul * crit, tag = "";
    if (counters(elem, f.m.elem)) { d *= COUNTER; B.counter = true; tag = "khắc"; }
    if (s && (M.fx || s.boat) && !f.dead) { if (s.fx === "stun") f.stun = 1; if (s.fx === "burn") f.burn = 3; }
    d = hitFoe(b, f, d, tag || (crit > 1 ? "crit" : "")); parts.push(`${foeLabel(b, f)} −${bFmt(d)}`);
  });
  bLine(b, `${s ? `Ngươi thi triển ${s.name}` : "Ngươi ra đòn"}: ${parts.join(", ")}.${B.counter ? " Ngũ hành khắc chế!" : ""}${B.yi ? " " + B.yi + " bộc phát!" : ""}`);
  B.counter = false; B.yi = null; reportDeaths(b); selFoe(b);
  return true;
}
function burnBlood(b) { // "Thiêu đốt": bí thuật hy sinh khí huyết, tăng sát thương cả trận
  const B = b.B, s = (B.skills || []).find(x => x.sub === "secret" && B.rage === 1 && S.hp > maxHp() * x.hpCost + 1); if (!s) return false;
  const cost = maxHp() * s.hpCost; b.mine = S.hp - cost; S.hp = Math.max(1, Math.floor(b.mine)); b.mine = S.hp; bPop(b, "me", cost, "self");
  B.rage = 1 + s.val * mast(s.id).eff; mark(B, s); bLine(b, `Ngươi thi triển ${s.name}: hy sinh ${pc(s.hpCost)}% khí huyết, sát thương +${pc(s.val * mast(s.id).eff)}% đến hết trận.`);
  return true;
}
const hasHpPill = () => !PH().noPill && S.toxin < 100 && Object.keys(S.bag).some(k => S.bag[k] > 0 && pillOf(k.split(":")[0]).fx === "hp"); // còn đan hồi khí huyết trong túi (nút Túi)
const hasSecret = b => (b.B.skills || []).some(x => x.sub === "secret");
const canBurn = b => b.B.rage === 1 && (b.B.skills || []).some(x => x.sub === "secret" && S.hp > maxHp() * x.hpCost + 1);

// ---------- Kẻ địch ----------
function enemyAct(b, f, free) { // một kẻ địch phản kích
  const m = f.m, nm = foeLabel(b, f);
  if (f.stun > 0) { f.stun--; bLine(b, `${nm} đang choáng, mất lượt.`); return; }
  if (!f.charge && !free && (b.round + f.idx) % 4 === 3) { f.charge = true; bLine(b, `${nm} gầm lên, đang tụ lực — hiệp sau sẽ tung đòn nặng! (nên Thủ thế)`); return; }
  if (b.pet && b.pet.hp > 0 && !f.charge && Math.random() < 0.25) return petHurt(b, f, nm); // địch đánh trúng thú thay vì ta
  let d = f.atk * PH().def * (1 - b.dodge) * (0.8 + Math.random() * 0.4), tag = "";
  if (f.charge) { d *= 2.2; f.charge = false; tag = " (đòn tụ lực)"; }
  if (b.B.shield > 0) { d *= 1 - b.B.shieldV; tag += " (Hộ thể giảm sát thương)"; }
  if (b.defend) { d *= tag.includes("tụ lực") ? 0.3 : 0.45; tag += " (đỡ đòn)"; }
  const ps = m.psy || 0, dPsy = d * ps * (1 - psyRes()), absorb = Math.min(b.soul, dPsy); // sát thương tinh thần: giáp ảo Thần Hồn hấp thụ trước
  b.soul -= absorb; if (absorb > 0) tag += ` (Thần Hồn chắn ${bFmt(absorb)} sát thương tinh thần)`;
  d = d * (1 - ps) * gearDef() + (dPsy - absorb);
  b.mine -= d; S.hp = Math.max(0, Math.floor(b.mine)); bPop(b, "me", d, "");
  bLine(b, `${nm} phản kích, ngươi mất ${bFmt(d)} khí huyết${tag}.`);
}
function enemyPhase(b, free) { // free: ta vừa đào tẩu thất bại / uống đan → địch không kịp tụ lực
  for (const f of aliveFoes(b)) { enemyAct(b, f, free); if (S.hp <= 0 || b.mine <= 0) break; }
  if (b.B.shield > 0) b.B.shield--; // Hộ thể giảm theo hiệp
  b.defend = false;
}
function newRound(b) { // bắt đầu hiệp mới: hồi linh lực, giảm hồi chiêu, độc / thiêu đốt phát tác
  b.round++; b.done = {}; const B = b.B;
  B.mp = Math.min(maxMp(), B.mp + maxMp() * BT_CFG.MP_REGEN);
  for (const id in B.cd) if (B.cd[id] > 0) B.cd[id]--;
  if (B.mindLeft > 0) B.mindLeft--;
  for (const f of aliveFoes(b)) {
    const dot = (b.poisonK ? f.hp0 * b.poisonK : 0) + (f.burn > 0 ? (f.burn--, f.hp0 * 0.05) : 0);
    if (dot > 0) { hitFoe(b, f, dot, "dot"); bLine(b, `${foeLabel(b, f)} chịu ${bFmt(dot)} sát thương độc / thiêu đốt.`); }
  }
  reportDeaths(b); selFoe(b);
}
function endTurn(b, free) { // "Kết lượt": các kẻ địch phản kích rồi sang hiệp mới
  if (!aliveFoes(b).length) return;
  if (b.pet && !free) { petAct(b); if (!aliveFoes(b).length) return; } // thú ra đòn trước khi địch phản kích
  enemyPhase(b, free);
  if (S.hp <= 0 || b.mine <= 0) return;
  newRound(b);
}

// kind: card (arg = id chiêu) | sel (arg = chỉ số kẻ địch) | blood | flee | end | auto
function battleAct(kind, arg) {
  const b = S.battle; if (!b || S.dead) return;
  b.mine = S.hp; b.hits = [];
  if (kind === "sel") { const f = b.foes[+arg]; if (f && !f.dead) b.sel = f.idx; return render(); }
  if (kind === "card") useCard(b, arg);
  else if (kind === "blood") burnBlood(b);
  else if (kind === "end") endTurn(b);
  else if (kind === "flee") {
    const n = aliveFoes(b).length, esc = b.foes[0].m.hodao ? 0.5 : Math.max(0.05, Math.min(0.9, thanNow() / (thanNow() + 40) + (O().hide ? 0.2 : 0) + (b.strong ? 0 : 0.2) + (b.foes[0].m.duel ? -0.3 : 0) - 0.07 * (n - 1)));
    if (Math.random() < esc) { bLine(b, "Thoát thân thành công!"); log(`Ngươi thoát khỏi ${foeNamesTxt(b)} nhờ Thân Pháp.`, "gold"); finishBattle(null); }
    else { bLine(b, "Thoát thân thất bại!"); endTurn(b, true); }
  } else if (kind === "auto") autoBattle(b);
  checkBattle(b);
  save(); render();
}
function checkBattle(b) { // hết địch → thắng · hết máu → thua
  if (S.battle !== b) return;
  if (!aliveFoes(b).length) finishBattle(true);
  else if (S.hp <= 0 || b.mine <= 0) finishBattle(false);
}
const finishBattle = win => endBattle(win);

// ---------- Tự động ----------
function autoTurn(b) { // một hiệp tự đánh: phòng ngự / tăng lực trước, dồn đòn mạnh nhất vào kẻ yếu nhất, Thủ thế nếu có kẻ đang tụ lực
  const B = b.B, ready = c => c.ok && !c.used, charging = aliveFoes(b).some(f => f.charge);
  const def = battleCards(b).find(c => c.sub === "def" && ready(c)); if (def) useCard(b, def.id);
  const mind = battleCards(b).find(c => c.sub === "mind" && ready(c)); if (mind) useCard(b, mind.id);
  const sec = (B.skills || []).find(x => x.sub === "secret"); // bí thuật: chỉ dùng khi còn trên 35% khí huyết sau khi hy sinh
  if (sec && B.rage === 1 && S.hp - maxHp() * sec.hpCost > maxHp() * 0.35) burnBlood(b);
  for (let i = 0; i < 12 && aliveFoes(b).length; i++) {
    b.sel = aliveFoes(b).sort((x, y) => x.hp - y.hp)[0].idx;
    const cards = battleCards(b), atks = cards.filter(c => c.sub === "atk" && c.id !== "basic" && ready(c)).sort((x, y) => y.dmg * cardTargets(b, y.tgt).length - x.dmg * cardTargets(b, x.tgt).length);
    const pick = atks[0] || cards.find(c => c.id === "basic" && ready(c)); if (!pick) break;
    useCard(b, pick.id);
  }
  if (aliveFoes(b).length && charging && !b.done.guard) useCard(b, "guard");
}
function autoBattle(b) { // chạy tự động đến khi phân thắng bại (dừng nếu khí huyết nguy cấp)
  let n = 0;
  while (S.battle === b && n++ < 80) {
    if (BT_CFG.AUTO_STOP_HP > 0 && S.hp < maxHp() * BT_CFG.AUTO_STOP_HP && n > 1) { bLine(b, "Khí huyết nguy cấp — dừng tự động, hãy tự quyết định!"); break; }
    autoTurn(b); b.mine = S.hp;
    if (!aliveFoes(b).length) break;
    endTurn(b); if (S.hp <= 0 || b.mine <= 0) break;
    if (!aliveFoes(b).length) break;
  }
}

// ---------- Hết trận ----------
function endBattle(win) { // true thắng · false thua · null thoát thân
  const b = S.battle, lead = b.foes[0].m, names = foeNamesTxt(b); S.battle = null; const lines = [];
  if (win === true) {
    S.hp = Math.max(1, Math.floor(S.hp));
    const rare = rnd(1, 100) <= S.van / 4; let l = 0, q = 0;
    b.foes.forEach(f => { l += stg(Math.floor(f.m.loot * (rare ? 2 : 1))); q += Math.floor(f.m.loot * 2 * Math.max(0.5, qiMul())); });
    if (lead.hodao) log("Kỳ tích! Ngươi đánh bại Hộ Đạo Giả Độ Kiếp kỳ 999 tầng!", "gold");
    S.stone += l; gain(q); if (inSect()) S.gong += 3 * (S.realm + 1); if (PH().devour) S.corpse = lead;
    log(`Hạ gục ${names}! +${l} linh thạch${rare ? " (rớt đồ hiếm)" : ""}, +${q} linh khí.`, "good"); lines.push(`Đại thắng! +${l} linh thạch${rare ? " (rớt đồ hiếm)" : ""}, +${q} linh khí.`);
    b.foes.forEach(f => collectSoul(f.m)); rollOrganDrop(lead, b); if (!lead.hodao) S.loot = { name: lead.name, realm: lead.minRealm != null ? lead.minRealm : S.realm, npc: !!lead.npc }; // có thể xẻ xác / lục soát (Khám phá)
    b.foes.forEach((f, i) => { if (Math.random() < (0.3 + S.van / 300) * (i ? 0.5 : 1)) dropHerb(); });
    if (S.realm >= 9 && Math.random() < 0.2) dropHerb(QUA_ID);
    if (lead.npc && typeof rememberNpc === "function") rememberNpc(lead.npc, lead.name === "Kiếm Tu Khiêu Chiến" ? "Kiếm tu" : "Kẻ truy sát", lead.duel ? 8 : 0);
    if (lead.win) applyFx(lead.win);
    if (b.hook && b.hook.type === "ms" && typeof missionComplete === "function") missionComplete(b.hook.id);
  } else if (win === false && lead.hodao) {
    S.hp = 0; S.dead = true; S.battle = null; log("Hộ Đạo Giả một chưởng đánh nát thể xác lẫn Nguyên Thần. Ngươi tọa hóa!", "bad"); lines.push("Hộ Đạo Giả một chưởng đánh nát thể xác lẫn Nguyên Thần. Ngươi tọa hóa!");
  } else if (win === false) {
    S.hp = 1; S.stone = Math.floor(S.stone / 2); log(`Bại dưới tay ${names}, trọng thương, mất nửa linh thạch.`, "bad"); lines.push("Bại trận! Trọng thương, mất nửa linh thạch.");
    if (lead.duel) { S.can = Math.max(1, S.can - 1); log("Kiếm ý bị đoạt, Căn Cốt -1.", "bad"); lines.push("Kiếm ý bị đoạt, Căn Cốt -1."); }
    if (lead.lose) applyFx(lead.lose);
  } else { S.hp = Math.max(1, Math.floor(S.hp)); lines.push("Thoát thân thành công, không được gì."); }
  if (typeof petBattleEnd === "function") petBattleEnd(b, win);
  if (win === true && typeof petOffer === "function") petOffer(lead);
  battleEnd(b.B);
  if (win !== null && S.buff.bao > 0 && --S.buff.bao === 0) { // Bạo Huyết Đan hết hiệu lực
    S.hp = Math.max(1, Math.floor(S.hp / 2)); S.can = Math.max(1, S.can - 1); log("Bạo Huyết Đan hết hiệu lực: mất 50% khí huyết, Căn Cốt -1.", "bad"); lines.push("Bạo Huyết Đan hết hiệu lực: mất 50% khí huyết, Căn Cốt -1.");
  }
  b.over = win; S.lastBattle = { name: names, win, round: b.round, lines: b.lines.slice(-4) };
  BT_RESULT = { win, names, round: b.round, lines: lines.concat(b.lines.slice(-4)), hp: S.hp };
}
