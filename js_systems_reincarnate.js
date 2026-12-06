// Luân hồi: chuyển thế sang kiếp mới (có thể bấm khi tọa hóa hoặc bất cứ lúc nào ở tab Cài đặt).
// Random lại toàn bộ Linh căn, Thể chất, Xuất thân, Chỉ số, giới tính; ĐỔI SEED => bản đồ, địa danh, tên NPC đều mới. Mỗi lần tăng vĩnh viễn 1% chỉ số / hiệu quả (S.lh).
function reincarnate() {
  if (!S.started) return;
  const prev = `${R().name} tầng ${S.layer}, tuổi ${S.age}`, lh = (S.lh || 0) + 1, kiep = (S.kiep || 1) + 1, nb = (S.nb || 0) + (organCount() >= 2 ? 1 : 0); // đủ cả hai món: NPC mạnh thêm 10% sau mỗi kiếp
  S.lh = lh;
  P = { origin: rnd(0, ORIGINS.length - 1), root: wpick(ROOTS), phys: wpick(PHYSIQUES), gender: Math.random() < 0.5 ? "nam" : "nu" };
  startGame({ lh, kiep, nb });
  S.gender = P.gender;
  log(`Kiếp trước: ${prev}.`);
  log(`Luân hồi chuyển thế! Kiếp thứ ${kiep}: ngươi là ${S.gender === "nu" ? "nữ" : "nam"} tu. Thần Hồn +${lh}% vĩnh viễn. Thế giới đã đổi thay.`, "gold");
  FLOAT.kind = null; TAB = "tu"; SUBI.map = 0;
  save(); render();
}
