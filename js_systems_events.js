// Sự kiện ngẫu nhiên
function disaster() { // thiên tai (Nghịch Thiên Tội Huyết)
  if (Math.random() < 0.5) { const d = Math.floor(maxHp() * 0.25); S.hp = Math.max(1, S.hp - d); log(`Sét trời giáng xuống! Mất ${d} khí huyết.`, "bad"); }
  else { const l = Math.floor(S.stone * 0.2); S.stone -= l; log(`Động phủ sập đổ, mất ${l} linh thạch.`, "bad"); }
}
function curse(warded) { // Vong Hồn Nguyền Rủa
  if (warded || rnd(1, 100) <= thanHon() / 2 + tamRes() * 100) return log("Vong Hồn Nguyền Rủa ập tới, nhưng bị hóa giải.", "gold");
  const d = Math.floor(maxHp() * 0.15); S.hp = Math.max(1, S.hp - d); S.qi = Math.floor(S.qi * 0.9); S.ma += 5;
  log(`Vong Hồn Nguyền Rủa! Mất ${d} khí huyết, 10% linh khí, Ma Khí +5.`, "bad");
}
