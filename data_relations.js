// ====== NHÂN MẠCH (v6.2): hồ sơ NPC, avatar, giới hạn trò chuyện ======
// Avatar: một ảnh lưới duy nhất. Nữ NPC (nhân tộc) dùng ảnh img_npc_nhan_nu.jpg (6 cột × 5 hàng, ô vuông 192px). Cảnh giới NPC càng cao thì rút từ hàng càng thấp (hàng = cảnh giới × số hàng / số cảnh giới). Ảnh các tộc khác còn trong thư mục, muốn dùng thì đổi file/cols/rows: img_npc_long.jpg (Long tộc, 5 × 6), img_npc_loc.jpg (Lộc tộc, 6 × 5), img_npc_nuho.jpg (hồ tộc, 7 × 5).
// Nam NPC chưa có ảnh: để trống thì hiện chữ Hán mờ. Muốn thêm: tạo ảnh lưới tương tự rồi điền vào male (cols, rows).
const NPC_ART = {
  female: { file: "img_npc_nhan_nu.jpg", cols: 6, rows: 5, byRealm: true },
  male: null, // ví dụ: { file: "img_npc_nam.jpg", cols: 7, rows: 5, byRealm: true }
};
// Số lần trò chuyện tối đa với MỖI người trong MỘT năm (lịch trong game). Hết lượt phải chờ sang năm; tặng quà không bị giới hạn này.
const TALK_PER_YEAR = 3;
// Câu nói theo nhóm NPC (chọn cố định theo id + năm)
const NPC_QUOTES = {
  daoHieu: ["Đạo vốn tự nhiên, cưỡng cầu ắt sinh nghiệp chướng.", "Tu hành như leo núi, mỗi bước đều phải tự mình đi.", "Nước gặp lửa thì sôi, gặp băng thì đặc. Đạo nằm ở chỗ hai thứ giao nhau."],
  chinh: ["Chính đạo gian nan, nhưng cầu một lòng ngay thẳng.", "Đồng đạo gặp nhau, cũng là chút duyên phận.", "Người tu hành trước tiên phải tu tâm."],
  ma: ["Thiên hạ vốn chẳng có chính tà, chỉ có kẻ mạnh và kẻ yếu.", "Ngươi nhìn ta bằng ánh mắt ấy, không sợ sao?", "Muốn sống lâu thì đừng hỏi nhiều."],
  thuong: ["Hàng tốt giá phải chăng, khách quan cứ xem.", "Buôn bán cốt chữ tín, đạo hữu cứ yên tâm.", "Linh thạch ra đi, tình nghĩa ở lại."],
  luyen: ["Lửa đan phải đều, tâm phải tĩnh.", "Mười lò mới thành một, đừng nản chí.", "Thảo dược nào cũng có tính của nó, hiểu rồi mới dùng."],
  pham: ["Năm nay mùa màng khá, tạ ơn trời đất.", "Tu tiên gì đó ta không hiểu, nhưng thấy ngươi có vẻ là người tốt.", "Trong núi dạo này lắm yêu thú, đi đường cẩn thận."],
};

// ====== AVATAR TÔNG MÔN (v6.3) ======
// Mỗi tông môn có huy hiệu riêng: ảnh img_sect_<tên-không-dấu>.png nếu có (vd img_sect_linh-van-mon.png), không thì tự vẽ huy hiệu: màu theo phe, chữ Hán theo tên, khung đổi kiểu theo tên.
// Chữ Hán theo từ trong tên tông môn (thử lần lượt từ trái sang); không khớp thì chọn theo tên.
const SECT_GLYPH = { kiem: "劍", van: "雲", linh: "靈", thien: "天", huyen: "玄", thanh: "青", hoa: "火", thuy: "水", son: "山", nguyet: "月", loi: "雷", phong: "風", ma: "魔", huyet: "血", cuu: "九", thai: "太", kim: "金", moc: "木", tho: "土", bang: "冰", quang: "光", am: "影", long: "龍", ho: "虎", phuong: "鳳", han: "寒", duong: "陽", tinh: "星", dan: "丹", phat: "佛", quy: "鬼", doc: "毒", ngoc: "玉", bach: "白", hac: "黑", xich: "赤", hoang: "黃", chan: "真", dao: "道", tam: "心", nhat: "日", hai: "海", lam: "林", thach: "石" };
const SECT_GLYPH_POOL = "宗門道玄天地乾坤山川雲風雷星辰日月";
const SECT_SHAPES = ["", "oct", "ci", "dia"]; // khung: vuông bo góc · bát giác · tròn · thoi
