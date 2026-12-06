// Model cửa tiệm theo từng địa điểm. Bộ tiệm của mỗi nơi cố định theo seed; hàng hóa lọc theo cảnh giới và bậc tối đa của nơi đó (data_shops.js)
const strHash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (Math.imul(h, 33) + s.charCodeAt(i)) | 0; return Math.abs(h); };
const shopKind = p => (p.kind === "lang" ? (p.town ? "town" : "lang") : p.kind);
function buildShops(places, seed) {
  const out = {};
  places.forEach(p => {
    const K = SHOP_BY_KIND[shopKind(p)]; if (!K) return;
    const list = K.shops.filter(([id, pr], i) => pr >= 1 || hash2(p.id, 17 + i, seed) < pr).map(s => s[0]);
    out[p.id] = { list: list.length ? list : [K.shops[0][0]], mul: +(0.92 + hash2(p.id, 5, seed) * 0.24).toFixed(2) * K.pm };
  });
  return out;
}
const shopsAt = pid => (world().shops[pid] || null);
const shopMul = pid => (shopsAt(pid) ? shopsAt(pid).mul : 1);
const shopPrice = (i, pid) => Math.ceil(price(i) * shopMul(pid) * (i.slot ? GEAR_SHOP_MUL : 1)); // giá tại một địa điểm (trang bị đắt ×GEAR_SHOP_MUL, xem js_models_stats.js)
// hàng của một loại tiệm tại một nơi: [{ kind, id, item }]
function shopStock(pid, type) {
  const p = placeOf(pid), K = SHOP_BY_KIND[shopKind(p)]; if (!K) return [];
  const cap = Math.min(S.realm, K.cap), seed = world().seed, has = (key, f = 1) => hash2(pid, strHash(key), seed) < K.p * f; // f < 1: mặt hàng hiếm hơn
  const SHOP_GEAR_MAX = 2; // tiệm thường chỉ bán trang bị tới bậc Huyền Thiết (Trúc Cơ); bậc cao (VIP) chỉ có ở Đại hội đấu giá (js_systems_shop.js)
  const owned = id => S.gear.includes(id) || Object.values(S.equip || {}).includes(id), out = [];
  const pills = f => PILLS.filter(x => x.realm <= cap && hasFlag(x.only) && f(x) && has("p" + x.id, 0.45)).forEach(x => out.push({ kind: "pill", id: x.id, item: x }));
  const gear = f => EQUIPS.filter(x => x.realm <= Math.min(cap, SHOP_GEAR_MAX) && f(x) && !owned(x.id) && has("g" + x.id, 0.6)).forEach(x => out.push({ kind: "gear", id: x.id, item: x }));
  if (type === "taphoa") { ITEMS.filter(x => hasFlag(x.only)).forEach(x => out.push({ kind: "item", id: x.id, item: x })); pills(x => x.group === "Hồi phục"); }
  else if (type === "duocquan") pills(() => true);
  else if (type === "thaoduoc") HERBS.filter(x => x.realm <= cap && has("h" + x.id)).forEach(x => out.push({ kind: "herb", id: x.id, item: x }));
  else if (type === "binhkhi") gear(x => !x.only && ["weapon", "armor", "quan", "giay", "phichu"].includes(x.slot));
  else if (type === "phapbao") gear(x => !x.only && x.slot === "art");
  else if (type === "chodem") { gear(x => x.only === "maDao" && maDao()); pills(x => ["Chiến đấu", "Căn cốt", "Đặc thù"].includes(x.group)); }
  return out;
}
