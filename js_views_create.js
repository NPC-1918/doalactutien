// Màn hình tạo nhân vật: chọn xuất thân → xem thiên mệnh (linh căn, thể chất) → nhập đạo
function renderCreate() {
  const o = ORIGINS.map((x, i) => `<button class="opt${P.origin === i ? " sel" : ""}" data-o="${i}">${imgTag("origins", x.name)}${x.name}<small>${x.desc}</small></button>`).join("");
  const fate = P.root ? `<div class="fate">${imgTag("roots", P.root.name)}<b>${P.root.name}</b><br><small>${P.root.desc}</small></div>
    <div class="fate">${imgTag("physiques", P.phys.name)}<b>${P.phys.name}</b><br><small>${P.phys.desc}</small></div>` : "";
  const g = P.gender || "nam", gb = (k, t) => `<button class="opt${g === k ? " sel" : ""}" data-g="${k}"><img class="ico" src="char_${k}.jpg" alt="" onerror="this.remove()">${t}</button>`;
  $("create").innerHTML = `<h2>Giới tính</h2><div class="grid2">${gb("nam", "Nam tu")}${gb("nu", "Nữ tu")}</div><h2>1. Chọn xuất thân</h2>${o}
    <h2>2. Thiên mệnh</h2>${fate}
    <div class="grid2"><button id="rollBtn" ${P.origin == null ? "disabled" : ""}>${P.root ? "Nghịch thiên cải mệnh" : "Xem thiên mệnh"}<small>Ngẫu nhiên linh căn & thể chất</small></button>
    <button id="goBtn" ${P.origin == null || !P.root ? "disabled" : ""}>Nhập đạo<small>Bắt đầu tu tiên</small></button></div>`;
  document.querySelectorAll("[data-o]").forEach(el => el.onclick = () => { P.origin = +el.dataset.o; renderCreate(); });
  $("rollBtn").onclick = () => { P.root = wpick(ROOTS); P.phys = wpick(PHYSIQUES); renderCreate(); };
  document.querySelectorAll("[data-g]").forEach(el => el.onclick = () => { P.gender = el.dataset.g; renderCreate(); });
  $("goBtn").onclick = () => { MV.ready = false; if ($("worldmap")) $("worldmap").innerHTML = ""; startGame(); };
}
