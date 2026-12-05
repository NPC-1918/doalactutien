// ====== BẢN ĐỒ THẾ GIỚI: loại địa điểm + sự kiện thế cục ======
// Bản đồ sinh cố định từ WORLD_SEED (cùng seed = cùng thế giới), không lưu vào save. Đổi seed để ra thế giới khác.
const WORLD_SEED = 1918, WORLD_W = 1600, WORLD_H = 1040;
// n: số địa điểm loại này · shape: sq (vuông) | ci (tròn) · group: tên nhóm trong data_places.js
const PLACE_KINDS = {
  lang:     { name: "Thôn trấn",  glyph: "村", color: "#d9812f", shape: "sq", n: 9 },
  thanh:    { name: "Thành",      glyph: "城", color: "#b5573a", shape: "sq", n: 4 },
  phuong:   { name: "Phường thị", glyph: "市", color: "#8a6a2a", shape: "sq", n: 3 },
  chinh:    { name: "Chính đạo",  glyph: "宗", color: "#2b6f8a", shape: "sq", n: 6 },
  ma:       { name: "Ma đạo",     glyph: "魔", color: "#6b3a8a", shape: "sq", n: 4 },
  trungLap: { name: "Trung lập",  glyph: "門", color: "#59708a", shape: "sq", n: 2 },
  yeu:      { name: "Yêu tộc",    glyph: "妖", color: "#a32d27", shape: "ci", n: 2 },
  sonMach:  { name: "Hoang dã",   glyph: "獸", color: "#6a4a7a", shape: "ci", n: 6 },
  biCanh:   { name: "Bí cảnh",    glyph: "?",  color: "#4a4a4a", shape: "ci", n: 4 },
};
const MARKET_KINDS = ["lang", "thanh", "phuong"];   // nơi mở được Tiệm
const SECT_KINDS = ["chinh", "ma", "trungLap"];     // tông môn
const WILD_KINDS = ["sonMach", "yeu", "biCanh"];    // nơi vào hoang dã

// Nhãn vùng vẽ trên bản đồ: [chữ, x, y (tỉ lệ 0–1), cỡ chữ, loại]
const WORLD_LABELS = [
  ["Thiên Nam Đại Lục", .40, .20, 34, "land"], ["Nam Hoang Địa", .17, .73, 26, "land"], ["Bắc Minh Ma Vực", .80, .66, 30, "land"],
  ["Huyền Nham Đại Hải", .50, .55, 30, "sea"], ["Cửu Tiêu Vô Nhai Hải", .27, .955, 24, "sea"], ["Thu Nguyệt Vô Biên", .86, .17, 22, "sea"], ["Hồi Vân Vịnh", .35, .47, 20, "sea"],
];

// Sự kiện thế cục xuất hiện ngẫu nhiên ở các địa điểm, hết hạn sau vài năm. Đến nơi kịp lúc mới tham gia được.
// w: trọng số xuất hiện · places: loại địa điểm có thể xuất hiện · titles: [tên sự kiện, tên kẻ địch (chỉ hiểm họa)]
const WEV_KINDS = {
  tongmon: { name: "Tông môn", w: 3, places: ["chinh", "ma", "trungLap"], titles: [["Tông môn đại bỉ"], ["Thu nhận đệ tử"], ["Luận đạo đại hội"]] },
  coduyen: { name: "Cơ duyên", w: 3, places: ["phuong", "thanh", "biCanh"],  titles: [["Đại hội đấu giá"], ["Bí cảnh sắp mở"], ["Dị bảo xuất thế"]] },
  hiemhoa: { name: "Hiểm họa", w: 2, places: ["lang", "thanh", "sonMach"],   titles: [["Ma tu hoành hành", "Ma Tu"], ["Yêu thú bạo loạn", "Yêu Thú Cuồng Bạo"], ["Thi triều", "Thi Vương"]] },
  lehoi:   { name: "Lễ hội",   w: 2, places: ["lang", "thanh"],             titles: [["Hội đèn lồng"], ["Chợ phiên linh thảo"], ["Lễ cầu phúc"]] },
};
