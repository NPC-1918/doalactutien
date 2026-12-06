// ====== LINH CĂN ====== w: tỉ lệ xuất hiện · speed: tốc độ tu luyện · dmg: công · brk: cộng tỉ lệ đột phá Trúc Cơ · pill: hiệu quả đan · hidden: ẩn Hỗn Độn Linh Căn
// Mục đầu tiên (chỉ số 0) là Tạp Linh Căn: học mọi hệ không bị lệch.
const ROOTS = [
  { name: "Ngũ Hành Tạp Linh Căn", desc: "Tu luyện chậm, đột phá khó, nhưng hợp mọi hệ và dùng đan tốt hơn.", w: 40, speed: 0.7, dmg: 1, brk: -0.1, pill: 1.2 },
  { name: "Chân Linh Căn", desc: "Linh căn bình thường, ổn định.", w: 30, speed: 1, dmg: 1, brk: 0, pill: 1 },
  { name: "Thiên Linh Căn", desc: "Thiên tài vạn người có một: tu luyện ×2, dễ Trúc Cơ.", w: 5, speed: 2, dmg: 1.1, brk: 0.2, pill: 1 },
  { name: "Biến Dị Linh Căn", desc: "Dị hệ Lôi/Phong/Băng/Quang/Ám: tu luyện ×1.5, công +30%.", w: 10, speed: 1.5, dmg: 1.3, brk: 0.1, pill: 1 },
  { name: "Phế Linh Căn", desc: "Bị coi là phế vật... nhưng dường như ẩn giấu điều gì đó.", w: 15, speed: 0.4, dmg: 0.9, brk: -0.2, pill: 1, hidden: true },
];
