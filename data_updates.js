// ====== NHẬT KÝ CẬP NHẬT ======
// Mỗi lần cập nhật: THÊM một mục vào ĐẦU mảng (mới nhất trên cùng). Khi mở game, bản mới nhất chưa xem sẽ hiện thông báo;
// các bản cũ xem lại ở Nhật kí → Cập nhật. ver: số bản (đổi mỗi lần) · date: ngày · items: các dòng thay đổi
const UPDATES = [
  { ver: "8.3", date: "11/12/2026", title: "Cốt truyện phát sáng", items: [
    "Lời kể hiện dần từng chữ, chữ và hình tỏa hào quang trên nền mực đêm. Chạm màn hình để hiện hết ngay.",
  ] },
  { ver: "8.2", date: "11/12/2026", title: "Vấn Đạo Sơ Tâm: phần mở đầu", items: [
    "Nhân vật mới (kể cả Luân hồi) trải qua 3 chương mở đầu: Khởi Nguyên, Khai Mở (8 tuổi), Bước Ngoặt (16 tuổi), có lựa chọn ảnh hưởng chỉ số và Đạo Tâm.",
    "Mỗi chương có màn mở đầu riêng với ấn son và khung viền. Chương mới thêm sau sẽ tự hiện khi đủ điều kiện.",
  ] },
  { ver: "8.1", date: "11/12/2026", title: "Cốt truyện mở đầu", items: [
    "Tạo nhân vật mới hoặc Luân hồi sẽ có cốt truyện: em bé hiện dần, rồi miêu tả thiên mệnh, rồi từng chặng 8 tuổi, 16 tuổi, nhập đạo. Chạm để tiếp tục, có nút Bỏ qua.",
  ] },
  { ver: "8.0", date: "10/12/2026", title: "Giao diện gọn · Công mới · Ngự linh", items: [
    "Giao diện gọn: khung mảnh hơn, thanh trên / nút / bảng nhỏ lại; thanh tab và tab con nằm một hàng, cuộn ngang được nên thêm tab mới không vỡ khung (css_compact.css).",
    "Công đổi thành THUẦN CÔNG + % CÔNG: công = (thuần công gốc + thuần công trang bị) × (1 + % công). % công của trang bị chỉ còn 20% giá trị cũ, cộng dồn có trần +60%; phần lớn sức mạnh nay là thuần công cố định. Yêu thú cảnh giới cao thêm trâu bò, không còn bị hạ trong 1–2 đòn.",
    "Tu luyện / Bế quan theo THÁNG: tab Tu hành có Tu luyện 1 tháng · 3 tháng · 6 tháng · 1 năm và \"Đến khi đủ\" (dừng đúng tháng đủ linh khí đột phá, không dư thời gian). Cửa sổ Bế quan thêm 1 / 3 / 6 tháng, ô nhập số tháng tùy ý và nút \"Bế quan đến khi vừa đủ\".",
    "Ngự linh (nút 靈 trên thanh trên): Tùy thân · Tất cả · Ấp · Luyện. Thuần phục yêu thú vừa hạ, ấp Linh thú đản (Thanh Long, Huyền Vũ, Chu Tước, Bạch Hổ, Kỳ Lân...), dưỡng, tấn giai, nâng huyết mạch, Luyện hóa.",
    "Ngự thú tham chiến: ra đòn sau mỗi lượt của ngươi, có 25% bị địch đánh thay ngươi. Công pháp ngự thú: sách chiêu cho từng thú và Ngự Thú Quyết (tăng ngự lực, tỉ lệ thuần phục, công thú).",
  ] },
  { ver: "7.2", date: "09/12/2026", title: "Ảnh giao chiến dành cho NPC", items: [
    "Ba ảnh toàn thân nữ tu (Nhân, Long, Ma tộc) giờ dành cho NPC kẻ địch trong giao chiến: img_battle_npc_nu_nhan.png, img_battle_npc_nu_long.png, img_battle_npc_nu_ma.png (đã tách nền, không có sao Gemini). Giới tính và tộc của NPC cố định theo tên; nhóm ma tu hay là Ma tộc.",
    "Nhân vật chính không còn dùng ba ảnh này, tạm hiện chữ Hán của tộc cho đến khi có ảnh riêng (img_battle_player_{nu|nam}_{id tộc}.png).",
  ] },
  { ver: "7.1", date: "09/12/2026", title: "Avatar Ma tộc", items: [
    "Ma tộc có avatar riêng (img_npc_ma.jpg, 6 cột × 5 hàng = 30 ô): bóng mực nữ tu cầm chuông, bùa, kiếm, quạt, lửa ma… Ảnh đã tách thành ô vuông cho khớp khung avatar, không có sao Gemini.",
  ] },
  { ver: "7.0", date: "09/12/2026", title: "Chủng tộc", items: [
    "Thêm 5 chủng tộc, trời định ngẫu nhiên lúc tạo nhân vật và mỗi lần Luân hồi: Nhân tộc, Long tộc, Ma tộc, Hồ tộc, Lộc tộc. Mỗi tộc có avatar riêng và hệ số riêng (tu luyện, khí huyết, công, thọ nguyên, linh thạch đột phá, giá mua, thân pháp, khí vận).",
    "Tab Nhân vật hiện avatar và chủng tộc; chạm vào để xem chi tiết. NPC cũng có tộc (hiện ở hồ sơ Nhân mạch), avatar lấy theo tộc. Ma tu hay thuộc Ma tộc.",
    "Ma tộc vào Ma đạo không cần Ma Khí. Ma tộc chưa có ảnh avatar nên tạm hiện chữ 魔; thêm ảnh lưới rồi điền art trong data_races.js.",
    "Ảnh giao chiến theo tộc: img_battle_player_nu_long.png, img_battle_player_nu_nhan.png. Tộc nào thiếu ảnh thì hiện chữ Hán của tộc.",
  ] },
  { ver: "6.8", date: "09/12/2026", title: "Ảnh giao chiến nữ tu Long tộc", items: [
    "Thêm ảnh nữ tu Long tộc cầm thương (img_battle_player_nu_long.png, nền trong suốt, không có sao Gemini). Ảnh nhân tộc đổi tên thêm bản img_battle_player_nu_nhan.png.",
    "Giao chiến chọn ảnh theo chủng tộc S.race (nhan | long), mặc định nhan; thiếu ảnh thì dùng img_battle_player_nu.png.",
  ] },
  { ver: "6.7", date: "09/12/2026", title: "Ảnh giao chiến nữ tu nhân tộc", items: [
    "Ảnh nữ tu nhân tộc cầm kiếm (bóng mực, nền trong suốt) thay cho hình người chơi nữ trong cảnh giao chiến ở Lịch luyện (img_battle_player_nu.png). Ảnh đã kiểm tra, không có dấu sao Gemini.",
  ] },
  { ver: "6.6", date: "09/12/2026", title: "Avatar nữ nhân tộc", items: [
    "NPC nữ đổi sang avatar nữ nhân tộc (img_npc_nhan_nu.jpg, 6 cột × 5 hàng = 30 ô): bóng mực nữ tu cầm kiếm, quạt, sáo, đàn, cung, đèn lồng… Cảnh giới càng cao càng rút từ hàng dưới.",
    "Ảnh Long tộc, Lộc tộc, hồ tộc vẫn giữ trong thư mục; muốn đổi lại thì sửa NPC_ART.female trong data_relations.js.",
  ] },
  { ver: "6.5", date: "09/12/2026", title: "Avatar Long tộc", items: [
    "NPC nữ đổi sang avatar Long tộc (img_npc_long.jpg, 5 cột × 6 hàng = 30 ô): bóng mực nữ tử có sừng rồng. Cảnh giới càng cao càng rút từ hàng dưới (6 hàng chia đều cho 10 cảnh giới).",
    "Đã xóa dấu sao Gemini trong ảnh. Ảnh Lộc tộc (img_npc_loc.jpg) và hồ tộc (img_npc_nuho.jpg) vẫn giữ; muốn đổi lại thì sửa NPC_ART.female trong data_relations.js.",
  ] },
  { ver: "6.4", date: "09/12/2026", title: "Avatar Lộc tộc", items: [
    "NPC nữ đổi sang avatar Lộc tộc (img_npc_loc.jpg, 6 cột × 5 hàng = 30 ô): bóng mực nữ tử đội sừng hươu. Cảnh giới càng cao càng rút từ hàng dưới.",
    "Ảnh nữ hồ tộc cũ (img_npc_nuho.jpg) vẫn giữ trong thư mục; muốn quay lại thì sửa NPC_ART.female trong data_relations.js.",
  ] },
  { ver: "6.3.1", date: "08/12/2026", title: "Thu nhỏ màn giao chiến", items: [
    "Màn giao chiến gọn hơn (trừ avatar thanh thứ tự): thẻ địch, thẻ nhân vật, thẻ chiêu và nút nhỏ lại, thẻ chiêu tự co và cuộn, nên nút Kết lượt và các nút chức năng luôn thấy trên màn hình thấp hoặc chữ lớn.",
  ] },
  { ver: "6.3", date: "08/12/2026", title: "Huy hiệu tông môn", items: [
    "Mỗi tông môn / thế lực có huy hiệu riêng để phân biệt (màu theo phe, chữ Hán theo tên, khung đổi kiểu), hiện ở tab Tông môn, Khám phá, Tọa độ và hồ sơ Nhân mạch.",
    "Muốn dùng ảnh riêng: để file img_sect_<tên-tông-môn-không-dấu>.png ở thư mục gốc (vd img_sect_linh-van-mon.png), ảnh sẽ phủ lên huy hiệu.",
  ] },
  { ver: "6.2", date: "08/12/2026", title: "Nhân mạch · avatar nữ hồ tộc", items: [
    "Tab Quan hệ đổi thành Nhân mạch: mỗi người có avatar; chạm vào để mở hồ sơ (cảnh giới, tuổi, tu vi, linh căn, thể chất, hảo cảm 5 ô, nơi ở, câu nói) cùng nút Trò chuyện / Tặng quà / Đi tìm / Ra tay.",
    "Hảo cảm từ -100 đến +100, cứ 20 điểm lên một bậc (Xa lạ → Quen biết → Thân thiết → Tri kỷ → Sinh tử chi giao → Chí giao); điểm âm là thù hận, cũng 20 điểm một bậc (Ác cảm → Chán ghét → Cừu địch → Thâm thù đại hận → Bất cộng đới thiên). Đáp lễ ở 40 / 60 / 80.",
    "Trò chuyện có giới hạn: mỗi người tối đa 3 lần mỗi năm (lịch trong game). Hết lượt phải chờ sang năm. Chỉnh bằng TALK_PER_YEAR trong data_relations.js.",
    "NPC nữ dùng avatar nữ hồ tộc (img_npc_nuho.jpg, 35 ô): cảnh giới càng cao càng nhiều đuôi. NPC nam chưa có ảnh, thêm ở NPC_ART.male.",
  ] },
  { ver: "6.1", date: "08/12/2026", title: "Giao chiến hội đồng — giao diện mới", items: [
    "Giao chiến đổi sang màn hình toàn màn hình: thanh thứ tự (ta + tối đa 3 địch, chạm để chọn mục tiêu), thẻ địch, cảnh chiến đấu có ảnh, thẻ nhân vật, thẻ chiêu thức.",
    "ĐÁNH HỘI ĐỒNG: có thể gặp 2–3 kẻ địch cùng lúc (càng lên cảnh giới càng hay gặp bầy); nhiều sự kiện như Thổ phỉ, Bầy sói, Ma tu có đồng bọn đi theo.",
    "Mỗi Hiệp dùng nhiều chiêu (mỗi chiêu 1 lần/hiệp, tốn linh lực), rồi bấm Kết lượt. Linh lực hồi 1/3 mỗi hiệp. Chiêu tấn công cao cấp đánh 2 mục tiêu hoặc toàn thể.",
    "Nút mới: Nhật ký, Túi (uống đan), Thiêu đốt (bí thuật), Thoát thân, Tự (tự động, dừng khi khí huyết dưới 15%).",
    "Ảnh cảnh chiến đấu thay được bằng file: xem bảng BATTLE_ART trong data_battle.js.",
  ] },
  { ver: "6.0", date: "08/12/2026", title: "Nền mới cho tab Lịch luyện", items: [
    "Tab Lịch luyện có ảnh nền riêng: tiên sơn bốc cháy, thác nước và thần quang giao tranh trên bầu trời đỏ (bg_lichluyen.jpg). Giao chiến trong Lịch luyện cũng dùng nền này.",
  ] },
  { ver: "5.9", date: "07/12/2026", title: "Nền mới cho tab Tu hành", items: [
    "Tab Tu hành có ảnh nền riêng: sơn đạo đá giữa vách núi, thác nước và đảo đá lơ lửng (bg_tuluyen.jpg). Các tab khác giữ nền cũ.",
  ] },
  { ver: "5.8", date: "07/12/2026", title: "Luân hồi · Đạo Duyên · Đặc quyền · Cân bằng đột phá", items: [
    "Luân hồi đổi cách tính: thưởng theo THÀNH TÍCH đời trước chứ không theo số lần. Mỗi đời nhận điểm Đạo Duyên theo cảnh giới cao nhất đạt được; chết sớm gần như không được gì, chỉ phần vượt kỷ lục cũ được tính đủ (đời chỉ bằng mức cũ nhận 25%).",
    "Đạo Duyên đổi sang cấp theo đường cong có trần: tối đa cấp 20 (Thần Hồn +20%), nên luân hồi hàng chục lần không còn làm người chơi mạnh vô hạn. Kẻ địch cũng dừng tăng ở mức trần. Save cũ có nhiều lần luân hồi sẽ bị kẹp xuống trần ở lần luân hồi kế tiếp.",
    "Thêm 3 đặc quyền chiều ngang (Cài đặt → Đặc quyền Đạo Duyên), mua bằng Duyên Điểm nhận mỗi lần luân hồi, mua một lần dùng mãi: Ký Ức Bảo Vật (giữ lại 1 món trang bị sang kiếp sau), Thiên Mệnh Kép (trắc linh căn 2 lần, nhận cái tốt hơn), Ô Chiến Đấu Thứ Tư (thêm 1 ô chiêu tấn công).",
    "Tỉ lệ đột phá được nâng: sàn từ 30% lên 55%, mức giảm theo cảnh giới nhẹ hơn (ví dụ đột phá Hóa Thần ở tầng 3: 34% → 72%).",
    "Đột phá không còn đòi Thần Hồn tối thiểu.",
    "Bổng lộc tông môn không còn bị giảm ×0.35 như các nguồn thu linh thạch khác: nhận đúng số hiển thị ở bảng Tông Môn.",
    "Nhãn Luân hồi ở thanh trên và bảng chỉ số đổi thành \"Đạo Duyên cấp N\".",
  ] },
  { ver: "5.7", date: "07/12/2026", title: "Ô chiến đấu · Công pháp tấn công", items: [
    "Trong trận giờ có ô chiêu thức riêng: 3 ô chiêu tấn công + 2 ô chiêu phòng ngự (thay cho danh sách chiêu cũ, Hổ Quyền nằm ở ô tấn công 1). Chiêu thân pháp, bí thuật, ngưng thần và kỹ năng phi chu vẫn hiện như cũ.",
    "Lắp / tháo chiêu ở tab Công pháp: chạm chiêu để lắp vào ô trống đầu tiên, chạm nút ✕ ở khung Ô chiến đấu để tháo. Save cũ tự chuyển chiêu tấn công / phòng ngự đang trang bị sang ô mới (thừa thì tháo ra, vẫn còn trong danh sách đã học).",
    "Huyền Thiên Kiếm Tông Tâm Pháp đổi thành Huyền Thiên Kiếm Điển — công pháp tấn công, vẫn tu luyện như tâm pháp (giữ id và tiến độ cũ) nhưng kèm 4 chiêu: Huyền Thiên Phi Kiếm, Kiếm Khí Hoành Không, Vạn Kiếm Quy Tông (tấn công), Kiếm Tráo Hộ Thân (phòng ngự).",
    "Chiêu của công pháp tấn công tự có khi học công pháp, chỉ lắp vào ô chiến đấu được khi đang tu luyện công pháp đó; Tán Công Trùng Tu bỏ công pháp thì mất luôn các chiêu kèm theo.",
  ] },
  { ver: "5.6", date: "07/12/2026", title: "Ô Phi chu · Tăng tốc di chuyển · Kỹ năng phi chu", items: [
    "Phi chu giờ có 3 kỹ năng mỗi chiếc (hộ thể, tấn công, hoặc tăng sát thương). Chọn kỹ năng mang vào trận ở tab Công pháp → mục Phi chu kỹ (2 ô, Luyện Hư trở lên 3 ô).",
    "Thêm ô trang bị Phi chu (10 phi chu từ Thanh Mộc Tiểu Chu tới Hỗn Độn Hư Không Thần Chu), icon trong img_equips_sheet3.jpg.",
    "Phi chu tăng tốc di chuyển: +30% (Phàm Nhân) tới +1000% (Độ Kiếp) tốc độ đi giữa các địa điểm; đi nhanh hơn cũng ít bị phục kích dọc đường hơn. Chỉnh ở BOAT_SPEED (data_equip.js).",
    "Mỗi phi chu mang một kỹ năng chiến đấu riêng (hộ thể hoặc đòn tấn công có choáng / thiêu đốt), tự có khi đang đứng trên phi chu, hiện thành nút trong trận và dùng được khi Tự động chiến đấu. Không cần học, không lên thông thạo.",
    "Mua ở tiệm Binh Khí (bậc Trúc Cơ trở xuống), bậc cao ở Đại hội đấu giá. Ma Cốt Phương Chu có aura đỏ.",
  ] },
  { ver: "5.5", date: "07/12/2026", title: "Ô Quần · Ô Giày · Icon giáp · Aura", items: [
    "Thêm 2 ô trang bị: Quần và Giày (tổng 7 ô cố định). Quần cộng khí huyết / giảm sát thương; Giày cộng khí huyết, giảm sát thương nhẹ và Thân Pháp (né đòn, đào tẩu dễ hơn). Mua ở tiệm Binh Khí (bậc Trúc Cơ trở xuống), bậc cao ở Đại hội đấu giá. Save cũ tự có ô mới.",
    "Giảm sát thương tối đa từ trang bị nâng từ 60% lên 70% (vì thêm ô).",
    "Đổi icon toàn bộ giáp trụ sang bộ mới (img_equips_sheet2.jpg). Thêm 13 áo / giáp, 26 quần, 10 giày mới từ Phàm Nhân tới Độ Kiếp.",
    "Aura: trang bị có icon tối màu (áo bào đen, quần ma, giày U Minh, đao / kiếm sắt đen…) có viền sáng nhấp nháy. Thêm icon vào EQ_AURA (data_equip.js) để bật aura.",
  ] },
  { ver: "5.4", date: "07/12/2026", title: "Icon trang bị mới · Thêm trang bị", items: [
    "Đổi icon trang bị sang bộ mới: gộp trong 1 ảnh img_equips_sheet.jpg (lưới 8×5). Vũ khí / pháp bảo đang có đều có icon; icon dùng lại được đổi sắc theo bậc. Giáp trụ chưa có icon.",
    "Thêm 13 vũ khí mới (côn, xoa, phủ, kích, trượng, roi, Thanh Ngọc Phi Kiếm) và 13 pháp bảo mới (tiêu, quạt, cầm, bút, phất trần, hồ lô, chuông, kỳ) từ Luyện Khí tới Luyện Hư. Chỉ số tính theo bậc ở data_equip.js (NEW_GEAR).",
  ] },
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
