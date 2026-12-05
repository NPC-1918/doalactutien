// Túi đồ hợp nhất: đan dược + thảo dược + trang bị chưa mặc. Có chế độ chọn nhiều để vứt.
const BAGSEL = new Set(); let BAGMODE = false;
function bagEntries() {
  const e = [];
  Object.keys(S.bag).filter(k => S.bag[k] > 0).forEach(k => {
    const [id, q] = k.split(":"), p = pillOf(id);
    e.push({ key: "p:" + k, kind: "p", raw: k, img: imgTag("pills", id), name: `${p.name} ×${S.bag[k]}`, sub: `${QUAL[+q].name} · ${p.group} · +${Math.round(QUAL[+q].tox * px("toxMul"))} Đan Độc` });
  });
  Object.keys(S.herbs).filter(id => S.herbs[id] > 0).forEach(id => {
    const h = herbOf(id); e.push({ key: "h:" + id, kind: "h", raw: id, img: imgTag("herbs", id), name: `${h.name} ×${S.herbs[id]}`, sub: `Thảo dược ${h.type === "main" ? "chủ" : "phụ"} · dùng để luyện đan` });
  });
  S.gear.forEach(id => { const g = gearOf(id); e.push({ key: "g:" + id, kind: "g", raw: id, img: imgTag("equips", id), name: g.name, sub: `${SLOTS.find(s => s.id === g.slot).name} · ${gearDesc(g)} · bấm để trang bị` }); });
  return e;
}
function renderBag() {
  const list = bagEntries(); [...BAGSEL].forEach(k => { if (!list.some(x => x.key === k)) BAGSEL.delete(k); });
  const ctl = list.length ? (BAGMODE
    ? `<button data-bg="all" class="ghost">Chọn tất cả</button><button data-bg="del" ${BAGSEL.size ? "" : "disabled"}>Vứt đã chọn (${BAGSEL.size})</button><button data-bg="mode" class="ghost" style="grid-column:1/-1">Xong</button>`
    : `<button data-bg="mode" class="ghost" style="grid-column:1/-1">Chọn nhiều để vứt</button>`) : "";
  $("bag").innerHTML = `<h3 class="sk-h">Túi đồ</h3><div class="mini" style="grid-column:1/-1">Đan Độc ${S.toxin}%${S.toxin > 50 ? " — đan yếu một nửa" : ""}${S.toxin >= 100 ? " — cấm dùng đan!" : ""}${BAGMODE ? " · Chạm vật phẩm để chọn (vứt cả chồng)" : ""}</div>` + ctl +
    (list.length ? list.map(x => `<button data-bk="${x.key}" class="${BAGSEL.has(x.key) ? "picked" : ""}" ${!BAGMODE && (x.kind === "h" || (x.kind === "p" && (S.dead || S.toxin >= 100)) || (x.kind === "g" && S.dead)) ? "disabled" : ""}>${x.img}${BAGMODE ? (BAGSEL.has(x.key) ? "☑ " : "☐ ") : ""}${x.name}<small>${x.sub}</small></button>`).join("")
      : `<div class="mini" style="grid-column:1/-1">Túi trống. Mua đồ ở Tiệm hoặc tự luyện.</div>`);
  $("bag").querySelectorAll("[data-bk]").forEach(el => el.onclick = () => {
    const x = list.find(v => v.key === el.dataset.bk); if (!x) return;
    if (BAGMODE) { BAGSEL.has(x.key) ? BAGSEL.delete(x.key) : BAGSEL.add(x.key); return renderBag(); }
    if (x.kind === "p") usePill(x.raw); else if (x.kind === "g") equipItem(x.raw);
  });
  $("bag").querySelectorAll("[data-bg]").forEach(el => el.onclick = () => {
    const k = el.dataset.bg;
    if (k === "mode") { BAGMODE = !BAGMODE; BAGSEL.clear(); renderBag(); }
    else if (k === "all") { list.forEach(x => BAGSEL.add(x.key)); renderBag(); }
    else if (k === "del" && BAGSEL.size && confirm(`Vứt ${BAGSEL.size} loại vật phẩm đã chọn? (vứt cả chồng, không lấy lại được)`)) { const ks = [...BAGSEL]; BAGSEL.clear(); BAGMODE = false; discardItems(ks); }
  });
}
