// Các hành động của người chơi
const ACTIONS = {
  train() { const g = Math.max(1, Math.floor(rnd(6, 12) * (S.realm + 1) * 2 * qiMul())); gain(g); tick(1); log(`Tu luyện một năm, thu được ${g} linh khí.`); practiceMain(0.35, 1); },
  retreat() { retreatYears(5); },
  library() { // Nghiên cứu Tàng Kinh Các (tab Tàng Kinh Các): tốn cống hiến, đổi lấy linh khí
    const c = libCost(); S.gong -= c; const g = Math.floor(rnd(50, 80) * (S.realm + 1) * Math.max(0.5, qiMul()) * px("ngo")) * (S.realm + 1); gain(g); tick(1); log(`Nghiên cứu Tàng Kinh Các, lĩnh ngộ ${g} linh khí.`, "good"); },
  spring() { S.stone -= springCost(); S.toxin = Math.max(0, S.toxin - 30); S.can += 1; tick(1); log("Ngâm Linh Tuyền: Đan Độc -30, Căn Cốt +1.", "good"); },
  devour() {
    const m = S.corpse; S.corpse = null;
    const q = Math.floor(m.loot * 4 * Math.max(0.5, qiMul())), h = Math.max(1, Math.floor(m.hp / 20));
    gain(q); S.hpBonus += h; S.hp = Math.min(maxHp(), S.hp + h); S.ma += 10;
    log(`Thôn Phệ ${m.name}: +${q} linh khí, +${h} khí huyết tối đa, Ma Khí +10.`, "gold");
  },
  explore() {
    tick(1); if (S.dead) return;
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
      const q = Math.floor(e.qi * (S.realm + 1) * k * Math.max(0.5, qiMul()) * px("ngo")), st = e.stone * (S.realm + 1) * k;
      gain(q); S.stone += st;
      if (e.hurt) S.hp = Math.max(1, S.hp - Math.floor(maxHp() * e.hurt));
      log(`${lucky ? "Khí vận gia thân! " : ""}${e.text}${q ? ` (+${q} linh khí)` : ""}${st ? ` (+${st} linh thạch)` : ""}`, "gold");
    }
  },
  rest() {
    S.hp = PH().noPill ? Math.min(maxHp(), S.hp + Math.floor(maxHp() / 2)) : maxHp(); S.toxin = Math.max(0, S.toxin - 10); tick(1);
    log(PH().noPill ? "Điều tức một năm, hồi một nửa khí huyết, Đan Độc -10." : "Điều tức một năm, khí huyết đầy đủ, Đan Độc -10.");
  },
  breakthrough() {
    const trucCo = S.realm === 1 && S.layer === 9, realmUp = S.layer === R().layers;
    if (realmUp && S.realm >= 2 && !S.daoAsked) return askDao(); // Đạo Tâm Vấn Đáp trước Thiên Kiếp
    let chance = Math.max(0.3, 0.9 - S.realm * 0.1 - S.layer * 0.02) + S.van * 0.001 + thuc() * 0.002 + (trucCo ? RT().brk : 0) - S.ma * 0.002 - (S.toxin >= 100 ? 0.3 : 0) + (S.tam || 0) * 0.001; // Đan Độc đầy: dễ Tẩu Hỏa Nhập Ma
    const b = S.buff.brk;
    if (b && realmUp && b.at === S.realm) { chance += b.v; delete S.buff.brk; }
    chance = Math.min(0.97, Math.max(0.05, chance));
    let cut = 0; if (realmUp) { chance = 1 - Math.min(0.95, (1 - chance) * px("kiep")); cut = Math.min(0.9, (S.buff.kiep || 0) + (S.buff.daoCut || 0)); delete S.buff.kiep; }
    delete S.buff.daoCut; const daoWin = S.buff.daoWin; delete S.buff.daoWin;
    S.qi -= need(); S.stone -= stoneCost();
    if (Math.random() < chance) {
      if (!realmUp) { S.layer++; log(`Đột phá thành công! Đạt ${R().name} tầng ${S.layer}.`, "good"); }
      else { S.realm++; S.layer = 1; S.thuc += 3 * S.realm; log(`Thiên địa dị tượng! Ngươi bước vào cảnh giới ${R().name}!`, "gold"); if (daoWin) nghichThienWin(); showBreak(R().name); }
      S.hp = maxHp(); tick(1);
    } else {
      S.hp = Math.max(1, Math.floor(S.hp * (1 - 0.5 * PH().tam * (1 - cut)))); S.qi = Math.floor(S.qi * 0.5);
      log("Đột phá thất bại, Tâm Ma xâm nhập, mất nửa linh khí và 3 năm thọ nguyên.", "bad"); tick(3);
    }
  },
};
function act(n) { if (!S.dead && !busy()) { ACTIONS[n](); save(); render(); } }
const libCost = () => 10 * (S.realm + 1) ** 2; // cống hiến mỗi lần nghiên cứu Tàng Kinh Các
