// Cài đặt → Cài đặt: cỡ chữ, Luân hồi, sao lưu / nạp save, xóa save
const FONT_KEY = "tutienlo_font";
function applyFont() { let v = 17; try { v = +localStorage.getItem(FONT_KEY) || 17; } catch (e) {} document.documentElement.style.fontSize = ""; document.body.style.fontSize = v + "px"; return v; }
function setFont(d) { let v = applyFont() + d; v = Math.max(13, Math.min(22, v)); try { localStorage.setItem(FONT_KEY, v); } catch (e) {} applyFont(); renderSettings(); }
function renderSettings() {
  const el = $("settings"); if (!el) return;
  el.innerHTML = `<h4>Giao diện</h4><div class="grid2"><button data-fs="-1">Chữ nhỏ hơn (A-)</button><button data-fs="1">Chữ to hơn (A+)</button></div><div class="mini">Cỡ chữ hiện tại: ${applyFont()}px</div>
    <h4>Luân hồi</h4><div class="mini">Kiếp thứ ${S.kiep || 1} · đã luân hồi ${S.lh || 0} lần (+${S.lh || 0}% chỉ số / hiệu quả vĩnh viễn). Luân hồi sẽ random lại Linh căn, Thể chất, Xuất thân, giới tính, chỉ số, toàn bộ bản đồ, địa danh và tên NPC; thời gian trở về Năm ${START_YEAR}. Mỗi lần luân hồi +1% vĩnh viễn.</div>
    <button data-lh="1" ${S.battle ? "disabled" : ""}>Luân hồi${S.dead ? " (đã tọa hóa)" : " ngay"}<small>Bắt đầu kiếp ${(S.kiep || 1) + 1}</small></button>
    <h4>Dữ liệu</h4><div class="grid2"><button data-ex="1">Xuất save<small>Sao chép để lưu lại</small></button><button data-im="1">Nạp save<small>Dán nội dung đã xuất</small></button></div>
    <button class="ghost" data-wipe="1">Xóa save, tạo nhân vật mới từ đầu<small>Mất cả bonus Luân hồi</small></button>
    <div class="mini">Tu Tiên Lộ · bản V2</div>`;
  el.querySelectorAll("[data-fs]").forEach(b => b.onclick = () => setFont(+b.dataset.fs));
  el.querySelector("[data-lh]").onclick = () => { if (confirm(S.dead ? "Luân hồi sang kiếp mới?" : "Ngươi vẫn còn sống. Vẫn muốn Luân hồi ngay (bỏ nhân vật hiện tại, +1% vĩnh viễn)?")) reincarnate(); };
  el.querySelector("[data-ex]").onclick = () => showModal("Xuất save", `<textarea id="sv" readonly style="width:100%;height:40vh;font-size:.7rem">${btoa(unescape(encodeURIComponent(JSON.stringify(S))))}</textarea><button onclick="const t=$('sv');t.select();try{navigator.clipboard.writeText(t.value)}catch(e){document.execCommand('copy')}">Sao chép</button>`);
  el.querySelector("[data-im]").onclick = () => { showModal("Nạp save", `<textarea id="sv" style="width:100%;height:40vh;font-size:.7rem" placeholder="Dán nội dung save vào đây"></textarea><button id="svgo">Nạp</button>`); $("svgo").onclick = () => { try { const o = JSON.parse(decodeURIComponent(escape(atob($("sv").value.trim())))); if (!o.started) throw 0; S = o; MV.ready = false; $("worldmap").innerHTML = ""; save(); $("modal").hidden = true; render(); } catch (e) { alert("Nội dung save không hợp lệ."); } }; };
  el.querySelector("[data-wipe]").onclick = () => { if (!confirm("Xóa save hiện tại và tạo nhân vật mới? Mất cả bonus Luân hồi.")) return; wipe(); S = { started: false }; P = { origin: null, root: null, phys: null }; $("log").innerHTML = ""; MV.ready = false; $("worldmap").innerHTML = ""; FLOAT.kind = null; render(); };
}
