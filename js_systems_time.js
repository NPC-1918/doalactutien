// Thời gian trôi, linh khí, thọ nguyên
function gain(q) { S.qi += Math.max(0, Math.floor(q)); }
function tick(years) {
  if (S.dead) return;
  S.age += years;
  if (PH().cold) { // Cửu Âm Tuyệt Mạch: hàn độc phát tác nếu không áp chế
    const free = Math.max(0, years - S.suppress); S.suppress = Math.max(0, S.suppress - years);
    if (free > 0) { const d = Math.floor(maxHp() * 0.08 * free); S.hp = Math.max(1, S.hp - d); log(`Hàn độc phát tác! Mất ${d} khí huyết.`, "bad"); }
  }
  if (S.age >= maxLife()) {
    S.dead = true; S.age = maxLife();
    log(`Thọ nguyên cạn kiệt. Ngươi tọa hóa ở tuổi ${S.age}, cảnh giới ${R().name} tầng ${S.layer}. Bấm "Chuyển sinh" để bắt đầu kiếp mới.`, "bad");
  }
}
