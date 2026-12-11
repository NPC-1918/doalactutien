// Túi đồ: đan dược + thảo dược + trang bị chưa mặc, hiện thành LƯỚI Ô NHỎ (7 cột, 30 ô) trong CỬA SỔ NỔI (js_views_float.js), mở từ bất cứ tab nào mà không đổi tab.
// Bấm một ô để xem chi tiết rồi dùng nút (Dùng / Trang bị / Tháo / Vứt). "Dọn túi" = chế độ chọn nhiều để vứt.
const BAGSEL = new Set(); let BAGMODE = false;
const BAG = { type: "all", tier: "all", sort: "def", sel: null };
function bagEntries() {
  const e = [];
  Object.keys(S.bag).filter(k => S.bag[k] > 0).forEach(k => {
    const [id, q] = k.split(":"), p = pillOf(id);
    e.push({ key: "p:" + k, kind: "p", raw: k, img: imgTag("pills", id, "gc-i"), name: p.name, qty: S.bag[k], tier: p.realm, qual: +q, title: `${p.name} · ${QUAL[+q].name}`,
      sub: `${p.group} · ${QUAL[+q].name} · +${Math.round(QUAL[+q].tox * px("toxMul"))} Đan Độc · cảnh giới ${REALMS[p.realm].name}`, desc: pillDesc(p) });
  });
  Object.keys(S.herbs).filter(id => S.herbs[id] > 0).forEach(id => {
    const h = herbOf(id); e.push({ key: "h:" + id, kind: "h", raw: id, img: imgTag("herbs", id, "gc-i"), name: h.name, qty: S.herbs[id], tier: h.realm || 0, title: h.name,
      sub: h.qua ? "Linh Quả · Thiên Tài Địa Bảo · bắt buộc để đột phá Độ Kiếp" : `Thảo dược ${h.type === "main" ? "chủ" : "phụ"} · dùng để luyện đan`, desc: "" });
  });
  S.gear.forEach(id => { const g = gearOf(id); e.push({ key: "g:" + id, kind: "g", raw: id, img: imgTag("equips", id, "gc-i"), name: g.name, qty: 1, tier: g.realm, title: g.name,
    sub: `${g.grade} · ${SLOTS.find(s => s.id === g.slot).name}${S.realm < g.realm ? ` · cần ${REALMS[g.realm].name}` : ""}`, desc: gearDesc(g) }); });
  return e;
}
const pillDesc = p => ({ qi: `Hồi ${Math.round(p.val * 100)}% linh khí cần để lên tầng`, hp: `Hồi ${Math.round(p.val * 100)}% khí huyết`, brk: `Tăng tỉ lệ đột phá lên ${REALMS[p.at + 1] ? REALMS[p.at + 1].name : "cảnh giới sau"}`, kiep: "Giảm thiệt hại Tâm Ma khi đột phá đại cảnh giới",
  bao: "Công +50% trong 3 trận, sau đó phản phệ", thanh: "Miễn Vong Hồn Nguyền Rủa vài lần Lịch luyện", can: "Căn Cốt tăng (tối đa 3 viên)", cold: "Áp chế hàn độc", nhan: "Dung nhan bất lão, giá cửa tiệm -10%", life: `Thọ nguyên +${p.val}`, soul: "Tăng Thần Hồn" }[p.fx] || "");
function bagFiltered(all) {
  let l = all.filter(x => (BAG.type === "all" || x.kind === BAG.type) && (BAG.tier === "all" || x.tier === +BAG.tier));
  if (BAG.sort === "name") l = l.slice().sort((a, b) => a.name.localeCompare(b.name, "vi"));
  else if (BAG.sort === "qty") l = l.slice().sort((a, b) => b.qty - a.qty);
  else if (BAG.sort === "tier") l = l.slice().sort((a, b) => b.tier - a.tier);
  return l;
}
function bagCanUse(x) {
  if (x.kind === "h") return false;
  if (x.kind === "p") return !(S.dead || S.toxin >= 100 || (S.battle && pillOf(x.raw.split(":")[0]).fx !== "hp"));
  return !S.dead;
}
const selOpt = (list, v) => list.map(([k, n]) => `<option value="${k}"${String(v) === String(k) ? " selected" : ""}>${n}</option>`).join("");
function floatBag() {
  const all = bagEntries(); [...BAGSEL].forEach(k => { if (!all.some(x => x.key === k)) BAGSEL.delete(k); });
  const list = bagFiltered(all).map(x => ({ ...x, pick: BAGMODE && BAGSEL.has(x.key) }));
  const w = wornEntries(), selKey = BAG.sel, selX = all.find(x => x.key === selKey), selW = w.find(v => v.key === selKey && v.g);
  if (selKey && !selX && !selW) BAG.sel = null;
  const typeOpts = [["all", "Tất cả loại"], ["p", "Đan dược"], ["h", "Thảo dược"], ["g", "Trang bị"]], tierOpts = [["all", "Tất cả bậc"], ...REALMS.map((r, i) => [i, r.name])];
  const sortOpts = [["def", "Sắp xếp"], ["name", "Theo tên"], ["qty", "Số lượng nhiều"], ["tier", "Bậc cao trước"]];
  // Chi tiết vật phẩm nay hiện trong BẢNG NỔI dùng chung (js_views_itempop.js), không chen vào cuối danh sách nữa.
  let detail = `<div class="mini">Bấm một ô túi hoặc ô trang bị để xem chi tiết và dùng. Muốn vứt nhiều đồ: bấm “Dọn túi”.</div>`;
  if (BAGMODE) detail = `<div class="mini">Chạm ô để chọn (vứt cả chồng).</div><div class="gdet-b"><button class="ghost" data-bg="all">Chọn tất cả</button><button data-bg="del" ${BAGSEL.size ? "" : "disabled"}>Vứt đã chọn (${BAGSEL.size})</button></div>`;
  const html = `<div class="wide gtop"><b>Túi đồ · ${all.length} / ${Math.max(BAG_CAP, all.length)} ô</b><button class="ghost" data-bg="mode">${BAGMODE ? "Xong" : "Dọn túi"}</button></div>
    <div class="wide gsel"><select data-bf="type">${selOpt(typeOpts, BAG.type)}</select><select data-bf="tier">${selOpt(tierOpts, BAG.tier)}</select><select data-bf="sort" class="wide2">${selOpt(sortOpts, BAG.sort)}</select></div>
    <div class="wide mini">Linh thạch ${S.stone} · Đan Độc ${S.toxin}%${S.toxin > 50 ? " — đan yếu một nửa" : ""}${S.toxin >= 100 ? " — cấm dùng đan!" : ""}</div>
    <div class="wide"><div class="gh">Trang bị</div>${wornHtml(BAG.sel)}</div>
    <div class="wide">${all.length ? gridHtml(list, BAGMODE ? null : BAG.sel, BAG_CAP) : gridHtml([], null, BAG_CAP)}${all.length ? "" : `<div class="mini">Túi trống. Mua đồ ở cửa tiệm (Lịch luyện → Khám phá → Vào phố) hoặc tự luyện.</div>`}</div>
    <div class="wide gdetail">${detail}</div>`;
  return { title: "Túi đồ", html, bind: el => {
    el.querySelectorAll("[data-bf]").forEach(s => s.onchange = () => { BAG[s.dataset.bf] = s.value; renderFloat(); });
    el.querySelectorAll("[data-gk]").forEach(b => b.onclick = () => {
      const k = b.dataset.gk;
      if (BAGMODE && !k.startsWith("w:")) { BAGSEL.has(k) ? BAGSEL.delete(k) : BAGSEL.add(k); return renderFloat(); }
      ipopWant("bag"); BAG.sel = k; renderFloat();
    });
    el.querySelectorAll("[data-bg]").forEach(b => b.onclick = () => {
      const k = b.dataset.bg;
      if (k === "mode") { BAGMODE = !BAGMODE; BAGSEL.clear(); renderFloat(); }
      else if (k === "all") { list.forEach(x => BAGSEL.add(x.key)); renderFloat(); }
      else if (k === "del" && BAGSEL.size && confirm(`Vứt ${BAGSEL.size} loại vật phẩm đã chọn? (vứt cả chồng, không lấy lại được)`)) { const ks = [...BAGSEL]; BAGSEL.clear(); BAGMODE = false; discardItems(ks); }
    });
    ipopSync("bag", BAGMODE ? null : BAG.sel, BAGMODE ? null : bagPopData(selX, selW));
  } };
}
// Dữ liệu bảng nổi cho ô đang chọn trong Túi đồ (selX: đồ trong túi · selW: đồ đang mặc)
function bagPopData(x, w) {
  const onClose = () => { BAG.sel = null; renderFloat(); };
  if (x) {
    const kindName = { p: "Đan dược", h: "Thảo dược", g: "Trang bị" }[x.kind];
    const useBtn = x.kind === "p" ? { label: "Dùng", cls: "go", disabled: !bagCanUse(x), run: () => { if (x.qty <= 1) BAG.sel = null; usePill(x.raw); } }
      : x.kind === "g" ? { label: "Trang bị", cls: "go", disabled: !bagCanUse(x), run: () => { BAG.sel = null; equipItem(x.raw); } }
      : { label: "Dùng khi luyện đan", cls: "go", disabled: true };
    return { img: x.img, name: x.name, qty: x.qty, tier: x.tier, tag: TIER_TAG[x.tier || 0], sub: x.sub, desc: x.desc,
      rows: [["Loại", kindName], ["Cảnh giới", (REALMS[x.tier] || REALMS[0]).name], ["Số lượng", x.qty]],
      note: x.kind === "p" && !bagCanUse(x) ? (S.toxin >= 100 ? "Đan Độc đã đầy — chưa dùng được đan." : S.battle ? "Đang giao chiến: chỉ dùng được đan hồi khí huyết." : "") : "",
      btns: [useBtn, { label: `Vứt${x.qty > 1 ? " cả chồng" : ""}`, cls: "ghost", run: () => {
        if (!confirm(`Vứt ${x.name}${x.qty > 1 ? " (cả chồng)" : ""}? Không lấy lại được.`)) return;
        BAG.sel = null; BAGSEL.delete(x.key); discardItems([x.key]); } }], onClose };
  }
  if (w) {
    const g = w.g;
    return { img: w.img, name: g.name, tier: g.realm, tag: TIER_TAG[g.realm || 0], sub: `${g.grade} · ${w.slot.name} · đang mặc`, desc: gearDesc(g),
      rows: [["Cảnh giới", REALMS[g.realm].name], ["Ô", w.slot.name]],
      btns: [{ label: "Tháo xuống", cls: "go", disabled: S.dead, run: () => { BAG.sel = null; unequip(w.slot.id); } }], onClose };
  }
  return null;
}
