// Khởi động game
$("reset").onclick = () => {
  if (S.started && !S.dead && !confirm("Chuyển sinh sẽ xóa toàn bộ tiến trình hiện tại. Tiếp tục?")) return;
  wipe(); S = { started: false }; P = { origin: null, root: null, phys: null }; $("log").innerHTML = ""; $("scene").hidden = true; render();
};
if (S.started) log(`Tiếp tục con đường tu tiên: ${R().name} tầng ${S.layer}, ${S.age} tuổi.`, "gold");
render();
