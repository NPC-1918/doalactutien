// Bách nghệ: các ô riêng (để gắn ảnh sau) cho Luyện đan / Luyện phù / Trận pháp
// Ảnh: assets/images/slots/<tên-không-dấu>.png — ví dụ dan-lua.png, dan-nguyen-lieu.png, phu-phap-khi.png, tran-cong-phap.png
function slotCell(key, title, sub) {
  return `<div class="slot"><div class="slot-img">${imgTag("slots", key)}</div><b>${title}</b><small>${sub}</small></div>`;
}
const slotGrid = cells => `<div class="slots">${cells.join("")}</div>`;
const NONE = "Chưa có";
function renderTalisman() {
  $("talisman").innerHTML = `<h3 class="sk-h">Luyện Phù</h3>` + slotGrid([
    slotCell("phu-nguyen-lieu", "Nguyên liệu", NONE),
    slotCell("phu-phap-khi", "Pháp khí (Phù bút)", NONE),
    slotCell("phu-cong-phap", "Công pháp liên quan", NONE),
  ]) + `<div class="mini" style="grid-column:1/-1">Luyện phù đang được xây dựng.</div>`;
}
function renderArray() {
  $("array").innerHTML = `<h3 class="sk-h">Trận Pháp</h3>` + slotGrid([
    slotCell("tran-nguyen-lieu", "Nguyên liệu", NONE),
    slotCell("tran-phap-khi", "Pháp khí (Trận bàn)", NONE),
    slotCell("tran-cong-phap", "Công pháp liên quan", NONE),
  ]) + `<div class="mini" style="grid-column:1/-1">Trận pháp đang được xây dựng.</div>`;
}
