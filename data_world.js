// ====== BẢN ĐỒ THẾ GIỚI: loại địa điểm + sự kiện thế cục ======
// Bản đồ sinh từ seed (S.seed trong save; cùng seed = cùng thế giới, không lưu bản đồ vào save). Mỗi lần Luân hồi / tạo nhân vật mới có seed mới.
// WORLD_SEED chỉ là seed mặc định cho save cũ chưa có S.seed.
const WORLD_SEED = 1918, WORLD_W = 1600, WORLD_H = 1040;
const START_YEAR = 500; // mốc thời gian bắt đầu (Năm 500)
// n: số địa điểm loại này · shape: sq (vuông) | ci (tròn) · group: tên nhóm trong data_places.js
const PLACE_KINDS = {
  lang:     { name: "Thôn trấn",  glyph: "村", color: "#d9812f", shape: "sq", n: 26 },
  thanh:    { name: "Thành",      glyph: "城", color: "#b5573a", shape: "sq", n: 8 },
  phuong:   { name: "Phường thị", glyph: "市", color: "#8a6a2a", shape: "sq", n: 7 },
  chinh:    { name: "Chính đạo",  glyph: "宗", color: "#2b6f8a", shape: "sq", n: 12 },
  ma:       { name: "Ma đạo",     glyph: "魔", color: "#6b3a8a", shape: "sq", n: 8 },
  trungLap: { name: "Trung lập",  glyph: "門", color: "#59708a", shape: "sq", n: 5 },
  yeu:      { name: "Yêu tộc",    glyph: "妖", color: "#a32d27", shape: "ci", n: 5 },
  sonMach:  { name: "Hoang dã",   glyph: "獸", color: "#6a4a7a", shape: "ci", n: 16 },
  biCanh:   { name: "Bí cảnh",    glyph: "?",  color: "#4a4a4a", shape: "ci", n: 10 },
};
const MARKET_KINDS = ["lang", "thanh", "phuong"];   // nơi mở được Tiệm
const SECT_KINDS = ["chinh", "ma", "trungLap"];     // tông môn
const WILD_KINDS = ["sonMach", "yeu", "biCanh"];    // nơi vào hoang dã

// Tên vùng đất / biển: mỗi thế giới (mỗi kiếp) bốc ngẫu nhiên từ các kho này để vẽ lên bản đồ
const LAND_NAMES = ["Thiên Nam Đại Lục", "Nam Hoang Địa", "Bắc Minh Ma Vực", "Đông Thắng Thần Châu", "Tây Ngưu Hạ Châu", "Trung Châu Thần Thổ", "Bắc Câu Lô Châu", "Cửu Châu Đại Địa", "Viêm Hoang Cổ Địa", "Vạn Yêu Hoang Nguyên", "Thanh Khâu Đại Địa", "Long Mạch Thần Châu"];
const SEA_NAMES = ["Huyền Nham Đại Hải", "Cửu Tiêu Vô Nhai Hải", "Thu Nguyệt Vô Biên", "Hồi Vân Vịnh", "Vong Xuyên Hải", "Tinh Hà Hải", "Quy Khư Hải", "Đông Hoang Vô Tận Hải", "Bích Ba Hải", "Phong Lôi Hải"];

// Sự kiện thế cục xuất hiện ngẫu nhiên ở các địa điểm, hết hạn sau vài năm. Đến nơi kịp lúc mới tham gia được.
// w: trọng số xuất hiện · places: loại địa điểm có thể xuất hiện · titles: [tên sự kiện, tên kẻ địch (chỉ hiểm họa)]
const WEV_KINDS = {
  tongmon: { name: "Tông môn", w: 3, places: ["chinh", "ma", "trungLap"], titles: [["Tông môn đại bỉ"], ["Thu nhận đệ tử"], ["Luận đạo đại hội"]] },
  coduyen: { name: "Cơ duyên", w: 3, places: ["phuong", "thanh", "biCanh"],  titles: [["Đại hội đấu giá"], ["Bí cảnh sắp mở"], ["Dị bảo xuất thế"]] },
  hiemhoa: { name: "Hiểm họa", w: 2, places: ["lang", "thanh", "sonMach"],   titles: [["Ma tu hoành hành", "Ma Tu"], ["Yêu thú bạo loạn", "Yêu Thú Cuồng Bạo"], ["Thi triều", "Thi Vương"]] },
  lehoi:   { name: "Lễ hội",   w: 2, places: ["lang", "thanh"],             titles: [["Hội đèn lồng"], ["Chợ phiên linh thảo"], ["Lễ cầu phúc"]] },
};
