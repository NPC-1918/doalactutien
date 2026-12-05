// Mua bán ở Tiệm
function buy(kind, id) {
  if (S.dead) return;
  if (!inMarket()) return log("Ở đây không có tiệm, hãy đến thôn trấn, thành hoặc phường thị (tab Lịch luyện).", "bad");
  if (kind === "item") {
    const i = ITEMS.find(x => x.id === id), c = price(i); if (S.stone < c) return;
    S.stone -= c;
    if (id === "doc") { S.toxin = Math.max(0, S.toxin - 20); log("Uống Thanh Độc Lộ: Đan Độc -20.", "good"); }
  } else if (kind === "pill") {
    const p = pillOf(id), c = price(p); if (S.stone < c) return;
    S.stone -= c; const k = bagKey(id, 1); S.bag[k] = (S.bag[k] || 0) + 1; log(`Mua ${p.name} (Trung Phẩm).`);
  } else if (kind === "gear") {
    const g = gearOf(id), c = price(g); if (S.stone < c || S.gear.includes(id) || Object.values(S.equip).includes(id)) return;
    S.stone -= c; S.gear.push(id); log(`Mua ${g.name}. Mở Túi đồ để trang bị.`);
  } else if (kind === "herb") {
    const h = herbOf(id), c = price(h); if (S.stone < c) return;
    S.stone -= c; S.herbs[id] = (S.herbs[id] || 0) + 1; log(`Mua 1 ${h.name}.`);
  }
  save(); render();
}
