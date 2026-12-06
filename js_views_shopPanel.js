// Cửa tiệm của địa điểm đang đứng, hiện trong cửa sổ nổi. Mỗi nơi có bộ tiệm và giá riêng (data_shops.js)
let SHOPTYPE = null;
function floatShop() {
  const p = here(), sh = shopsAt(S.pos);
  if (!sh || !inMarket()) return { title: "Cửa tiệm", html: `<div class="mini wide" style="color:var(--blood)">${p.name} không có cửa tiệm. Hãy đến thôn trấn, thành hoặc phường thị (tab Lịch luyện).</div>`, bind() {} };
  if (shopBan(S.pos) > 0) return { title: "Cửa tiệm", html: `<div class="mini wide" style="color:var(--blood)">Ngươi bị cấm vào các tiệm ở ${p.name} thêm ${Math.ceil(shopBan(S.pos))} năm vì tội trộm cắp.</div>`, bind() {} };
  if (!sh.list.includes(SHOPTYPE)) SHOPTYPE = sh.list[0];
  const stock = shopStock(S.pos, SHOPTYPE), T = SHOP_TYPES[SHOPTYPE];
  const b = x => { const c = shopPrice(x.item, S.pos), sub = x.kind === "item" ? x.item.desc : x.kind === "herb" && x.item.qua ? "Linh Quả · đột phá Độ Kiếp" : x.kind === "pill" ? `${x.item.group} · Trung Phẩm` : x.kind === "gear" ? `${x.item.grade} · ${SLOTS.find(s => s.id === x.item.slot).name} · ${gearDesc(x.item)}${S.realm < x.item.realm ? ` · cần ${REALMS[x.item.realm].name}` : ""}` : `Thảo dược ${x.item.type === "main" ? "chủ" : "phụ"} · có ${S.herbs[x.id] || 0}`;
    return `<button data-buy="${x.kind}:${x.id}" ${S.dead || S.stone < c || S.battle ? "disabled" : ""}>${imgTag({ item: "items", pill: "pills", gear: "equips", herb: "herbs" }[x.kind], x.id)}${x.item.name}<small>${sub} · ${c} linh thạch</small></button>`; };
  const html = `<div class="mini wide">${T.desc} · Linh thạch: ${S.stone}${O().market ? " · Giá chợ đen -20%" : ""} · Giá nơi này ×${shopMul(S.pos).toFixed(2)}</div>` + (stock.length ? stock.map(b).join("") : `<div class="mini wide">Tiệm hiện không có hàng hợp với cảnh giới của ngươi.</div>`);
  const mats = SHOPTYPE === "taphoa" ? matList() : [], sell = mats.length ? `<div class="mini wide">Thu mua chiến lợi phẩm (bán nhiều giá tụt, hồi dần theo năm)</div>` + mats.map((k, i) => `<button data-sell="${i}">${matInfo(k).name} ×${S.mats[k]}<small>${matPrice(k, S.pos)} linh thạch / cái · chạm bán 1 · giữ để bán hết</small></button>`).join("") : "";
  const stealB = `<button data-steal="1" ${S.dead || S.battle || stealWait(S.pos) > 0 ? "disabled" : ""}>Trộm đồ ở tiệm này<small>${stealWait(S.pos) > 0 ? `Chờ ${Math.ceil(stealWait(S.pos))} năm nữa` : `Thành công ~${Math.round(stealChance() * 100)}% (Thân pháp, khí vận) · bị bắt: phạt tiền, bị cấm tiệm ${BAN_YEARS} năm`}</small></button>`;
  const html2 = html + sell + stealB;
  return { title: `${p.name}`, tabs: `<div class="fl-tabs">${sh.list.map(t => `<button data-st="${t}" class="${SHOPTYPE === t ? "on" : ""}">${SHOP_TYPES[t].name}</button>`).join("")}</div>`, html: html2, bind: el => {
    el.querySelectorAll("[data-steal]").forEach(x => x.onclick = () => { if (confirm("Trộm đồ có thể bị bắt, bị phạt và cấm vào tiệm. Tiếp tục?")) stealShop(SHOPTYPE); });
    el.querySelectorAll("[data-sell]").forEach(x => { let t = null, long = false; x.onclick = () => { if (long) { long = false; return; } sellMat(+x.dataset.sell, false); }; x.onpointerdown = () => { long = false; t = setTimeout(() => { long = true; sellMat(+x.dataset.sell, true); }, 600); }; x.onpointerup = x.onpointerleave = () => clearTimeout(t); });
    el.querySelectorAll("[data-st]").forEach(x => x.onclick = () => { SHOPTYPE = x.dataset.st; renderFloat(); });
    el.querySelectorAll("[data-buy]").forEach(x => x.onclick = () => { const [k, id] = x.dataset.buy.split(":"); buy(k, id); });
  } };
}
