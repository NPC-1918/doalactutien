// ====== NHẬT KÝ CẬP NHẬT ======
// Mỗi lần cập nhật: THÊM một mục vào ĐẦU mảng (mới nhất trên cùng). Khi mở game, bản mới nhất chưa xem sẽ hiện thông báo;
// các bản cũ xem lại ở Nhật kí → Cập nhật. ver: số bản (đổi mỗi lần) · date: ngày · items: các dòng thay đổi
const UPDATES = [
  { ver: "5.3", date: "07/12/2026", title: "Công pháp mới · Icon · Thần Thức · Nhân vật lần đầu", items: [
    "Nhân vật luôn hoàn toàn ngẫu nhiên (xuất thân, giới tính, linh căn, thể chất) ở mọi lần: lần đầu, tạo mới và luân hồi, không được chọn hay trắc lại.",
    "Đổi toàn bộ icon công pháp sang bộ sách mới: gộp trong 1 ảnh duy nhất img_skills_sheet.jpg (không cần 100 file lẻ).",
    "Thêm hơn 150 công pháp mới: 10 hệ (Kim, Mộc, Thổ, Thủy, Hỏa + dị hệ Lôi, Phong, Băng, Quang, Ám) × tâm pháp / công kích / phòng thủ × 5 bậc, cùng 9 công pháp đặc biệt (Luân Hồi Chuyển Sinh Quyết, Hỗn Đôn Thanh Liên Công, Âm Dương Đại Đạo Quyết…).",
    "Dị hệ: Lôi → Phong → Băng → Lôi, Quang ⇄ Ám khắc nhau (+25% sát thương). Biến Dị Linh Căn nay mang dị hệ. Ma Tôn hệ Ám, Thiên Kiếp Hóa Thân hệ Lôi.",
    "Công pháp Thần Thức: chiêu Ngưng Thần (Ngưng Thần Quyết, Thần Niệm Quán Thể, Linh Đài Minh Kính Thuật, Vạn Pháp Đồng Niệm Quyết, Đại Diễn Thiên Cơ Thuật) tăng sát thương vài đòn, mạnh theo Thần Thức. Chiêu sát thương Thần Thức mới: hệ Ám, Kiếm Tâm Thông Minh Quyết, Thần Niệm Phá Hư, Thái Hư Thần Niệm Trảm.",
    "Cân bằng: công pháp mọi hệ cùng bậc có chỉ số xấp xỉ nhau (mỗi hệ một nét riêng). Chỉnh ở T_MAIN, T_ATK, T_DEF, E_FLAVOR (data_skills2.js).",
    "Tàng Kinh Các: mặc định chỉ hiện công pháp hợp hệ linh căn; có nút đổi sang Mọi hệ.",
  ] },
  { ver: "5.2", date: "06/12/2026", title: "Cân bằng kinh tế · Linh Tuyền · Đấu giá", items: [
    "Linh thạch lạm phát: mọi nguồn thu linh thạch (đánh quái, kỳ ngộ, nhiệm vụ, bổng lộc, thám hiểm, sự kiện…) giảm còn khoảng 35%. Chỉnh ở STONE_MUL (js_models_stats.js).",
    "Tu luyện nhanh quá: linh khí nhận từ Tu luyện, Bế quan, Tàng Kinh Các giảm còn 40%. Chỉnh ở TRAIN_RATE.",
    "Sự kiện Cơ duyên: 10% mỗi lần tham gia được ban thêm 1–2 điểm một chỉ số ngẫu nhiên (Căn Cốt / Khí Vận / Thân Pháp / Thần Thức). Chỉnh ở COD_STAT_P.",
    "Linh Tuyền đổi cơ chế: tốn linh thạch tăng theo Căn Cốt, nghỉ 3 năm giữa 2 lần ngâm; luôn giảm 30 Đan Độc nhưng Căn Cốt chỉ +1 theo xác suất (giảm dần khi Căn Cốt cao, khí vận giúp thêm).",
    "Căn Cốt đột phá: nút Đột phá nay luôn hiện Căn cốt hiện có / cần có (18 × bậc cảnh giới) khi đứng ở tầng cuối.",
    "Trang bị: tiệm thường chỉ bán tới bậc Huyền Thiết (Trúc Cơ), ít món hơn và giá ×3. Trang bị VIP (Kim Đan trở lên) chỉ có ở Đại hội đấu giá (sự kiện Cơ duyên): mỗi lần ra 3 món, hỏi mua từng món.",
    "Tiệm bán ít đan dược hơn (Tạp Hóa chỉ còn đan hồi phục). Tạp Hóa thêm đồ linh tinh dùng ngay: Thịt Heo Kho, Bánh Bao, Cháo Gà, Gà Nướng, Rượu Gạo, Trà Cúc, Nước Suối.",
    "Vũ khí quá mạnh: bonus công của vũ khí / pháp bảo hạ mạnh (bậc cao nhất từ +500% xuống ~+115%). Các ô điều khiển phụ (mở thêm mỗi 100 Thần Thức) nay chỉ phát huy 25% công / khí huyết / giảm sát thương. Chỉnh ở TIER_ATK (data_equip.js) và CTL_W (js_models_arts.js).",
    "Quái quá yếu: yêu thú và kẻ địch gốc nay có gấp đôi khí huyết, công ×1.5. Mỗi lần Luân hồi, mọi kẻ địch / NPC mạnh thêm 5% khí huyết và công (cộng dồn các kiếp). Chỉnh ở MON_HP_MUL, MON_ATK_MUL, LH_FOE (js_models_stats.js).",
    "Chiến lợi phẩm: thắng trận có thể Xẻ xác yêu thú (thịt, da, xương) hoặc Lục soát kẻ địch là người (đồ lặt vặt) ở tab Lịch luyện → Khám phá, mất 1 ngày. Bán ở Tạp Hóa: chạm để bán 1, giữ để bán hết.",
    "Trộm đồ: trong cửa tiệm có nút Trộm đồ (mỗi nơi 1 lần/năm). Thành công dựa vào Thân pháp + Khí vận, được 1–2 tang vật (Ma Khí +1) mang bán ở Tạp Hóa. Bị bắt: phạt 20% linh thạch, mất 20% khí huyết, Ma Khí +2, Khí Vận -2, bị cấm vào các tiệm nơi đó 2 năm.",
    "Chống lạm phát chiến lợi phẩm: giá thu mua thấp, mỗi món bán ra làm giá nơi đó tụt 6% (hồi 3 món mỗi năm), thấp nhất còn 20%. Chỉnh ở MAT_KINDS, MAT_GLUT, MAT_REC (js_models_stats.js).",
    "Khi có bản cập nhật mới, game ghi thêm một dòng vào Nhật kí.",
  ] },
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
