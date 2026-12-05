// Hiệu ứng: nền đổi theo hoạt động + màn hình đột phá đại cảnh giới
// Ảnh: bg_hangdong.jpg (tu luyện) · bg_chientruong.jpg (giao chiến) · bg_luyendan.jpg (lò đan) · bg_tongmon.jpg (công pháp / tạo nhân vật) · img_dotpha.jpg
function updateBg() {
  let bg = "hangdong";
  if (!S.started) bg = "tongmon";
  else if (TAB === "dan") bg = "luyendan";
  else if (TAB === "cp") bg = "tongmon";
  else if (TAB === "tu" && !$("scene").hidden) bg = "chientruong";
  document.body.dataset.bg = bg;
}
function showBreak(name) { // gọi khi đột phá đại cảnh giới thành công
  const o = document.createElement("div"); o.className = "breakfx";
  o.innerHTML = `<div class="bimg"></div><div class="flash"></div><div class="btxt"><small>Đột phá</small><b>${name}</b></div><div class="tap">Chạm để tiếp tục</div>`;
  const close = () => { o.classList.add("out"); setTimeout(() => o.remove(), 600); };
  o.onclick = close; document.body.appendChild(o); setTimeout(close, 4500);
}
