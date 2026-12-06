// ====== THỂ CHẤT ======
// w tỉ lệ · qi tốc tu · hp khí huyết · dmg công · def nhân sát thương nhận vào (nhỏ = cứng) · stone nhân linh thạch đột phá · tam nhân thiệt hại Tâm Ma
// Mở rộng: can/thanMul/thucMul/vanMul (nhân chỉ số gốc) · vanCap · ngo (Ngộ Tính) · price (giá) · alch (+tỉ lệ luyện đan) · kiep (nhân tỉ lệ thất bại thiên kiếp)
// toxMul (nhân Đan Độc) · lifeCap (thọ tối đa trước Trúc Cơ) · cờ: doom hunted duel calam foresee poison devour cold noPill noWeapon
const PHYSIQUES = [
  { name: "Phàm Thai Nhục Thể", desc: "Thân thể bình thường, không có gì đặc biệt.", w: 40, qi: 1, hp: 1, dmg: 1, def: 1, stone: 1, tam: 1 },
  { name: "Tiên Thiên Đạo Thể", desc: "Thân hợp đại đạo: tu luyện ×1.8, Ngộ Tính cao, ít bị Tâm Ma.", w: 4, qi: 1.8, hp: 1.1, dmg: 1, def: 0.9, stone: 1, tam: 0.5, ngo: 1.3 },
  { name: "Hoang Cổ Thánh Thể", desc: "Nhục thân vô địch: khí huyết ×2, công ×1.5, nhưng tu luyện chậm, đột phá tốn gấp đôi linh thạch.", w: 4, qi: 0.8, hp: 2, dmg: 1.5, def: 0.7, stone: 2, tam: 1 },
  { name: "Chí Tôn Cốt", desc: "Xương chí tôn: tu luyện ×1.5, căn cốt cao — kẻ khác luôn muốn đoạt cốt.", w: 3, qi: 1.5, hp: 1.3, dmg: 1.3, def: 0.8, stone: 1, tam: 1, can: 1.3, hunted: true, organ: "chi-ton-cot" },
  { name: "Ma Thai", desc: "Sinh ra mang ma tính: tu luyện ×1.7 nhưng Tâm Ma nặng, thiên kiếp khắc nghiệt.", w: 4, qi: 1.7, hp: 1.2, dmg: 1.2, def: 1, stone: 1, tam: 1.3, kiep: 1.5 },
  { name: "Thiên Sát Cô Tinh Thể", desc: "Khắc lục thân: mất hết gia sản, khí vận thấp — nhưng tu luyện ×1.5, công ×1.4.", w: 3, qi: 1.5, hp: 1, dmg: 1.4, def: 1, stone: 1, tam: 1, doom: true, vanCap: 30 },
  { name: "Nghịch Thiên Tội Huyết", desc: "Trời không dung: tu luyện ×2, nhưng thiên tai liên miên, thiên kiếp nặng.", w: 3, qi: 2, hp: 1, dmg: 1.1, def: 1, stone: 1, tam: 1, calam: true, kiep: 1.5 },
  { name: "Tuyệt Mạch Tử Thể", desc: "Kinh mạch đứt đoạn: chỉ sống tới 30 tuổi nếu chưa Trúc Cơ, đan hồi phục vô dụng — nhưng tu luyện ×2.2.", w: 3, qi: 2.2, hp: 0.9, dmg: 1, def: 1, stone: 1, tam: 1, lifeCap: 30, noPill: true },
  { name: "Cửu Âm Tuyệt Mạch", desc: "Hàn độc trong người: phải áp chế liên tục, nếu không mất khí huyết mỗi năm. Tu luyện ×2, Thần Thức cao.", w: 3, qi: 2, hp: 1, dmg: 1.1, def: 1, stone: 1, tam: 1, thucMul: 1.3, cold: true },
  { name: "Bất Diệt Kiếm Thai", desc: "Thân là kiếm: công ×1.8, không dùng pháp khí, kiếm tu khắp nơi tìm đến khiêu chiến.", w: 3, qi: 1.2, hp: 1, dmg: 1.8, def: 0.9, stone: 1, tam: 1, duel: true, noWeapon: true },
  { name: "Vạn Độc Bất Xâm Thể", desc: "Miễn nhiễm độc: Đan Độc tích ít, đòn đánh kèm độc, luyện đan dễ hơn.", w: 3, qi: 1.1, hp: 1.2, dmg: 1, def: 0.9, stone: 1, tam: 1, poison: true, alch: 0.15, toxMul: 0.3 },
  { name: "Thiên Cơ Linh Lung Tâm", desc: "Thấu thiên cơ: tránh được hung hiểm, Thần Thức & Ngộ Tính cao, nhưng thân thể yếu.", w: 3, qi: 1.3, hp: 0.8, dmg: 0.9, def: 1, stone: 1, tam: 0.8, thucMul: 1.5, ngo: 1.5, vanMul: 1.2, foresee: true },
  { name: "Thái Cổ Thôn Phệ Thể", desc: "Thôn phệ xác địch để tăng tu vi và khí huyết, nhưng tích Ma Khí.", w: 3, qi: 1.2, hp: 1.1, dmg: 1.1, def: 1, stone: 1, tam: 1, devour: true },
  { name: "Trùng Đồng Vô Địch", desc: "Sinh ra đã có Trùng Đồng (tự nhận miễn phí ô Trùng Đồng): tu luyện ×1.5, công ×1.3, Thần Thức cao — nhưng kẻ địch mạnh hơn 10%.", w: 3, qi: 1.5, hp: 1.1, dmg: 1.3, def: 0.9, stone: 1, tam: 0.9, thucMul: 1.4, organ: "trung-dong" },
  // Thể chất mở khóa khi sở hữu đủ Trùng Đồng + Chí Tôn Cốt trong cùng một kiếp (cộng dồn với thể chất gốc). w: 0 = không bao giờ random lúc tạo nhân vật.
  { name: "Song Tuyệt Chí Tôn Thể", desc: "Trùng Đồng hợp Chí Tôn Cốt: mọi mặt đều vượt trội.", w: 0, qi: 1.4, hp: 1.3, dmg: 1.3, def: 0.9, stone: 1, tam: 0.8, thucMul: 1.2, can: 1.1, dual: true },
];
