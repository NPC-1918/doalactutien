// Bắt đầu một đời tu tiên mới. carry: { lh, kiep } khi Luân hồi (giữ bonus vĩnh viễn); không có = tạo nhân vật mới hoàn toàn
function startGame(carry) {
  const c = carry || { lh: 0, kiep: 1 };
  S = createPlayer(P.origin, P.root, P.phys, P.race); S.avCol = P.avCol || 0; S.v2 = true; S.newLife = true; S.story = {}; S.lh = c.lh; S.kiep = c.kiep; S.nb = c.nb || 0; S.seed = newSeed(); S.wv = WORLD_VER; S.gong = S.gong || 0; S.gongEarned = 0; if (c.pets) S.pets = c.pets; // Ngự linh giữ qua Luân hồi
 
  ensureArts(); S.hp = maxHp(); startPlace(); // vị trí xuất phát + tông môn (js_systems_travel.js)
  if (S.sectId != null) { S.gong = ORIGINS[S.origin].gong || 0; S.gongEarned = S.gong; }
  S.gender = P.gender || "nam"; S.battle = null;
  $("log").innerHTML = ""; log(`${dateStr()}. Ngươi sinh ra ở ${S.home}${S.sectName ? `, ký danh tại ${S.sectName}` : ""}.`); log(`Ngươi thuộc ${RACE().name}, xuất thân ${O().name}, mang ${RT().name} và ${PH().name}.`, "gold");
  if (PH().doom) log("Cô Tinh khắc lục thân: cả gia tộc bị diệt môn, ngươi mất hết gia sản và chỗ dựa.", "bad");
  save(); render();
}
