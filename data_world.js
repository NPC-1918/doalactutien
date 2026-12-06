// ====== BẢN ĐỒ THẾ GIỚI: loại địa điểm + sự kiện thế cục ======
// Bản đồ sinh từ seed (S.seed trong save; cùng seed = cùng thế giới, không lưu bản đồ vào save). Mỗi lần Luân hồi / tạo nhân vật mới có seed mới.
// WORLD_SEED chỉ là seed mặc định cho save cũ chưa có S.seed.
const WORLD_SEED = 1918;
const START_YEAR = 500; // mốc thời gian bắt đầu (Năm 500)
// Phiên bản thế giới: save cũ (không có S.wv) giữ nguyên thế giới cũ 97 địa điểm; nhân vật mới / Luân hồi dùng thế giới mới nhiều tọa độ hơn.
const WORLD_VER = 3;
const WORLD_CFG = { 2: { W: 1600, H: 1040, speed: 1 }, 3: { W: 2400, H: 1560, speed: 1.5 } };
const worldVer = () => (typeof S === "object" && S && S.wv ? S.wv : 2);
const WORLD_W = 2400, WORLD_H = 1560; // kích thước thế giới mới (tọa độ x: 0–2400, y: 0–1560)
// n: số địa điểm loại này (n2: số lượng ở thế giới cũ, save V2) · shape: sq | ci · minRealm: cảnh giới tối thiểu để bước vào
// site: phần thưởng riêng khi Lịch luyện ở loại địa điểm này (xem siteBonus trong js_systems_actions.js) · siteP: xác suất nhận thưởng
// Các loại mới (hangDong … camDia) đặt SAU các loại cũ để thế giới cũ sinh giống hệt như trước.
const PLACE_KINDS = {
  lang:     { name: "Thôn trấn",  glyph: "村", color: "#d9812f", shape: "sq", n: 40, n2: 26 },
  thanh:    { name: "Thành",      glyph: "城", color: "#b5573a", shape: "sq", n: 12, n2: 8 },
  phuong:   { name: "Phường thị", glyph: "市", color: "#8a6a2a", shape: "sq", n: 10, n2: 7 },
  chinh:    { name: "Chính đạo",  glyph: "宗", color: "#2b6f8a", shape: "sq", n: 16, n2: 12 },
  ma:       { name: "Ma đạo",     glyph: "魔", color: "#6b3a8a", shape: "sq", n: 12, n2: 8 },
  trungLap: { name: "Trung lập",  glyph: "門", color: "#59708a", shape: "sq", n: 8, n2: 5 },
  yeu:      { name: "Yêu tộc",    glyph: "妖", color: "#a32d27", shape: "ci", n: 8, n2: 5 },
  sonMach:  { name: "Hoang dã",   glyph: "獸", color: "#6a4a7a", shape: "ci", n: 30, n2: 16 },
  biCanh:   { name: "Bí cảnh",    glyph: "?",  color: "#4a4a4a", shape: "ci", n: 18, n2: 10, minRealm: 1 },
  hangDong: { name: "Hang động",  glyph: "洞", color: "#7a5a3a", shape: "ci", n: 16, n2: 0, minRealm: 0, site: "hang", siteP: 0.45 },
  daoHoang: { name: "Đảo hoang",  glyph: "島", color: "#2f8a8a", shape: "ci", n: 10, n2: 0, minRealm: 0, site: "dao", siteP: 0.45 },
  duocVien: { name: "Dược viên",  glyph: "藥", color: "#3d7f4b", shape: "ci", n: 8, n2: 0, minRealm: 0, site: "duoc", siteP: 0.6 },
  moLinh:   { name: "Linh thạch mỏ", glyph: "礦", color: "#5a6a8a", shape: "ci", n: 8, n2: 0, minRealm: 0, site: "mo", siteP: 0.6 },
  coMo:     { name: "Cổ mộ",      glyph: "墓", color: "#555555", shape: "ci", n: 10, n2: 0, minRealm: 1, site: "mo2", siteP: 0.5 },
  diTich:   { name: "Di tích cổ", glyph: "跡", color: "#9a7a2a", shape: "ci", n: 10, n2: 0, minRealm: 1, site: "tich", siteP: 0.5 },
  camDia:   { name: "Cấm địa",    glyph: "禁", color: "#8a1f1f", shape: "ci", n: 6, n2: 0, minRealm: 2, site: "cam", siteP: 0.6 },
};
const MARKET_KINDS = ["lang", "thanh", "phuong"];   // nơi mở được Tiệm
const SECT_KINDS = ["chinh", "ma", "trungLap"];     // tông môn
const WILD_KINDS = ["sonMach", "yeu", "biCanh", "hangDong", "daoHoang", "duocVien", "moLinh", "coMo", "diTich", "camDia"]; // nơi vào hoang dã / thám hiểm
const EXPLORE_KINDS = WILD_KINDS.filter(k => !["sonMach", "yeu", "biCanh"].includes(k)); // các loại tọa độ thám hiểm mới
const kindMin = p => (PLACE_KINDS[p.kind] || {}).minRealm || 0; // cảnh giới tối thiểu để vào một địa điểm

// Tên vùng đất / biển: mỗi thế giới (mỗi kiếp) bốc ngẫu nhiên từ các kho này để vẽ lên bản đồ
const LAND_NAMES = ["Thiên Nam Đại Lục", "Nam Hoang Địa", "Bắc Minh Ma Vực", "Đông Thắng Thần Châu", "Tây Ngưu Hạ Châu", "Trung Châu Thần Thổ", "Bắc Câu Lô Châu", "Cửu Châu Đại Địa", "Viêm Hoang Cổ Địa", "Vạn Yêu Hoang Nguyên", "Thanh Khâu Đại Địa", "Long Mạch Thần Châu"];
const SEA_NAMES = ["Huyền Nham Đại Hải", "Cửu Tiêu Vô Nhai Hải", "Thu Nguyệt Vô Biên", "Hồi Vân Vịnh", "Vong Xuyên Hải", "Tinh Hà Hải", "Quy Khư Hải", "Đông Hoang Vô Tận Hải", "Bích Ba Hải", "Phong Lôi Hải"];

// Sự kiện thế cục xuất hiện ngẫu nhiên ở các địa điểm, hết hạn sau vài năm. Đến nơi kịp lúc mới tham gia được.
// w: trọng số xuất hiện · places: loại địa điểm có thể xuất hiện · titles: [tên sự kiện, tên kẻ địch (chỉ hiểm họa)]
const WEV_KINDS = {
  tongmon: { name: "Tông môn", w: 3, places: ["chinh", "ma", "trungLap"], titles: [["Tông môn đại bỉ"], ["Thu nhận đệ tử"], ["Luận đạo đại hội"]] },
  coduyen: { name: "Cơ duyên", w: 3, places: ["phuong", "thanh", "biCanh", "coMo", "diTich", "camDia"],  titles: [["Đại hội đấu giá"], ["Bí cảnh sắp mở"], ["Dị bảo xuất thế"]] },
  hiemhoa: { name: "Hiểm họa", w: 2, places: ["lang", "thanh", "sonMach", "hangDong", "moLinh"],   titles: [["Ma tu hoành hành", "Ma Tu"], ["Yêu thú bạo loạn", "Yêu Thú Cuồng Bạo"], ["Thi triều", "Thi Vương"]] },
  thientai: { name: "Thiên tài", w: 1, places: ["lang", "thanh", "trungLap"], titles: [["Thiên tài giáng thế"], ["Dị tượng đản sinh"]] },
  lehoi:   { name: "Lễ hội",   w: 2, places: ["lang", "thanh"],             titles: [["Hội đèn lồng"], ["Chợ phiên linh thảo"], ["Lễ cầu phúc"]] },
};
