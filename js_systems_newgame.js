// Bắt đầu một đời tu tiên mới
function startGame() {
  S = createPlayer(P.origin, P.root, P.phys); ensureArts(); S.hp = maxHp(); startPlace(); // vị trí xuất phát + tông môn (js_systems_travel.js)
  $("log").innerHTML = ""; log(`Ngươi sinh ra ở ${S.home}${S.sectName ? `, ký danh tại ${S.sectName}` : ""}.`); log(`Ngươi xuất thân ${O().name}, mang ${RT().name} và ${PH().name}.`, "gold");
  if (PH().doom) log("Cô Tinh khắc lục thân: cả gia tộc bị diệt môn, ngươi mất hết gia sản và chỗ dựa.", "bad");
  save(); render();
}
