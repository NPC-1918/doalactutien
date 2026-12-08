// ====== NHÂN MẠCH (v6.2): hồ sơ NPC, avatar, giới hạn trò chuyện ======
// Avatar: một ảnh lưới duy nhất. Nữ NPC dùng ảnh "nữ hồ tộc" (img_npc_nuho.jpg: 7 cột × 5 hàng, ô 128px). Hàng càng thấp càng nhiều đuôi: cảnh giới NPC càng cao thì rút từ hàng càng thấp (hàng = cảnh giới / 2).
// Nam NPC chưa có ảnh: để trống thì hiện chữ Hán mờ. Muốn thêm: tạo ảnh lưới tương tự rồi điền vào male (cols, rows).
const NPC_ART = {
  female: { file: "img_npc_nuho.jpg", cols: 7, rows: 5, byRealm: true },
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
