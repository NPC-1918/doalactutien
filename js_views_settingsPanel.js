// Cài đặt → Cài đặt: cỡ chữ, Luân hồi, sao lưu / nạp save, xóa save
const FONT_KEY = "tutienlo_font";
function applyFont() { let v = 17; try { v = +localStorage.getItem(FONT_KEY) || 17; } catch (e) {} document.documentElement.style.fontSize = ""; document.body.style.fontSize = v + "px"; return v; }
function setFont(d) { let v = applyFont() + d; v = Math.max(13, Math.min(22, v)); try { localStorage.setItem(FONT_KEY, v); } catch (e) {} applyFont(); renderSettings(); }
function renderSettings() {
  const el = $("settings"); if (!el) return;
  el.innerHTML = `<h4>Giao diện</h4><div class="grid2"><button data-fs="-1">Chữ nhỏ hơn (A-)</button><button data-fs="1">Chữ to hơn (A+)</button></div><div class="mini">Cỡ chữ hiện tại: ${applyFont()}px</div>
    <h4>Luân hồi</h4><div class="mini">Kiếp thứ ${S.kiep || 1} · Đạo Duyên cấp ${S.lh || 0}/${DD_MAX_LV} (Thần Hồn +${S.lh || 0}% vĩnh viễn, tối đa +${DD_MAX_LV}%). Luân hồi sẽ random lại Linh căn, Thể chất, Xuất thân, giới tính, chỉ số, toàn bộ bản đồ, địa danh và tên NPC; thời gian trở về Năm ${START_YEAR}. Đạo Duyên tính theo cảnh giới cao nhất đã đạt, chỉ phần vượt kỷ lục cũ được tính đủ.</div>
    <h4>Đặc quyền Đạo Duyên</h4><div class="mini">Duyên Điểm hiện có: <b>${dpOf().toFixed(1)}</b> (nhận thêm mỗi lần Luân hồi). Mua một lần, dùng vĩnh viễn cho mọi kiếp sau.</div>${perkHtml()}
    <button data-lh="1" ${S.battle ? "disabled" : ""}>Luân hồi${S.dead ? " (đã tọa hóa)" : " ngay"}<small>Bắt đầu kiếp ${(S.kiep || 1) + 1}</small></button>
    <h4>Dữ liệu</h4><div class="grid2"><button data-ex="1">Xuất save<small>Sao chép để lưu lại</small></button><button data-im="1">Nạp save<small>Dán nội dung đã xuất</small></button></div>
    <button class="ghost" data-wipe="1">Xóa save, tạo nhân vật mới từ đầu<small>Mất cả bonus Luân hồi</small></button>
    <div class="mini">Tu Tiên Lộ · bản V2 · cập nhật ${UPDATES[0].ver}</div>`;
  el.querySelectorAll("[data-fs]").forEach(b => b.onclick = () => setFont(+b.dataset.fs));
  el.querySelectorAll("[data-pk]").forEach(b => b.onclick = () => buyPerk(b.dataset.pk));
  el.querySelector("[data-lh]").onclick = () => { if (confirm(S.dead ? "Luân hồi sang kiếp mới?" : "Ngươi vẫn còn sống. Vẫn muốn Luân hồi ngay (bỏ nhân vật hiện tại; Đạo Duyên chỉ tính theo cảnh giới đã đạt)?")) reincarnate(); };
  el.querySelector("[data-ex]").onclick = () => showModal("Xuất save", `<textarea id="sv" readonly style="width:100%;height:40vh;font-size:.7rem">${btoa(unescape(encodeURIComponent(JSON.stringify(S))))}</textarea><button onclick="const t=$('sv');t.select();try{navigator.clipboard.writeText(t.value)}catch(e){document.execCommand('copy')}">Sao chép</button>`);
  el.querySelector("[data-im]").onclick = () => { showModal("Nạp save", `<textarea id="sv" style="width:100%;height:40vh;font-size:.7rem" placeholder="Dán nội dung save vào đây"></textarea><button id="svgo">Nạp</button>`); $("svgo").onclick = () => { try { const o = JSON.parse(decodeURIComponent(escape(atob($("sv").value.trim())))); if (!o.started) throw 0; S = o; save(); $("modal").hidden = true; render(); } catch (e) { alert("Nội dung save không hợp lệ."); } }; };
  el.querySelector("[data-wipe]").onclick = () => { if (!confirm("Xóa save hiện tại và tạo nhân vật mới? Mất cả bonus Luân hồi.")) return; wipe(); S = { started: false }; P = { origin: null, root: null, phys: null }; $("log").innerHTML = ""; FLOAT.kind = null; render(); };
}
