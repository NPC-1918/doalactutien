// Túi đồ: đan dược + thảo dược + trang bị chưa mặc. Hiện trong CỬA SỔ NỔI (js_views_float.js), mở từ bất cứ tab nào mà không đổi tab. Có chế độ chọn nhiều để vứt.
const BAGSEL = new Set(); let BAGMODE = false, BAGTAB = "all";
function bagEntries() {
  const e = [];
  Object.keys(S.bag).filter(k => S.bag[k] > 0).forEach(k => {
    const [id, q] = k.split(":"), p = pillOf(id);
    e.push({ key: "p:" + k, kind: "p", raw: k, img: imgTag("pills", id), name: `${p.name} ×${S.bag[k]}`, sub: `${QUAL[+q].name} · ${p.group} · +${Math.round(QUAL[+q].tox * px("toxMul"))} Đan Độc` });
  });
  Object.keys(S.herbs).filter(id => S.herbs[id] > 0).forEach(id => {
    const h = herbOf(id); e.push({ key: "h:" + id, kind: "h", raw: id, img: imgTag("herbs", id), name: `${h.name} ×${S.herbs[id]}`, sub: `Thảo dược ${h.type === "main" ? "chủ" : "phụ"} · dùng để luyện đan` });
  });
  S.gear.forEach(id => { const g = gearOf(id); e.push({ key: "g:" + id, kind: "g", raw: id, img: imgTag("equips", id), name: g.name, sub: `${g.grade} · ${SLOTS.find(s => s.id === g.slot).name} · ${gearDesc(g)}${S.realm < g.realm ? ` · cần ${REALMS[g.realm].name}` : " · bấm để trang bị"}` }); });
  return e;
}
function floatBag() {
  const all = bagEntries(); [...BAGSEL].forEach(k => { if (!all.some(x => x.key === k)) BAGSEL.delete(k); });
  const tabs = [["all", "Tất cả"], ["p", "Đan dược"], ["h", "Thảo dược"], ["g", "Trang bị"]], list = BAGTAB === "all" ? all : all.filter(x => x.kind === BAGTAB);
  const ctl = all.length ? (BAGMODE
    ? `<button data-bg="all" class="ghost">Chọn tất cả</button><button data-bg="del" ${BAGSEL.size ? "" : "disabled"}>Vứt đã chọn (${BAGSEL.size})</button><button data-bg="mode" class="ghost wide">Xong</button>`
    : `<button data-bg="mode" class="ghost wide">Chọn nhiều để vứt</button>`) : "";
  const html = `<div class="mini wide">Linh thạch ${S.stone} · Đan Độc ${S.toxin}%${S.toxin > 50 ? " — đan yếu một nửa" : ""}${S.toxin >= 100 ? " — cấm dùng đan!" : ""}${BAGMODE ? " · Chạm vật phẩm để chọn (vứt cả chồng)" : ""}</div>` + ctl +
    (list.length ? list.map(x => `<button data-bk="${x.key}" class="${BAGSEL.has(x.key) ? "picked" : ""}" ${!BAGMODE && (x.kind === "h" || (x.kind === "p" && (S.dead || S.toxin >= 100 || S.battle && pillOf(x.raw.split(":")[0]).fx !== "hp")) || (x.kind === "g" && S.dead)) ? "disabled" : ""}>${x.img}${BAGMODE ? (BAGSEL.has(x.key) ? "☑ " : "☐ ") : ""}${x.name}<small>${x.sub}</small></button>`).join("")
      : `<div class="mini wide">Túi trống. Mua đồ ở cửa tiệm (Vào phố trên bản đồ) hoặc tự luyện.</div>`);
  return { title: "Túi đồ", tabs: `<div class="fl-tabs">${tabs.map(([k, n]) => `<button data-bt="${k}" class="${BAGTAB === k ? "on" : ""}">${n}</button>`).join("")}</div>`, html, bind: el => {
    el.querySelectorAll("[data-bt]").forEach(b => b.onclick = () => { BAGTAB = b.dataset.bt; renderFloat(); });
    el.querySelectorAll("[data-bk]").forEach(b => b.onclick = () => {
      const x = all.find(v => v.key === b.dataset.bk); if (!x) return;
      if (BAGMODE) { BAGSEL.has(x.key) ? BAGSEL.delete(x.key) : BAGSEL.add(x.key); return renderFloat(); }
      if (x.kind === "p") usePill(x.raw); else if (x.kind === "g") equipItem(x.raw);
    });
    el.querySelectorAll("[data-bg]").forEach(b => b.onclick = () => {
      const k = b.dataset.bg;
      if (k === "mode") { BAGMODE = !BAGMODE; BAGSEL.clear(); renderFloat(); }
      else if (k === "all") { list.forEach(x => BAGSEL.add(x.key)); renderFloat(); }
      else if (k === "del" && BAGSEL.size && confirm(`Vứt ${BAGSEL.size} loại vật phẩm đã chọn? (vứt cả chồng, không lấy lại được)`)) { const ks = [...BAGSEL]; BAGSEL.clear(); BAGMODE = false; discardItems(ks); }
    });
  } };
}
