// Các hành động của người chơi
const ACTIONS = {
  train() { const g = Math.max(1, Math.floor(rnd(6, 12) * (S.realm + 1) * 2 * qiMul() * TRAIN_RATE)); gain(g); tick(1); log(`Tu luyện một năm, thu được ${g} linh khí.`); practiceMain(0.35, 1); },
  retreat() { retreatYears(5); },
  library() { // Nghiên cứu Tàng Kinh Các (tab Tàng Kinh Các): tốn cống hiến, đổi lấy linh khí
    const c = libCost(); S.gong -= c; const g = Math.floor(rnd(50, 80) * (S.realm + 1) * Math.max(0.5, qiMul()) * px("ngo") * TRAIN_RATE) * (S.realm + 1); gain(g); tick(1); log(`Nghiên cứu Tàng Kinh Các, lĩnh ngộ ${g} linh khí.`, "good"); },
  spring() { // Linh Tuyền (v5.2): tốn linh thạch tăng theo Căn Cốt, nghỉ giữa 2 lần, Căn Cốt chỉ tăng theo xác suất giảm dần; Đan Độc luôn giảm
    if (springWait() > 0) return; const pr = springChance(); S.stone -= springCost(); S.springAt = S.clock; S.toxin = Math.max(0, S.toxin - 30); tick(1); if (S.dead) return;
    if (Math.random() < pr) { S.can += 1; log(`Ngâm Linh Tuyền: linh khí thấm vào xương cốt! Căn Cốt +1 (${S.can}), Đan Độc -30.`, "gold"); }
    else log(`Ngâm Linh Tuyền: Đan Độc -30, nhưng linh khí chưa thấm được vào cốt (tỉ lệ ${Math.round(pr * 100)}%).`, "good");
  },
  devour() {
    const m = S.corpse; S.corpse = null;
    const q = Math.floor(m.loot * 4 * Math.max(0.5, qiMul())), h = Math.max(1, Math.floor(m.hp / 20));
    gain(q); S.hpBonus += h; S.hp = Math.min(maxHp(), S.hp + h); S.ma += 10;
    log(`Thôn Phệ ${m.name}: +${q} linh khí, +${h} khí huyết tối đa, Ma Khí +10.`, "gold");
  },
  explore() { // Lịch luyện: mỗi lần mất ngẫu nhiên từ 1 tuần (7 ngày) đến 6 tháng (180 ngày)
    S.organTarget = null; const days = rnd(EXPLORE_MIN_DAYS, EXPLORE_MAX_DAYS);
    log(`Lịch luyện tại ${here().name}, mất ${fmtDays(days)}.`);
    advanceTime(days / 360); if (S.dead) return;
    exploreCore(); siteBonus();
  },
  rest() {
    S.hp = PH().noPill ? Math.min(maxHp(), S.hp + Math.floor(maxHp() / 2)) : maxHp(); S.toxin = Math.max(0, S.toxin - 10); tick(1);
    log(PH().noPill ? "Điều tức một năm, hồi một nửa khí huyết, Đan Độc -10." : "Điều tức một năm, khí huyết đầy đủ, Đan Độc -10.");
  },
  breakthrough() {
    const trucCo = S.realm === 1 && S.layer === 9, realmUp = S.layer === R().layers;
    if (isTop()) return log("Ngươi đã Độ Kiếp Đại Viên Mãn, đỉnh cao nhất.", "bad");
    if (!soulOk()) return log(`Thần Hồn chưa đủ để đột phá ${realmUp ? REALMS[S.realm + 1].name : (S.realm === 9 && S.layer + 1 >= 10 ? "Đại Viên Mãn" : "tầng " + (S.layer + 1))}: cần ${soulReq()}, hiện ${thanHon()}. Hãy dùng Dưỡng Hồn Đan hoặc luyện hóa Linh Hồn.`, "bad");
  if (quaNeed() && quaHave() < 1) return log("Độ Kiếp cần Tẩy Tủy Quả để thanh lọc tạp chất, ổn định nhục thân chống thiên kiếp. Hãy tìm ở Phường Thị hoặc săn yêu thú.", "bad");
  if (realmUp && S.realm >= 2 && !S.daoAsked) return askDao(); // Đạo Tâm Vấn Đáp trước Thiên Kiếp
    let chance = Math.max(0.55, 0.95 - S.realm * 0.04 - S.layer * 0.01) + S.van * 0.001 + tamRes() + (trucCo ? RT().brk : 0) - S.ma * 0.002 - (S.toxin >= 100 ? 0.3 : 0) + (S.tam || 0) * 0.001; // Đan Độc đầy: dễ Tẩu Hỏa Nhập Ma
    const b = S.buff.brk;
    if (b && realmUp && b.at === S.realm) { chance += b.v; delete S.buff.brk; }
    chance = Math.min(0.97, Math.max(0.05, chance));
    let cut = 0; if (realmUp) { chance = 1 - Math.min(0.95, (1 - chance) * px("kiep")); cut = Math.min(0.9, (S.buff.kiep || 0) + (S.buff.daoCut || 0)); delete S.buff.kiep; }
    delete S.buff.daoCut; const daoWin = S.buff.daoWin; delete S.buff.daoWin;
    S.qi -= need(); S.stone -= stoneCost();
    if (quaNeed()) { S.herbs[QUA_ID]--; if (S.herbs[QUA_ID] <= 0) delete S.herbs[QUA_ID]; S.can += 1; S.toxin = Math.max(0, S.toxin - 20); log("Tẩy Tủy Quả hóa thành dược lực: Căn Cốt +1, Đan Độc -20, nhục thân vững vàng chống thiên kiếp.", "gold"); }
    if (Math.random() < chance) {
      if (!realmUp) { S.layer++; S.thanHon = (S.thanHon || 0) + 1; log(`Đột phá thành công! Đạt ${R().name} ${layerTxt()}.`, "good"); }
      else { S.realm++; S.layer = 1; S.thuc += 3 * S.realm; S.thanHon = (S.thanHon || 0) + 2 * S.realm; log(`Thiên địa dị tượng! Ngươi bước vào cảnh giới ${R().name}!`, "gold"); if (daoWin) nghichThienWin(); const bn = R().name; const vid = typeof BREAK_VIDEOS !== "undefined" && BREAK_VIDEOS[S.realm]; if (vid) showBreakVideo(vid, () => showBreak(bn)); else showBreak(bn); } // có video (data_videos.js): video trước, rồi mới tới chữ Đột phá
      S.hp = maxHp(); tick(1);
    } else {
      S.hp = Math.max(1, Math.floor(S.hp * (1 - 0.5 * PH().tam * (1 - cut) * (1 - tamRes())))); S.qi = Math.floor(S.qi * 0.5);
      log("Đột phá thất bại, Tâm Ma xâm nhập, mất nửa linh khí và 3 năm thọ nguyên.", "bad"); tick(3);
    }
  },
};

// Thời lượng một lần Lịch luyện (ngày): 7 (1 tuần) – 180 (6 tháng)
const EXPLORE_MIN_DAYS = 7, EXPLORE_MAX_DAYS = 180;
// Thân của một lần Lịch luyện (thời gian đã trôi ở trên): lựa chọn / kỳ ngộ / chiến đấu / sự kiện ngẫu nhiên
function exploreCore() {
  if (maybeChoice()) return; // sự kiện lựa chọn A–F (js_systems_choices.js)
  if (maybeEncounter()) return; // kỳ ngộ / đánh nhau không lặp lại (js_systems_encounters.js)
  const warded = S.buff.thanh > 0 || !!S.titles.maDau; if (S.buff.thanh > 0) S.buff.thanh--;
  if (S.realm >= 1 && Math.random() < 0.06) return curse(warded);
  const roll = Math.random();
  if ((O().hunted || S.titles.wanted) && roll < 0.15) { const m = pick(); fight({ ...m, name: "Sát Thủ Truy Sát", npc: npcName("ma"), atk: m.atk * 1.5, hp: m.hp * 1.5, loot: m.loot * 2 }); }
  else if (PH().hunted && roll < 0.2) {
    if (rnd(1, 100) <= S.van) log("Có kẻ muốn đoạt cốt, nhưng nhờ khí vận ngươi thoát được.", "gold");
    else { S.hp = Math.max(1, Math.floor(S.hp / 2)); S.can = Math.max(1, S.can - 2); log("Bị kẻ thù hãm hại đoạt cốt! Trọng thương, Căn Cốt -2.", "bad"); }
  } else if (PH().duel && roll < 0.12) { const m = pick(); fight({ ...m, name: "Kiếm Tu Khiêu Chiến", npc: npcName(Math.random() < 0.7 ? "chinhNam" : "chinhNu"), atk: m.atk * 1.4, hp: m.hp * 1.4, loot: m.loot * 2, duel: true }); }
  else if (PH().calam && roll < 0.2) disaster();
  else if (RT().hidden && !S.awake && Math.random() < 0.06 + S.van * 0.002) {
    S.awake = true; log("Nhặt được tàn hồn thượng cổ ở vách núi, Hỗn Độn Linh Căn thức tỉnh! Tốc độ tu luyện x5!", "gold");
  } else if (Math.random() < 0.03 + S.van * 0.0003 && SKILLS.some(k => k.src === "rare" && !S.skills[k.id] && !S.scrolls.includes(k.id))) findScroll();
  else if (roll < 0.55) fight(pick());
  else {
    const e = EVENTS[rnd(0, EVENTS.length - 1)];
    if (e.hurt && PH().foresee) return log("Thiên cơ báo hung, ngươi kịp tránh một cạm bẫy.", "gold");
    const lucky = rnd(1, 100) <= S.van / 2 && !e.hurt, k = lucky ? 3 : 1;
    const q = Math.floor(e.qi * (S.realm + 1) * k * Math.max(0.5, qiMul()) * px("ngo")), st = stg(e.stone * (S.realm + 1) * k);
    gain(q); S.stone += st;
    if (e.hurt) S.hp = Math.max(1, S.hp - Math.floor(maxHp() * e.hurt));
    log(`${lucky ? "Khí vận gia thân! " : ""}${e.text}${q ? ` (+${q} linh khí)` : ""}${st ? ` (+${st} linh thạch)` : ""}`, "gold");
  }
}

// Phần thưởng riêng của từng loại tọa độ thám hiểm (hang động, dược viên, mỏ, cổ mộ, di tích, đảo hoang, cấm địa)
function siteBonus() {
  const p = here(), K = PLACE_KINDS[p.kind];
  if (!K || !K.site || S.dead || S.battle || S.pending || Math.random() > K.siteP) return;
  const r = S.realm + 1, hurt = f => { const d = Math.floor(maxHp() * f); S.hp = Math.max(1, S.hp - d); return d; };
  const stone = (a, b) => { const v = stg(rnd(a, b) * r); S.stone += v; return v; }, qi = (a, b) => { const v = Math.floor(rnd(a, b) * r * Math.max(0.5, qiMul())); gain(v); return v; };
  switch (K.site) {
    case "hang": if (Math.random() < 0.5) dropHerb(); else log(`Trong ${p.name} có khoáng thạch và linh khí tụ lại: +${stone(30, 80)} linh thạch, +${qi(10, 30)} linh khí.`, "good"); break;
    case "dao": if (Math.random() < 0.5) dropHerb(); else log(`Trên ${p.name} nhặt được di vật của tu sĩ từng ghé qua: +${stone(40, 100)} linh thạch.`, "good"); break;
    case "duoc": { dropHerb(); if (Math.random() < 0.4) dropHerb(); break; }
    case "mo": log(`Đào được mạch linh thạch ở ${p.name}: +${stone(60, 160)} linh thạch.`, "gold"); if (Math.random() < 0.15) log(`Hầm mỏ sụp một góc, mất ${hurt(0.1)} khí huyết.`, "bad"); break;
    case "mo2": { const s1 = stone(40, 110), q1 = qi(30, 70); log(`Lục soát ${p.name}, thu được ${s1} linh thạch và ${q1} linh khí từ di vật cổ tu.`, "gold"); if (Math.random() < 0.3) log(`Cơ quan trong mộ phát động, mất ${hurt(0.15)} khí huyết.`, "bad"); break; }
    case "tich": log(`Lĩnh ngộ từ bích họa và trận văn ở ${p.name}: +${qi(50, 120)} linh khí.`, "gold"); if (Math.random() < 0.25) dropHerb(); break;
    case "cam": { const q1 = qi(100, 220), s1 = stone(80, 200); log(`Liều mình xông vào ${p.name}, thu được ${q1} linh khí và ${s1} linh thạch.`, "gold"); if (Math.random() < 0.4) log(`Sát khí cấm địa ập tới, trọng thương mất ${hurt(0.25)} khí huyết.`, "bad"); break; }
  }
}
function act(n) { if (!S.dead && !busy()) { ACTIONS[n](); save(); render(); } }
const libCost = () => 10 * (S.realm + 1) ** 2; // cống hiến mỗi lần nghiên cứu Tàng Kinh Các
