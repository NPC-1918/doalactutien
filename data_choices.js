// ====== SỰ KIỆN LỰA CHỌN A–F + ĐẠO TÂM VẤN ĐÁP ======
// Thêm sự kiện: thêm một khối vào CHOICES, không cần sửa code.
// Sự kiện: id, title, text, w (trọng số), minRealm / maxRealm (cảnh giới), opts: các lựa chọn A, B, C...
// Lựa chọn: text, hint (chú thích nhỏ, tùy chọn), req (điều kiện), fx (hiệu ứng)
//   req: { stone: n } và { gong: n } sẽ bị trừ khi chọn · { van, can, than, ngo, realm }: ngưỡng tối thiểu
//   fx : text, cls (good/bad/gold) · qi, stone (nhân theo cảnh giới) · gong · hp (tỉ lệ khí huyết tối đa, âm = mất)
//        van, can, than, thuc, ma, tam, toxin · title: "wanted" | "maDau" · fight: { mul, loot, name }
//        chance (xác suất 0–1) + by: { stat, per } (cộng thêm theo chỉ số) + ok: {fx} + no: {fx}
//        daoCut (giảm sát thương khi đột phá thất bại) · daoWin (thưởng khi vượt Thiên Kiếp)
const CHOICES = [
  { id: "xac", w: 3, minRealm: 0, title: "Xác tu sĩ bên đường",
    text: "Giữa khe núi nằm một thi thể tu sĩ, túi trữ vật còn đeo bên hông. Quanh đây không một bóng người.",
    opts: [
      { text: "Lục soát túi trữ vật", hint: "70% an toàn", fx: { chance: 0.7, ok: { text: "Tìm được ít linh thạch và đan dược vụn.", stone: 30, cls: "gold" }, no: { text: "Túi có cấm chế, bị phản chấn!", hp: -0.25, cls: "bad" } } },
      { text: "Chôn cất tử tế", hint: "Khí vận, Đạo Tâm", fx: { text: "Ngươi chôn xác, thắp một nén hương. Lòng nhẹ nhõm.", van: 3, tam: 2, cls: "good" } },
      { text: "Vơ vét sạch rồi phi tang", hint: "Nhiều linh thạch, bị truy sát", fx: { text: "Ngươi vơ vét tất cả, nhưng có kẻ đã nhìn thấy.", stone: 80, ma: 5, title: "wanted", cls: "gold" } },
    ] },
  { id: "dongphu", w: 3, minRealm: 0, title: "Cổ động phủ",
    text: "Sau thác nước lộ ra một cửa đá khắc trận văn cổ. Bên trong linh khí nồng đậm.",
    opts: [
      { text: "Cưỡng phá cấm chế", hint: "Mất khí huyết, nhiều linh khí", fx: { text: "Cấm chế vỡ tung, ngươi trọng thương nhưng thu được cơ duyên lớn.", hp: -0.4, qi: 60, cls: "gold" } },
      { text: "Dùng linh thạch mở trận", req: { stone: 30 }, fx: { text: "Trận pháp mở ra êm thấm, ngươi ngồi ngộ đạo một hồi lâu.", qi: 40, cls: "good" } },
      { text: "Quan sát rồi rời đi", fx: { text: "Ngươi ghi nhớ vị trí rồi rời đi, không mạo hiểm.", tam: 1 } },
    ] },
  { id: "madao", w: 2, minRealm: 1, title: "Ma đạo truyền thừa",
    text: "Một ngọc giản đen nằm trong hố đá, ma khí cuồn cuộn. Bên trong là truyền thừa của một đại ma đầu.",
    opts: [
      { text: "Tiếp nhận truyền thừa", hint: "Linh khí lớn, +20 Ma Khí", fx: { text: "Ma công nhập thể! Tu vi tăng vọt nhưng tâm tính đổi khác.", qi: 120, ma: 20, title: "maDau", cls: "gold" } },
      { text: "Bóp nát ngọc giản", hint: "Đạo Tâm vững", fx: { text: "Ngươi bóp nát ngọc giản, ma khí tan đi. Đạo tâm thêm vững.", tam: 4, van: 2, cls: "good" } },
      { text: "Đem bán ở Chợ Đen", fx: { text: "Chợ Đen trả giá hời cho món đồ cấm này.", stone: 100, cls: "gold" } },
    ] },
  { id: "thu", w: 3, minRealm: 0, title: "Yêu thú trọng thương",
    text: "Một con yêu thú nằm thoi thóp bên suối, mắt vẫn còn tia sáng linh tính.",
    opts: [
      { text: "Giết lấy nội đan", hint: "Đánh nó khi yếu, thưởng gấp đôi", fx: { text: "Ngươi ra tay dứt khoát.", fight: { mul: 0.5, loot: 2 } } },
      { text: "Cứu chữa", req: { stone: 20 }, hint: "Khí vận", fx: { text: "Yêu thú dùng đầu cọ vào tay ngươi rồi lặng lẽ biến mất. Khí vận tăng.", van: 5, tam: 2, cls: "good" } },
      { text: "Bỏ đi", fx: { text: "Ngươi lặng lẽ rời khỏi, không dính nhân quả." } },
    ] },
  { id: "cauviet", w: 2, minRealm: 0, title: "Đồng đạo cầu cứu",
    text: "Một tu sĩ bị thương bò ra khỏi bụi rậm, van xin ngươi che chở, phía sau có tiếng truy binh.",
    opts: [
      { text: "Ra tay giúp đỡ", hint: "Có thể bị thương", fx: { chance: 0.6, by: { stat: "than", per: 0.005 }, ok: { text: "Ngươi đẩy lùi truy binh, người được cứu tặng quà tạ ơn.", stone: 50, van: 3, cls: "good" }, no: { text: "Truy binh mạnh hơn dự đoán, ngươi bị thương mà không được gì.", hp: -0.3, cls: "bad" } } },
      { text: "Từ chối, quay đi", fx: { text: "Ngươi quay đi, tiếng kêu phía sau tắt dần.", tam: -2 } },
      { text: "Thừa cơ cướp đồ", hint: "Bị truy sát", fx: { text: "Ngươi cướp túi trữ vật của kẻ sắp chết.", stone: 70, ma: 8, title: "wanted", cls: "gold" } },
    ] },
  { id: "baovat", w: 2, minRealm: 1, title: "Bảo vật có kẻ canh giữ",
    text: "Một gốc thiên tài địa bảo mọc giữa vực, một con yêu thú lớn đang canh giữ.",
    opts: [
      { text: "Chính diện giao chiến", hint: "Địch mạnh, thưởng gấp ba", fx: { text: "Ngươi rút binh khí lao tới.", fight: { mul: 1.4, loot: 3 } } },
      { text: "Lén trộm lúc nó ngủ", req: { than: 12 }, hint: "Thân pháp càng cao càng dễ", fx: { chance: 0.5, by: { stat: "than", per: 0.01 }, ok: { text: "Ngươi lướt qua không gây tiếng động, hái được bảo vật.", qi: 70, stone: 30, cls: "gold" }, no: { text: "Yêu thú tỉnh dậy, ngươi chạy thoát trong thảm hại.", hp: -0.35, cls: "bad" } } },
      { text: "Bỏ qua", fx: { text: "Ngươi cân nhắc rồi quyết định không liều." } },
    ] },
  { id: "daugia", w: 2, minRealm: 1, title: "Hội đấu giá ngầm",
    text: "Người lạ mời ngươi vào một hội đấu giá bí mật trong hang. Vật phẩm cuối cùng là một viên ngọc phát sáng mờ.",
    opts: [
      { text: "Đấu giá bằng linh thạch", req: { stone: 100 }, fx: { chance: 0.75, ok: { text: "Viên ngọc chứa ký ức một đại năng, ngươi lĩnh ngộ được rất nhiều.", qi: 100, thuc: 1, cls: "gold" }, no: { text: "Ngọc chỉ là đồ giả. Ngươi mất tiền oan.", cls: "bad" } } },
      { text: "Ngồi xem rồi về", fx: { text: "Ngươi nghe được vài tin đồn thú vị.", van: 1 } },
    ] },
  { id: "tuyen", w: 2, minRealm: 0, title: "Suối nước nóng linh khí",
    text: "Một mạch suối ấm tỏa hơi linh khí. Ngâm mình sẽ rất dễ chịu, nhưng nước có màu hơi lạ.",
    opts: [
      { text: "Ngâm mình", hint: "Hồi phục, nhưng có rủi ro", fx: { chance: 0.7, ok: { text: "Cơ thể thư thái, Đan Độc tan bớt.", toxin: -25, hp: 0.3, cls: "good" }, no: { text: "Nước có độc nhẹ, ngươi phải vận công trục xuất.", toxin: 15, hp: -0.1, cls: "bad" } } },
      { text: "Lấy bình múc nước mang đi", fx: { text: "Ngươi múc đầy một bình, bán được ít linh thạch.", stone: 20, cls: "gold" } },
    ] },
];

// ====== ĐẠO TÂM VẤN ĐÁP (xuất hiện trước Thiên Kiếp khi đột phá đại cảnh giới từ Kim Đan trở lên) ======
const DAO_QS = [
  { id: "dao1", title: "Đạo Tâm Vấn Đáp",
    text: "Thiên Kiếp sắp giáng. Tâm ma hiện hình, hỏi: ngươi tu tiên vì điều gì?",
    opts: [
      { text: "Cầu trường sinh bất tử", hint: "Giảm thương tổn nếu thất bại", fx: { text: "Đạo tâm hướng về trường sinh, lòng vững vàng.", tam: 5, daoCut: 0.2, cls: "good" } },
      { text: "Nghịch thiên cải mệnh", hint: "Được ăn cả, ngã về không", fx: { chance: 0.5, ok: { text: "Ý chí nghịch thiên chấn động trời đất!", tam: 8, daoWin: true, cls: "gold" }, no: { text: "Tâm ma cười nhạo ý chí ngông cuồng của ngươi.", tam: -5, ma: 5, cls: "bad" } } },
      { text: "Cầu một chữ an nhiên", hint: "Giảm thương tổn mạnh", fx: { text: "Đạo tâm tĩnh lặng như mặt nước.", tam: 8, daoCut: 0.3, cls: "good" } },
      { text: "Chính ta cũng không biết", fx: { text: "Tâm ma lay động, đạo tâm có chút hoang mang.", tam: -3, cls: "bad" } },
    ] },
  { id: "dao2", title: "Đạo Tâm Vấn Đáp",
    text: "Trong hư không vang lên giọng nói: nếu phải chọn giữa chứng đạo và người thân của ngươi, ngươi chọn gì?",
    opts: [
      { text: "Chọn người thân", fx: { text: "Ngươi giữ vững tình nghĩa. Đạo tâm vẹn toàn.", tam: 7, daoCut: 0.25, van: 2, cls: "good" } },
      { text: "Chọn chứng đạo", hint: "Mạo hiểm", fx: { chance: 0.4, ok: { text: "Đạo tâm kiên định, thiên địa thừa nhận!", tam: 6, daoWin: true, cls: "gold" }, no: { text: "Lạnh lùng quá mức, tâm ma thừa cơ xâm nhập.", tam: -6, ma: 8, cls: "bad" } } },
      { text: "Cả hai ta đều giữ", hint: "Cần Ngộ Tính cao", req: { ngo: 15 }, fx: { text: "Ngươi đáp: đạo không cần hy sinh ai. Tâm ma tan biến.", tam: 10, daoCut: 0.35, daoWin: true, cls: "gold" } },
    ] },
  { id: "dao3", title: "Đạo Tâm Vấn Đáp",
    text: "Tâm ma hiện thành hình dáng của chính ngươi: ngươi dám nhìn lại những việc từng làm không?",
    opts: [
      { text: "Dám nhìn thẳng", fx: { text: "Ngươi nhìn thẳng quá khứ, không né tránh.", tam: 6, daoCut: 0.2, cls: "good" } },
      { text: "Phủ nhận tất cả", fx: { text: "Tâm ma cười lớn. Đạo tâm lung lay.", tam: -4, ma: 3, cls: "bad" } },
      { text: "Chém tan tâm ma", hint: "Cần thể chất tốt", req: { can: 25 }, fx: { chance: 0.55, ok: { text: "Một kiếm chém tan tâm ma, đạo tâm sáng như gương!", tam: 8, daoWin: true, cls: "gold" }, no: { text: "Tâm ma tan rồi lại tụ, ngươi hao tổn khí huyết.", hp: -0.3, tam: -2, cls: "bad" } } },
    ] },
];
