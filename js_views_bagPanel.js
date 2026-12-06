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
  bao: "Công +50% trong 3 trận, sau đó phản phệ", thanh: "Miễn Vong Hồn Nguyền Rủa vài lần Lịch luyện", can: "Căn Cốt tăng (tối đa 3 viên)", cold: "Áp chế hàn độc", nhan: "Dung nhan bất lão, giá cửa tiệm -10%", life: `Thọ nguyên +${p.val}` }[p.fx] || "");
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
  let detail = `<div class="mini">Bấm một ô túi hoặc ô trang bị để xem rồi dùng nút. Muốn vứt nhiều đồ: bấm “Dọn túi”.</div>`;
  if (!BAGMODE && selX) {
    const x = selX;
    detail = `<div class="gdet"><div class="gdet-i">${x.img}</div><div class="gdet-t"><b>${x.name}${x.qty > 1 ? ` ×${x.qty}` : ""}</b><small>${x.sub}</small>${x.desc ? `<small>${x.desc}</small>` : ""}</div></div><div class="gdet-b">` +
      (x.kind === "p" ? `<button class="go" data-ga="use" ${bagCanUse(x) ? "" : "disabled"}>Dùng</button>` : x.kind === "g" ? `<button class="go" data-ga="use" ${bagCanUse(x) ? "" : "disabled"}>Trang bị</button>` : `<button class="go" disabled>Dùng khi luyện đan</button>`) +
      `<button class="ghost" data-ga="del1">Vứt${x.qty > 1 ? " cả chồng" : ""}</button></div>`;
  } else if (!BAGMODE && selW) {
    const g = selW.g; detail = `<div class="gdet"><div class="gdet-i">${selW.img}</div><div class="gdet-t"><b>${g.name}</b><small>${g.grade} · ${selW.slot.name} · đang mặc</small><small>${gearDesc(g)}</small></div></div><div class="gdet-b"><button class="go" data-ga="unequip" ${S.dead ? "disabled" : ""}>Tháo xuống</button></div>`;
  } else if (BAGMODE) detail = `<div class="mini">Chạm ô để chọn (vứt cả chồng).</div><div class="gdet-b"><button class="ghost" data-bg="all">Chọn tất cả</button><button data-bg="del" ${BAGSEL.size ? "" : "disabled"}>Vứt đã chọn (${BAGSEL.size})</button></div>`;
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
      BAG.sel = BAG.sel === k ? null : k; renderFloat();
    });
    el.querySelectorAll("[data-ga]").forEach(b => b.onclick = () => {
      const a = b.dataset.ga, x = selX;
      if (a === "use" && x) { if (x.kind === "p") usePill(x.raw); else if (x.kind === "g") equipItem(x.raw); if (x.kind === "g" || x.qty <= 1) BAG.sel = null; }
      else if (a === "unequip" && selW) { unequip(selW.slot.id); BAG.sel = null; }
      else if (a === "del1" && x && confirm(`Vứt ${x.name}${x.qty > 1 ? " (cả chồng)" : ""}? Không lấy lại được.`)) { BAG.sel = null; BAGSEL.delete(x.key); discardItems([x.key]); }
    });
    el.querySelectorAll("[data-bg]").forEach(b => b.onclick = () => {
      const k = b.dataset.bg;
      if (k === "mode") { BAGMODE = !BAGMODE; BAGSEL.clear(); renderFloat(); }
      else if (k === "all") { list.forEach(x => BAGSEL.add(x.key)); renderFloat(); }
      else if (k === "del" && BAGSEL.size && confirm(`Vứt ${BAGSEL.size} loại vật phẩm đã chọn? (vứt cả chồng, không lấy lại được)`)) { const ks = [...BAGSEL]; BAGSEL.clear(); BAGMODE = false; discardItems(ks); }
    });
  } };
}
