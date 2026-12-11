// Bảng chi tiết vật phẩm của Túi đồ.
// Bật lên như một tấm trượt từ đáy màn hình (điện thoại) hoặc hộp giữa màn hình (máy tính), nằm TRÊN cửa sổ nổi,
// nền đặc (không nhìn xuyên chữ bên dưới), có lớp tối phía sau, mô tả hiện đủ và cuộn được, nút bấm luôn ở đáy.
// Mỗi bảng có "chủ" (owner, hiện chỉ có "bag"). Bên vẽ (renderer) gọi ipopSync(owner, key, data) mỗi lần vẽ lại:
//   - data có → mở / cập nhật tại chỗ (không nháy lại hiệu ứng);  - data null → đóng nếu đang là chủ.
// Bấm ✕, bấm ra ngoài, hoặc phím Esc → đóng và gọi onClose của chủ để bỏ chọn ô.
const IPOP = { owner: null, key: null, want: null, onClose: null };
function ipopEl() {
  let el = document.getElementById("ipop");
  if (!el) { el = document.createElement("div"); el.id = "ipop"; el.hidden = true; document.body.appendChild(el); }
  return el;
}
// Gọi ngay trước khi vẽ lại sau khi người chơi bấm một ô: cho phép owner này mở bảng.
function ipopWant(owner) { IPOP.want = owner; }
function ipopSync(owner, key, data) {
  if (IPOP.owner !== owner && IPOP.want !== owner) return;
  if (IPOP.want === owner) IPOP.want = null;
  if (!key || !data) { if (IPOP.owner === owner) closeItemPop(true); return; }
  showItemPop(owner, key, data);
}
// data: { img, name, qty, tier, tag, sub, desc, rows:[[nhãn, giá trị, lớp]], note, btns:[{ label, cls, disabled, run }], onClose }
function showItemPop(owner, key, d) {
  const el = ipopEl(), fresh = el.hidden || IPOP.owner !== owner || IPOP.key !== key;
  const oldScroll = !fresh && el.querySelector(".ip-body") ? el.querySelector(".ip-body").scrollTop : 0;
  IPOP.owner = owner; IPOP.key = key; IPOP.onClose = d.onClose || null;
  const rows = (d.rows || []).filter(r => r && r[1] !== "" && r[1] != null);
  const body = (d.desc ? `<p class="ip-desc">${d.desc}</p>` : "") +
    (rows.length ? `<table class="ip-rows">${rows.map(([a, b, c]) => `<tr><th>${a}</th><td class="${c || ""}">${b}</td></tr>`).join("")}</table>` : "") +
    (d.note ? `<p class="ip-note">${d.note}</p>` : "");
  const btns = (d.btns || []);
  el.innerHTML = `<div class="ip-box${fresh ? " ip-in" : ""}" role="dialog" aria-modal="true" aria-label="${d.name}">
    <div class="ip-head">
      <div class="ip-ico gc t${d.tier || 0}"><span class="gc-t">${[...(d.name || "?")][0]}</span>${d.img || ""}${d.tag ? `<em class="gc-r">${d.tag}</em>` : ""}</div>
      <div class="ip-tt"><b>${d.name}${d.qty > 1 ? ` <span class="ip-q">×${d.qty}</span>` : ""}</b>${d.sub ? `<small>${d.sub}</small>` : ""}</div>
      <button class="ip-x" aria-label="Đóng">✕</button>
    </div>
    ${body ? `<div class="ip-body">${body}</div>` : ""}
    ${btns.length ? `<div class="ip-btns">${btns.map((b, i) => `<button data-ipb="${i}" class="${b.cls || ""}" ${b.disabled ? "disabled" : ""}>${b.label}</button>`).join("")}</div>` : ""}
  </div>`;
  el.hidden = false; document.body.classList.add("ipop-open");
  const nb = el.querySelector(".ip-body"); if (nb) nb.scrollTop = oldScroll;
  el.querySelector(".ip-x").onclick = () => closeItemPop();
  el.onclick = e => { if (e.target === el) closeItemPop(); };
  el.querySelectorAll("[data-ipb]").forEach(b => b.onclick = e => { e.stopPropagation(); const f = btns[+b.dataset.ipb]; if (f && f.run && !b.disabled) f.run(); });
  if (fresh) { const x = el.querySelector(".ip-x"); try { x.focus({ preventScroll: true }); } catch (_) {} }
}
// silent = true: đóng vì dữ liệu không còn (không gọi onClose để tránh vẽ lại vòng lặp)
function closeItemPop(silent) {
  const el = document.getElementById("ipop"); if (!el || el.hidden) { IPOP.owner = IPOP.key = null; return; }
  const cb = IPOP.onClose; IPOP.owner = IPOP.key = IPOP.onClose = null;
  el.hidden = true; el.innerHTML = ""; document.body.classList.remove("ipop-open");
  if (!silent && cb) cb();
}
document.addEventListener("keydown", e => { if (e.key === "Escape" && IPOP.owner) { e.stopPropagation(); closeItemPop(); } }, true);
