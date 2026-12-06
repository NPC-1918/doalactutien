// ====== NHẬT KÝ CẬP NHẬT ======
// Mỗi lần cập nhật: THÊM một mục vào ĐẦU mảng (mới nhất trên cùng). Khi mở game, bản mới nhất chưa xem sẽ hiện thông báo;
// các bản cũ xem lại ở Nhật kí → Cập nhật. ver: số bản (đổi mỗi lần) · date: ngày · items: các dòng thay đổi
const UPDATES = [
  { ver: "5.1", date: "06/12/2026", title: "Sửa đột phá Độ Kiếp · Tẩy Tủy Quả", items: [
    "Sửa lỗi không đột phá được Độ Kiếp tầng 3 → tầng 4: Độ Kiếp bị giới hạn đúng 3 tầng nên coi như đã chạm đỉnh. Nay Độ Kiếp có 9 tầng, tầng 10 là Độ Kiếp Đại Viên Mãn (đỉnh cao nhất).",
    "Đột phá Độ Kiếp (từ tầng 1 lên tầng 2 … tầng 9 lên Đại Viên Mãn) cần: đủ Tu Vi + Linh thạch + Thần Hồn đạt chuẩn (200) + 1 Tẩy Tủy Quả. Tẩy Tủy Quả bị tiêu hao mỗi lần đột phá (Căn Cốt +1, Đan Độc -20).",
    "Thêm vật phẩm Tẩy Tủy Quả (Linh Quả · Thiên Tài Địa Bảo): bán ở Thảo Dược Phô của Phường Thị, rơi khi hạ yêu thú ở Độ Kiếp.",
    "Giữ nguyên Tẩy Tủy Đan cũ (túi đồ, đan phương, dữ liệu, icon).",
    "Icon mới cho Tẩy Tủy Quả (Túi đồ, cửa tiệm, mô tả chi tiết).",
  ] },
  { ver: "5.0", date: "06/12/2026", title: "Thần Thức · Thần Hồn · Bách nghệ · Hộ Đạo Giả", items: [
    "Thần Thức: bỏ cộng tốc độ tu luyện / tỷ lệ đột phá; cộng điểm thông thạo Bách nghệ; mỗi 100 Thần Thức mở thêm 1 ô điều khiển (vũ khí hoặc pháp bảo).",
    "Thần Thức: tăng sức mạnh phép thuật tinh thần (3 chiêu mới: Thần Thức Kích, Nhiếp Hồn Thuật, Diệt Hồn Chỉ), tăng kháng sát thương tinh thần.",
    "Thần Hồn: là giáp ảo chắn sát thương tinh thần thay khí huyết (thanh Giáp Thần Hồn trong chiến đấu).",
    "Thần Hồn: cần đủ ngưỡng để đột phá đại cảnh giới từ Kim Đan → Nguyên Anh trở lên. Tăng Thần Hồn bằng Dưỡng Hồn Đan, đột phá tầng, nuôi bằng Linh Hồn.",
    "Luân hồi: +0.1% kháng Tâm Ma / chống đoạt xá mỗi lần; Hóa Thần trở lên có nút Đoạt xá khi tọa hóa (+0.1% mỗi 100 lần Luân hồi). Thêm kỳ ngộ Tàn hồn đoạt xá.",
    "Thu hồn: chỉ thu hồn kẻ có Thần Hồn ≥ 100; 100 điểm Thần Hồn = 1 Linh Hồn.",
    "Bách nghệ: thanh thông thạo Luyện Đan / Chế Phù / Trận Pháp / Luyện Khí (Học Đồ → Tông Sư), tăng tỷ lệ thành công, phẩm chất, mở đan phương cao.",
    "NPC và quái đều có cảnh giới; cần Thần Thức đủ mạnh để quét thấy, nếu không hiện ???.",
    "Sự kiện Hộ Đạo Giả: cướp đoạt / sát hại Thiên Tài sẽ gọi Hộ Đạo Giả Độ Kiếp 999 tầng, mạnh gấp 3 lần, luôn đánh trước; sống sót đòn đầu có 50% bỏ chạy.",
    "Thêm Nhật kí cập nhật này (Nhật kí → Cập nhật).",
  ] },
];
