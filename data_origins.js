// ====== XUẤT THÂN ======
// cờ: cp (Thế Gia: tu luyện +10%, học bí tịch gia tộc) · tuy (+8 căn cốt) · hunted (bị truy sát) · weapon (+10% công)
// hide (+20% đào tẩu) · market (giá -20%) · sect (đệ tử tông môn, có cống hiến) · than/van/life (cộng thân pháp/khí vận/thọ)
const ORIGINS = [
  { name: "Phàm Nhân Sơn Thôn", desc: "Lớn lên nơi núi rừng, thân thể rắn chắc, sống thọ, khí vận khá. Nghèo rớt mồng tơi.", stone: 20, gong: 0, tuy: true, van: 10, life: 10 },
  { name: "Thế Gia Tu Tiên", desc: "Con cháu thế gia: tu luyện +10%, có tâm pháp gia truyền, pháp khí +10% công, nhiều linh thạch.", stone: 300, gong: 0, cp: true, weapon: true },
  { name: "Tán Tu Cô Độc", desc: "Không tông không phái, quen buôn bán chợ đen (giá -20%), giỏi ẩn nấp nhưng có kẻ thù truy sát.", stone: 80, gong: 0, hunted: true, hide: true, market: true, than: 6 },
  { name: "Tông Môn Ký Danh", desc: "Đệ tử ký danh: có cống hiến tông môn, vào Tàng Kinh Các, học công pháp tông môn.", stone: 50, gong: 40, sect: true },
];
