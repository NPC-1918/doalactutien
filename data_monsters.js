// elem: 0 Kim · 1 Mộc · 2 Thổ · 3 Thủy · 4 Hỏa · minRealm: cảnh giới thấp nhất gặp được
const MONSTERS = [
  { name: "Sói Hoang", elem: 1,        minRealm: 0, atk: 6,      hp: 30,      loot: 8 },
  { name: "Yêu Hổ", elem: 0,           minRealm: 1, atk: 25,     hp: 120,     loot: 40 },
  { name: "Thạch Yêu", elem: 2,        minRealm: 2, atk: 90,     hp: 500,     loot: 200 },
  { name: "Giao Long", psy: 0.1, elem: 3,        minRealm: 3, atk: 350,    hp: 2500,    loot: 1000 },
  { name: "Ma Tôn", psy: 0.5, elem: 4,           minRealm: 4, atk: 1200,   hp: 9000,    loot: 5000 },
  { name: "Cửu Vĩ Thiên Hồ", psy: 0.5, elem: 4,  minRealm: 5, atk: 4000,   hp: 30000,   loot: 18000 },
  { name: "Huyền Vũ Cổ Thú", psy: 0.2, elem: 3,  minRealm: 6, atk: 12000,  hp: 90000,   loot: 60000 },
  { name: "Thôn Thiên Mãng", psy: 0.3, elem: 2,  minRealm: 7, atk: 35000,  hp: 250000,  loot: 200000 },
  { name: "Kim Sí Đại Bằng", psy: 0.2, elem: 0,  minRealm: 8, atk: 100000, hp: 700000,  loot: 600000 },
  { name: "Thiên Kiếp Hóa Thân", psy: 0.4, elem: 1, minRealm: 9, atk: 300000, hp: 2000000, loot: 2000000 },
];
