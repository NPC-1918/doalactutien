// Luân hồi: khi tọa hóa, bấm "Luân hồi" để chuyển thế sang kiếp mới — random mọi thứ kể cả giới tính
function reincarnate() {
  if (!S.dead) return;
  const prev = `${R().name} tầng ${S.layer}, tọa hóa ở tuổi ${S.age}`, kiep = (S.kiep || 1) + 1;
  P = { origin: rnd(0, ORIGINS.length - 1), root: wpick(ROOTS), phys: wpick(PHYSIQUES), gender: Math.random() < 0.5 ? "nam" : "nu" };
  startGame();
  S.gender = P.gender; S.kiep = kiep;
  log(`Kiếp trước: ${prev}.`);
  log(`Luân hồi chuyển thế! Kiếp thứ ${kiep}: ngươi là ${S.gender === "nu" ? "nữ" : "nam"} tu.`, "gold");
  $("scene").hidden = true;
  save(); render();
}
