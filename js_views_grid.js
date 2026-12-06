// Lưới ô nhỏ dùng chung cho Túi đồ (cửa sổ nổi) và tab Trang bị: mỗi vật phẩm là một ô vuông có ảnh + số lượng; bấm ô để xem rồi dùng nút.
// Màu viền ô theo cảnh giới / phẩm cấp của vật phẩm (t0 … t9).
const TIER_TAG = ["PN", "LK", "TC", "KĐ", "NA", "HT", "LH", "HTh", "ĐT", "ĐK"]; // viết tắt cảnh giới
const GRID_COLS = 7, BAG_CAP = 30;
function gridCell(x, on) {
  return `<button class="gc t${x.tier || 0}${on ? " on" : ""}${x.pick ? " picked" : ""}" data-gk="${x.key}" title="${x.name}${x.qty > 1 ? " ×" + x.qty : ""}"><span class="gc-t">${[...x.name][0]}</span>${x.img || ""}${x.qty > 1 ? `<i class="gc-n">${x.qty}</i>` : ""}<em class="gc-r">${TIER_TAG[x.tier || 0]}</em></button>`;
}
const gridEmpty = n => Array.from({ length: n }, () => `<span class="gc empty"></span>`).join("");
function gridHtml(list, selKey, minCells) {
  const total = Math.max(minCells || 0, list.length);
  return `<div class="igrid">${list.map(x => gridCell(x, x.key === selKey)).join("")}${gridEmpty(total - list.length)}</div>`;
}
// Ô trang bị đang mặc (Vũ khí / Giáp trụ / Pháp bảo)
function wornEntries() {
  return slotsNow().map(s => { const g = worn(s.id); return { slot: s, key: "w:" + s.id, g, name: g ? g.name : s.name, tier: g ? g.realm : 0, img: g ? imgTag("equips", g.id, "gc-i") : "" }; });
}
function wornHtml(selKey) {
  return `<div class="igrid worn">${wornEntries().map(w => w.g ? gridCell({ ...w, qty: 1 }, w.key === selKey).replace('<em class="gc-r">', `<em class="gc-s">${w.slot.name}</em><em class="gc-r">`) : `<span class="gc empty slot"><b>${w.slot.name}</b></span>`).join("")}</div>`;
}
