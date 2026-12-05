// Bảng Tiệm: vật phẩm, đan dược, thảo dược
function renderShop() {
  const b = (kind, id, img, name, sub, c) => `<button data-buy="${kind}:${id}" ${S.dead || S.stone < c || !inMarket() ? "disabled" : ""}>${img}${name}<small>${sub} · ${c} linh thạch</small></button>`;
  $("shop").innerHTML = `<h3 class="sk-h">Tiệm</h3><div class="mini" style="grid-column:1/-1">Linh thạch: ${S.stone}${O().market ? " · Giá chợ đen -20%" : ""}</div>` +
    (inMarket() ? "" : `<div class="mini" style="grid-column:1/-1;color:var(--blood)">Ngươi đang ở ${here().name}, nơi này không có tiệm. Hãy đến thôn trấn, thành hoặc phường thị (tab Lịch luyện) để mua.</div>`) +
    shopItems().map(i => b("item", i.id, imgTag("items", i.id), i.name, i.desc, price(i))).join("") +
    shopPills().map(p => b("pill", p.id, imgTag("pills", p.id), p.name, `${p.group} · Trung Phẩm`, price(p))).join("") +
    shopGear().map(g => b("gear", g.id, imgTag("equips", g.id), g.name, `${SLOTS.find(s => s.id === g.slot).name} · ${gearDesc(g)}`, price(g))).join("") +
    shopHerbs().map(h => b("herb", h.id, imgTag("herbs", h.id), h.name, `Thảo dược ${h.type === "main" ? "chủ" : "phụ"} · có ${S.herbs[h.id] || 0}`, price(h))).join("");
  document.querySelectorAll("[data-buy]").forEach(el => el.onclick = () => { const [k, id] = el.dataset.buy.split(":"); buy(k, id); });
}
