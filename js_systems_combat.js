// Chiến đấu theo lượt, diễn ra trong tab Lịch luyện → Khám phá (giao diện: js_views_battlePanel.js)
// Trạng thái: S.battle = { m (địch), mhp0, mhp, mine (khí huyết ta, đồng bộ với S.hp), matk, where, hook, round, stun, burn, charge, defend, B (trạng thái linh lực/hồi chiêu), lines[], strong, dodge, poison }
// Mỗi lượt: ta ra đòn (Ra đòn / một chiêu thức / Thủ thế / Uống đan / Đào tẩu / Tự động) → địch phản kích. Cứ 4 lượt địch tụ lực rồi tung đòn nặng (nên Thủ thế).
// m.win / m.lose (hiệu ứng, xem applyFx) chạy khi thắng / thua · hook: { type: "ms", id } (nhiệm vụ tông môn)
function fight(m, opts = {}) {
  if (S.battle || S.dead) return;
  const hd = !!m.hodao, em = hd ? 1 : enemyMul(), mhp0 = hd ? m.hp : m.hp * (1 + (S.layer - 1) * 0.1) * em * MON_HP_MUL, matk = hd ? m.atk : m.atk * (1 + (S.layer - 1) * 0.1) * em * MON_ATK_MUL, where = opts.where || exploreSpot();
  const strong = hd || mhp0 * matk > S.hp * atk() * 3; // địch quá mạnh
  if (strong && !hd && PH().foresee) return log(`Thiên cơ báo hung, ngươi kịp tránh ${m.name}.`, "gold");
  S.battle = { m: { ...m }, mhp0, mhp: mhp0, mine: S.hp, matk, where, hook: opts.hook || null, round: 1, stun: 0, burn: 0, charge: false, defend: false,
    B: battleInit(), soul: soulMax(), soul0: soulMax(), lines: [], strong, dodge: thanNow() / (thanNow() + 100), poison: PH().poison ? mhp0 * 0.04 : 0 };
  S.battle.lines.push(`Gặp ${m.name}${m.npc ? " " + m.npc : ""} tại ${where}.${strong ? " Khí tức địch áp đảo — hãy cân nhắc đào tẩu!" : ""}`);
  log(`Giao chiến với ${m.name}${m.npc ? " " + m.npc : ""} tại ${where}.`, strong ? "bad" : "");
  if (m.npc && typeof rememberNpc === "function") rememberNpc(m.npc, m.name === "Kiếm Tu Khiêu Chiến" ? "Kiếm tu" : "Kẻ truy sát", -5);
  if (typeof focusBattle === "function") focusBattle();
  if (hd) hodaoOpen(S.battle);
}
const bLine = (b, t) => { b.lines.push(t); while (b.lines.length > 7) b.lines.shift(); };
const bFmt = n => Math.max(0, Math.floor(n)).toLocaleString("vi-VN");

function enemyTurn(b, free) { // địch phản kích (free: ta vừa đào tẩu thất bại / uống đan)
  const m = b.m;
  if (b.stun > 0) { b.stun--; bLine(b, `${m.name} đang choáng, mất lượt.`); return; }
  if (!b.charge && b.round % 4 === 3 && !free) { b.charge = true; bLine(b, `${m.name} gầm lên, đang tụ lực — lượt sau sẽ tung đòn nặng! (nên Thủ thế)`); return; }
  let d = b.matk * PH().def * (1 - b.dodge) * (0.8 + Math.random() * 0.4), tag = "";
  if (b.charge) { d *= 2.2; b.charge = false; tag = " (đòn tụ lực)"; }
  if (b.B.shield > 0) { d *= 1 - b.B.shieldV; b.B.shield--; tag += " (Hộ thể giảm sát thương)"; }
  if (b.defend) { d *= tag.includes("tụ lực") ? 0.3 : 0.45; tag += " (đỡ đòn)"; }
  const ps = m.psy || 0, dPsy = d * ps * (1 - psyRes()), absorb = Math.min(b.soul, dPsy); // sát thương tinh thần: giáp ảo Thần Hồn hấp thụ trước
  b.soul -= absorb; if (absorb > 0) tag += ` (Thần Hồn chắn ${bFmt(absorb)} sát thương tinh thần)`;
  d = d * (1 - ps) * gearDef() + (dPsy - absorb);
  b.mine -= d; S.hp = Math.max(0, Math.floor(b.mine));
  bLine(b, `${m.name} phản kích, ngươi mất ${bFmt(d)} khí huyết${tag}.`);
}

function playerTurn(b, only) {
  b.mine = S.hp; const before = b.mhp, hpBefore = b.mine;
  strike(b.B, b, b.m, b.mhp0, b.poison, only);
  b.defend = false;
  const cost = hpBefore - b.mine; if (cost > 0) S.hp = Math.max(1, Math.floor(b.mine)); // bí thuật hy sinh khí huyết
  const used = Object.keys(b.B.used).map(id => SK(id)).filter(Boolean), last = used.length ? used.map(s => s.name).join(", ") : null;
  bLine(b, `Ngươi ra đòn${only && only !== "basic" ? ` (${SK(only).name})` : only === "basic" ? "" : last ? ` (${last})` : ""}, gây ${bFmt(before - b.mhp)} sát thương.${b.B.counter ? " Ngũ hành khắc chế!" : ""}${b.B.yi ? " " + b.B.yi + " bộc phát!" : ""}`);
  b.B.counter = false; b.B.yi = null;
}

function afterRound(b) {
  if (b.mhp <= 0) return endBattle(true);
  if (S.hp <= 0 || b.mine <= 0) return endBattle(false);
  b.round++;
}

// kind: attack | skill (id) | guard | flee | pill | auto
function battleAct(kind, arg) {
  const b = S.battle; if (!b || S.dead) return;
  b.mine = S.hp;
  if (kind === "attack") { playerTurn(b, "basic"); if (b.mhp > 0) enemyTurn(b); }
  else if (kind === "skill") { playerTurn(b, arg); if (b.mhp > 0) enemyTurn(b); }
  else if (kind === "guard") {
    b.defend = true; b.B.mp = Math.min(maxMp(), b.B.mp + Math.floor(maxMp() * 0.2)); for (const id in b.B.cd) if (b.B.cd[id] > 0) b.B.cd[id]--;
    bLine(b, "Ngươi vận công thủ thế, hồi 20% linh lực và giảm hồi chiêu."); enemyTurn(b);
  } else if (kind === "pill") { if (!battlePill(b)) return; enemyTurn(b, true); }
  else if (kind === "flee") {
    const esc = b.m.hodao ? 0.5 : Math.min(0.9, thanNow() / (thanNow() + 40) + (O().hide ? 0.2 : 0) + (b.strong ? 0 : 0.2) + (b.m.duel ? -0.3 : 0));
    if (Math.random() < esc) { bLine(b, "Đào tẩu thành công!"); log(`Ngươi đào tẩu khỏi ${b.m.name} nhờ Thân Pháp.`, "gold"); return endBattle(null); }
    bLine(b, "Đào tẩu thất bại!"); enemyTurn(b, true);
  } else if (kind === "auto") {
    let n = 0; while (S.battle === b && n++ < 80) { playerTurn(b, undefined); if (b.mhp <= 0) break; enemyTurn(b); if (S.hp <= 0 || b.mine <= 0) break; b.round++; }
  }
  if (S.battle === b) afterRound(b);
  save(); render();
}

function battlePill(b) { // uống viên đan hồi phục tốt nhất trong túi
  if (PH().noPill || S.toxin >= 100) return false;
  const key = Object.keys(S.bag).filter(k => S.bag[k] > 0 && pillOf(k.split(":")[0]).fx === "hp").sort((a, c) => pillOf(c.split(":")[0]).val * QUAL[+c.split(":")[1]].eff - pillOf(a.split(":")[0]).val * QUAL[+a.split(":")[1]].eff)[0];
  if (!key) return false;
  const before = S.hp; usePill(key); b.mine = S.hp; bLine(b, `Ngươi uống ${pillOf(key.split(":")[0]).name}, hồi ${bFmt(S.hp - before)} khí huyết.`);
  return true;
}
const hasHpPill = () => !PH().noPill && S.toxin < 100 && Object.keys(S.bag).some(k => S.bag[k] > 0 && pillOf(k.split(":")[0]).fx === "hp");

function endBattle(win) { // true thắng · false thua · null đào tẩu
  const b = S.battle, m = b.m; S.battle = null;
  if (win === true) {
    S.hp = Math.max(1, Math.floor(S.hp));
    const rare = rnd(1, 100) <= S.van / 4, l = stg(Math.floor(m.loot * (rare ? 2 : 1))), q = Math.floor(m.loot * 2 * Math.max(0.5, qiMul()));
    if (m.hodao) log("Kỳ tích! Ngươi đánh bại Hộ Đạo Giả Độ Kiếp kỳ 999 tầng!", "gold");
    S.stone += l; gain(q); if (inSect()) S.gong += 3 * (S.realm + 1); if (PH().devour) S.corpse = m;
    log(`Hạ gục ${m.name}! +${l} linh thạch${rare ? " (rớt đồ hiếm)" : ""}, +${q} linh khí.`, "good");
    collectSoul(m); rollOrganDrop(m, b); if (!m.hodao) S.loot = { name: m.name, realm: m.minRealm != null ? m.minRealm : S.realm, npc: !!m.npc }; // có thể xẻ xác / lục soát (Khám phá)
    if (Math.random() < 0.3 + S.van / 300) dropHerb();
    if (S.realm >= 9 && Math.random() < 0.2) dropHerb(QUA_ID);
    if (m.npc && typeof rememberNpc === "function") rememberNpc(m.npc, m.name === "Kiếm Tu Khiêu Chiến" ? "Kiếm tu" : "Kẻ truy sát", m.duel ? 8 : 0);
    if (m.win) applyFx(m.win);
    if (b.hook && b.hook.type === "ms" && typeof missionComplete === "function") missionComplete(b.hook.id);
  } else if (win === false && m.hodao) {
    S.hp = 0; S.dead = true; S.battle = null; log("Hộ Đạo Giả một chưởng đánh nát thể xác lẫn Nguyên Thần. Ngươi tọa hóa!", "bad");
  } else if (win === false) {
    S.hp = 1; S.stone = Math.floor(S.stone / 2); log(`Bại dưới tay ${m.name}, trọng thương, mất nửa linh thạch.`, "bad");
    if (m.duel) { S.can = Math.max(1, S.can - 1); log("Kiếm ý bị đoạt, Căn Cốt -1.", "bad"); }
    if (m.lose) applyFx(m.lose);
  } else S.hp = Math.max(1, Math.floor(S.hp));
  battleEnd(b.B);
  if (win !== null && S.buff.bao > 0 && --S.buff.bao === 0) { // Bạo Huyết Đan hết hiệu lực
    S.hp = Math.max(1, Math.floor(S.hp / 2)); S.can = Math.max(1, S.can - 1); log("Bạo Huyết Đan hết hiệu lực: mất 50% khí huyết, Căn Cốt -1.", "bad");
  }
  b.over = win; S.lastBattle = { name: m.name, win, round: b.round, lines: b.lines.slice(-4) };
}
