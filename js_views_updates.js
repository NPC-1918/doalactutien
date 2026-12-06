// Nhật kí cập nhật: thông báo khi có bản mới + tab xem lại bản cũ (Nhật kí → Cập nhật). Dữ liệu: data_updates.js
const SEEN_KEY = "tutienlo_seenver";
const updHtml = u => `<div class="upd"><h4>Bản ${u.ver} · ${u.date}</h4><div class="mini"><b>${u.title}</b></div><ul>${u.items.map(t => `<li>${t}</li>`).join("")}</ul></div>`;
function renderUpdates() {
  const el = $("updates"); if (!el) return;
  el.innerHTML = `<h4>Nhật kí cập nhật</h4><div class="mini">Bản hiện tại: ${UPDATES[0].ver}. Bấm vào một bản để xem lại thông báo.</div>` +
    UPDATES.map((u, i) => `<button data-up="${i}">Bản ${u.ver} · ${u.date}<small>${u.title}</small></button>`).join("");
  el.querySelectorAll("[data-up]").forEach(b => b.onclick = () => showUpdate(+b.dataset.up));
}
function showUpdate(i) { const u = UPDATES[i]; showModal(`Cập nhật ${u.ver}`, `<div class="mini">${u.date} · ${u.title}</div><ul class="updl">${u.items.map(t => `<li>${t}</li>`).join("")}</ul>`); }
function checkUpdateNotice() { // gọi một lần khi mở game
  let seen = null; try { seen = localStorage.getItem(SEEN_KEY); } catch (e) {}
  if (seen === UPDATES[0].ver) return;
  showUpdate(0); try { log(`Cập nhật ${UPDATES[0].ver}: ${UPDATES[0].title}. (Nhật kí → Cập nhật để xem chi tiết)`, "gold"); } catch (e) {}
  try { localStorage.setItem(SEEN_KEY, UPDATES[0].ver); } catch (e) {}
}
