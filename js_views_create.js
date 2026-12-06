// Màn hình tạo nhân vật: chọn xuất thân → xem thiên mệnh (linh căn, thể chất) → nhập đạo
// Màn hình tạo nhân vật (luôn ngẫu nhiên hoàn toàn): xuất thân, giới tính, linh căn, thể chất do trời định — KHÔNG được chọn hay trắc lại, ở mọi lần (kể cả sau khi xóa save). Luân hồi cũng random (js_systems_reincarnate.js).
function renderCreate() {
  if (!P.root) P = { origin: rnd(0, ORIGINS.length - 1), root: wpick(ROOTS), phys: wpick(PHYSIQUES), gender: Math.random() < 0.5 ? "nam" : "nu" };
  const x = ORIGINS[P.origin];
  $("create").innerHTML = `<h2>Thiên mệnh đã định</h2><div class="mini">Xuất thân, linh căn, thể chất do trời định: không thể chọn hay trắc lại.</div>
    <div class="fate"><b>${P.gender === "nu" ? "Nữ tu" : "Nam tu"}</b> · xuất thân <b>${x.name}</b><br><small>${x.desc}</small></div>
    <div class="fate">${imgTag("roots", P.root.name)}<b>${P.root.name}</b><br><small>${P.root.desc}</small></div>
    <div class="fate">${imgTag("physiques", P.phys.name)}<b>${P.phys.name}</b><br><small>${P.phys.desc}</small></div>
    <button id="goBtn">Nhập đạo<small>Bắt đầu tu tiên</small></button>`;
  $("goBtn").onclick = () => { startGame(); };
}
