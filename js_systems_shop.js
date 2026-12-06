// Mua bán ở cửa tiệm của địa điểm đang đứng (hàng hóa & giá riêng từng nơi: js_models_shops.js)
function buy(kind, id) {
  if (S.dead || busy()) return;
  if (!inMarket()) return log("Ở đây không có cửa tiệm, hãy đến thôn trấn, thành hoặc phường thị (tab Lịch luyện).", "bad");
  const st = [];
  (shopsAt(S.pos) ? shopsAt(S.pos).list : []).forEach(t => shopStock(S.pos, t).forEach(x => st.push(x)));
  const e = st.find(x => x.kind === kind && x.id === id); if (!e) return;
  const c = shopPrice(e.item, S.pos); if (S.stone < c) return;
  if (kind === "item") {
    S.stone -= c;
    if (id === "doc") { S.toxin = Math.max(0, S.toxin - 20); log("Uống Thanh Độc Lộ: Đan Độc -20.", "good"); }
  } else if (kind === "pill") {
    S.stone -= c; const k = bagKey(id, 1); S.bag[k] = (S.bag[k] || 0) + 1; log(`Mua ${e.item.name} (Trung Phẩm).`);
  } else if (kind === "gear") {
    if (S.gear.includes(id) || Object.values(S.equip).includes(id)) return;
    S.stone -= c; S.gear.push(id); log(`Mua ${e.item.name}. Mở Túi đồ để trang bị.`);
  } else if (kind === "herb") {
    S.stone -= c; S.herbs[id] = (S.herbs[id] || 0) + 1; log(`Mua 1 ${e.item.name}.`);
  }
  save(); render();
}
