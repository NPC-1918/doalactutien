// Chiến đấu & đào tẩu
function fight(m) {
  showScene("monsters", m.name, `Gặp ${m.name}${m.npc ? " " + m.npc : ""} tại ${exploreSpot()}`);
  const mhp0 = m.hp * (1 + (S.layer - 1) * 0.1), matk = m.atk * (1 + (S.layer - 1) * 0.1);
  if (mhp0 * matk > S.hp * atk() * 3) { // địch quá mạnh
    if (PH().foresee) return log(`Thiên cơ báo hung, ngươi kịp tránh ${m.name}.`, "gold");
    const esc = thanNow() / (thanNow() + 40) + (O().hide ? 0.2 : 0);
    if (Math.random() < esc) return log(`Gặp ${m.name} quá mạnh, nhờ Thân Pháp ngươi đào tẩu thành công.`, "gold");
    log(`Đào tẩu thất bại trước ${m.name}!`, "bad");
  }
  const dodge = thanNow() / (thanNow() + 100), poison = PH().poison ? mhp0 * 0.04 : 0;
  const B = battleInit(), st = { mhp: mhp0, mine: S.hp, stun: 0, burn: 0 };
  while (st.mhp > 0 && st.mine > 0) {
    strike(B, st, m, mhp0, poison);
    if (st.mhp <= 0 || st.mine <= 0) break;
    if (st.stun > 0) { st.stun--; continue; } // Choáng: yêu thú mất lượt
    let d = matk * PH().def * gearDef() * (1 - dodge) * (0.8 + Math.random() * 0.4);
    if (B.shield > 0) { d *= 1 - B.shieldV; B.shield--; } // Hộ thể
    st.mine -= d;
  }
  battleEnd(B);
  if (st.mine > 0) {
    S.hp = Math.max(1, Math.floor(st.mine));
    const rare = rnd(1, 100) <= S.van / 4, l = Math.floor(m.loot * (rare ? 2 : 1)), q = Math.floor(m.loot * 2 * Math.max(0.5, qiMul()));
    S.stone += l; gain(q); if (O().sect) S.gong += 3; if (PH().devour) S.corpse = m;
    log(`Hạ gục ${m.name}! +${l} linh thạch${rare ? " (rớt đồ hiếm)" : ""}, +${q} linh khí.`, "good");
    collectSoul(m);
    if (Math.random() < 0.3 + S.van / 300) dropHerb();
  } else {
    S.hp = 1; S.stone = Math.floor(S.stone / 2); log(`Bại dưới tay ${m.name}, trọng thương, mất nửa linh thạch.`, "bad");
    if (m.duel) { S.can = Math.max(1, S.can - 1); log("Kiếm ý bị đoạt, Căn Cốt -1.", "bad"); }
  }
  if (S.buff.bao > 0 && --S.buff.bao === 0) { // Bạo Huyết Đan hết hiệu lực
    S.hp = Math.max(1, Math.floor(S.hp / 2)); S.can = Math.max(1, S.can - 1); log("Bạo Huyết Đan hết hiệu lực: mất 50% khí huyết, Căn Cốt -1.", "bad");
  }
}
