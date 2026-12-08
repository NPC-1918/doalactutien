// Hiệu ứng: nền đổi theo hoạt động + màn hình đột phá đại cảnh giới
// Ảnh: bg_tuluyen.jpg (tab Tu hành) · bg_lichluyen.jpg (tab Lịch luyện) ·bg_hangdong.jpg (các tab còn lại) · bg_chientruong.jpg (giao chiến) · bg_luyendan.jpg (lò đan) · bg_tongmon.jpg (công pháp / tạo nhân vật) · img_dotpha.jpg
function updateBg() {
  let bg = "hangdong";
  if (!S.started) bg = "tongmon";
  else if (TAB === "dan") bg = "luyendan";
  else if (TAB === "tk" || TAB === "tong") bg = "tongmon";
  else if (TAB === "map") bg = "lichluyen";
  else if (S.battle) bg = "chientruong";
  else if (TAB === "tu") bg = "tuluyen";
  document.body.dataset.bg = bg;
}
function showBreak(name) { // gọi khi đột phá đại cảnh giới thành công
  const o = document.createElement("div"); o.className = "breakfx";
  o.innerHTML = `<div class="bimg"></div><div class="flash"></div><div class="btxt"><small>Đột phá</small><b>${name}</b></div><div class="tap">Chạm để tiếp tục</div>`;
  const close = () => { o.classList.add("out"); setTimeout(() => o.remove(), 600); };
  o.onclick = close; document.body.appendChild(o); setTimeout(close, 4500);
}

// Video đột phá (danh sách ở data_videos.js, file để ngay thư mục gốc). Phát xong (hoặc chạm để bỏ qua / lỗi) mới gọi done() → màn "Đột phá" như cũ.
function showBreakVideo(src, done) {
  let ended = false; const o = document.createElement("div"); o.className = "breakvid";
  const v = document.createElement("video"); v.src = src; v.playsInline = true; v.setAttribute("playsinline", ""); v.preload = "auto";
  const skip = document.createElement("div"); skip.className = "skip"; skip.textContent = "Chạm để bỏ qua";
  const finish = () => { if (ended) return; ended = true; try { v.pause(); } catch (e) {} o.classList.add("out"); setTimeout(() => o.remove(), 400); done && done(); };
  v.onended = finish; v.onerror = finish; o.onclick = finish;
  o.appendChild(v); o.appendChild(skip); document.body.appendChild(o);
  const pr = v.play(); // trình duyệt chặn phát có tiếng → thử lại tắt tiếng
  if (pr && pr.catch) pr.catch(() => { v.muted = true; const p2 = v.play(); if (p2 && p2.catch) p2.catch(finish); });
  setTimeout(finish, 20000); // chốt an toàn
}
