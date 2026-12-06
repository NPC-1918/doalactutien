// Mua bán ở cửa tiệm của địa điểm đang đứng (hàng hóa & giá riêng từng nơi: js_models_shops.js)
// ---- Chiến lợi phẩm: sau khi thắng có thể xẻ xác (yêu thú: thịt, da, xương) hoặc lục soát (kẻ địch là người: đồ lặt vặt), bán ở Tạp Hóa ----
// S.loot = xác vừa hạ { name, realm, npc } · S.mats = { "loại|bậc|tên": số lượng } · S.sat = { mã nơi: { n, t } } độ bão hòa giá thu mua
const matList = () => Object.keys(S.mats || {}).filter(k => S.mats[k] > 0).sort();
const matInfo = k => { const [kind, r, name] = k.split("|"); return { kind, realm: +r, name: `${MAT_KINDS[kind][0]} ${name}` }; };
const satN = pid => { const s = (S.sat || {})[pid]; return s ? Math.max(0, s.n - (S.clock - s.t) * MAT_REC) : 0; };
const matPrice = (k, pid) => { const i = matInfo(k); return Math.max(1, Math.round(MAT_KINDS[i.kind][1] * (i.realm + 1) ** MAT_EXP * Math.max(0.2, 1 - MAT_GLUT * satN(pid)))); };
// Trộm đồ ở tiệm (nút trong cửa tiệm): thắng nhờ Thân pháp + khí vận; hỏng thì bị phạt, bị cấm vào các tiệm nơi đó. Tang vật bán lại ở Tạp Hóa (giá tụt như chiến lợi phẩm).
const shopBan = pid => Math.max(0, ((S.ban || {})[pid] || 0) - S.clock);
const stealWait = pid => Math.max(0, STEAL_CD - (S.clock - ((S.stole || {})[pid] == null ? -99 : S.stole[pid])));
const stealChance = () => Math.max(0.1, Math.min(0.85, 0.3 + thanNow() / (thanNow() + 150) * 0.4 + S.van * 0.001));
function stealShop(type) {
  if (S.dead || busy() || !inMarket() || shopBan(S.pos) > 0 || stealWait(S.pos) > 0) return;
  S.stole = S.stole || {}; S.stole[S.pos] = S.clock; advanceTime(1 / 360); if (S.dead) return;
  const T = SHOP_TYPES[type] || { name: "Tiệm" }, r = Math.min(S.realm, (SHOP_BY_KIND[shopKind(placeOf(S.pos))] || { cap: 1 }).cap);
  if (Math.random() < stealChance()) {
    const n = rnd(1, 2), k = `trom|${r}|${T.name}`; S.mats = S.mats || {}; S.mats[k] = (S.mats[k] || 0) + n; S.ma = (S.ma || 0) + 1;
    log(`Thừa lúc chủ tiệm ${T.name} sơ hở, ngươi tuồn được ${n} món tang vật (Ma Khí +1). Đem bán ở nơi khác cho an toàn.`, "gold");
  } else {
    const fine = Math.floor(S.stone * 0.2), d = Math.floor(maxHp() * 0.2); S.stone -= fine; S.hp = Math.max(1, S.hp - d); S.ma = (S.ma || 0) + 2; S.van = Math.max(0, S.van - 2);
    S.ban = S.ban || {}; S.ban[S.pos] = S.clock + BAN_YEARS;
    log(`Bị bắt quả tang khi trộm ở tiệm ${T.name}! Phạt ${fine} linh thạch, bị đánh mất ${d} khí huyết, Ma Khí +2, Khí Vận -2, bị cấm vào các tiệm ở ${here().name} ${BAN_YEARS} năm.`, "bad");
  }
  save(); render();
}
function takeLoot() {
  const L = S.loot; if (!L || S.dead || busy()) return; S.loot = null; S.mats = S.mats || {};
  const add = (kind, n) => { const k = `${kind}|${L.realm}|${L.name}`; S.mats[k] = (S.mats[k] || 0) + n; return `${n} ${MAT_KINDS[kind][0].toLowerCase()}`; }, got = [];
  if (L.npc) { got.push(add("vat", rnd(1, 2))); }
  else { got.push(add("thit", rnd(1, 2))); if (Math.random() < 0.7) got.push(add("da", 1)); if (Math.random() < 0.4) got.push(add("xuong", 1)); }
  advanceTime(1 / 360);
  log(`${L.npc ? "Lục soát" : "Xẻ xác"} ${L.name}: thu được ${got.join(", ")}. Mang đến Tạp Hóa ở thôn / trấn / thành để bán.`, "good"); save(); render();
}
function sellMat(i, all) {
  const k = matList()[i]; if (k == null || S.dead || busy() || !inMarket() || shopBan(S.pos) > 0) return;
  const n = all ? S.mats[k] : 1; let total = 0; S.sat = S.sat || {};
  for (let j = 0; j < n; j++) { total += matPrice(k, S.pos); const s = S.sat[S.pos] || { n: 0, t: S.clock }; S.sat[S.pos] = { n: satN(S.pos) + 1, t: S.clock }; }
  S.mats[k] -= n; if (S.mats[k] <= 0) delete S.mats[k]; S.stone += total;
  log(`Bán ${n} ${matInfo(k).name} ở Tạp Hóa: +${total} linh thạch.`, "good"); save(); render();
}
// Đại hội đấu giá (sự kiện thế cục "Cơ duyên"): nơi DUY NHẤT bán trang bị VIP (bậc Kim Đan trở lên). Mỗi lần ra 3 món, hỏi mua từng món.
const AUCTION_MUL = 2, AUCTION_MIN_REALM = 3;
function auction(e) {
  const owned = id => S.gear.includes(id) || Object.values(S.equip || {}).includes(id);
  const pool = EQUIPS.filter(x => !x.organ && x.realm >= AUCTION_MIN_REALM && x.realm <= S.realm + 1 && !owned(x.id) && (!x.only || (x.only === "maDao" && maDao())));
  if (!pool.length) return false;
  const picks = pool.sort(() => Math.random() - 0.5).slice(0, 3);
  log(`${e.title}: ${picks.length} món bảo vật được đem ra đấu giá.`, "gold");
  picks.forEach(x => {
    const c = Math.ceil(price(x) * AUCTION_MUL), sl = (SLOTS.find(s => s.id === x.slot) || {}).name || "";
    if (S.stone < c) return log(`${x.name} (${x.grade} · ${sl}) giá ${c} linh thạch — không đủ linh thạch.`, "bad");
    if (confirm(`Đại hội đấu giá\n${x.name} (${x.grade} · ${sl})\nGiá: ${c} linh thạch (đang có ${S.stone}).\nMua món này?`)) { S.stone -= c; S.gear.push(x.id); log(`Đấu giá thành công ${x.name} (${x.grade}) với ${c} linh thạch. Mở Túi đồ để trang bị.`, "gold"); }
    else log(`Bỏ qua ${x.name}.`);
  });
  return true;
}
function buy(kind, id) {
  if (S.dead || busy()) return;
  if (shopBan(S.pos) > 0) return log("Ngươi đang bị cấm vào các tiệm ở đây.", "bad");
  if (!inMarket()) return log("Ở đây không có cửa tiệm, hãy đến thôn trấn, thành hoặc phường thị (tab Lịch luyện).", "bad");
  const st = [];
  (shopsAt(S.pos) ? shopsAt(S.pos).list : []).forEach(t => shopStock(S.pos, t).forEach(x => st.push(x)));
  const e = st.find(x => x.kind === kind && x.id === id); if (!e) return;
  const c = shopPrice(e.item, S.pos); if (S.stone < c) return;
  if (kind === "item") {
    S.stone -= c;
    if (id === "doc") { S.toxin = Math.max(0, S.toxin - 20); log("Uống Thanh Độc Lộ: Đan Độc -20.", "good"); }
    else { // đồ linh tinh: dùng ngay
      const it = e.item, parts = [];
      if (it.hp) { const h = Math.floor(maxHp() * it.hp), b = S.hp; S.hp = Math.min(maxHp(), S.hp + h); parts.push(`khí huyết +${S.hp - b}`); }
      if (it.tox) { S.toxin = Math.max(0, S.toxin + it.tox); parts.push(`Đan Độc ${it.tox}`); }
      log(`Dùng ${it.name}: ${parts.join(", ") || "no bụng"}.`, "good");
    }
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
