// ====== CHIẾN ĐẤU HỘI ĐỒNG (v6.1): cấu hình ảnh cảnh chiến đấu, cân bằng bầy địch, kiểu đánh của chiêu thức ======
// Luật chơi: js_systems_combat.js · giao diện: js_views_battlePanel.js + css_battle.css

// ---- ẢNH CẢNH CHIẾN ĐẤU (muốn thay ảnh: chỉ cần ĐÈ file cùng tên ở thư mục gốc, hoặc sửa tên file ở bảng này) ----
// Mỗi mục là danh sách tên file thử lần lượt từ trên xuống; thiếu file thì thử cái kế tiếp; hết file thì vẽ chữ Hán mờ thay ảnh.
// Ký hiệu {…} được thay bằng: {g} nam | nu · {realm} cảnh giới người chơi (vd luyen-khi) · {kind} loại nơi đang đứng (vd hang, dao, mo)
//   {name} tên kẻ địch (vd soi-hoang) · {base} tên yêu thú gốc (kẻ địch trong sự kiện được đổi tên vẫn dùng ảnh yêu thú gốc)
const BATTLE_ART = {
  bg: ["bg_chientruong_{kind}.jpg", "bg_chientruong.jpg"],                                             // nền cảnh (phong cảnh); trống thì dùng nền giấy
  player: ["img_battle_player_{g}_{race}.png", "img_battle_player_{g}_{realm}.png", "img_battle_player_{gn}.png", "char_{gn}.jpg"],          // hình người chơi (đứng bên trái) · {race}: S.race (nhan | long | ...), mặc định nhan
  foe: ["img_battle_npc_{npc}.png", "img_monsters_{name}.png", "img_monsters_{base}.png", "img_battle_foe.png"],                    // hình kẻ địch (đứng bên phải) · {npc}: NPC → img_battle_npc_{nu|nam}_{id tộc}.png (hiện có: nu_nhan, nu_long, nu_ma)
  blend: "multiply",   // cách hòa ảnh vào nền: "multiply" làm nền giấy trắng/kem của ảnh biến mất (ảnh mực trên giấy); "normal" nếu ảnh đã tách nền
};

// ---- CÂN BẰNG ----
const BT_CFG = {
  MAX_FOES: 3,         // tối đa kẻ địch cùng lúc
  MP_REGEN: 1 / 3,     // linh lực hồi mỗi hiệp (tỉ lệ linh lực tối đa) — "+2,1/lượt" trên thẻ nhân vật
  MINION_HP: 0.55, MINION_ATK: 0.6, MINION_LOOT: 0.5, // kẻ đi theo yếu hơn kẻ cầm đầu
  AOE: { two: 0.8, all: 0.6 }, // sát thương mỗi mục tiêu khi đánh 2 mục tiêu / toàn thể (so với đánh đơn)
  AUTO_STOP_HP: 0.15,  // "Tự động" dừng khi khí huyết xuống dưới mức này (0 = đánh đến cùng)
  LOG_MAX: 60,         // số dòng nhật ký chiến đấu giữ lại
};
// Xác suất gặp bầy khi đi đánh quái ngẫu nhiên: [2 kẻ, 3 kẻ] — càng lên cao càng hay gặp bầy
const groupP = () => [Math.min(0.3, 0.1 + 0.04 * S.realm), Math.min(0.14, 0.03 * S.realm)];

// ---- KIỂU ĐÁNH CỦA CHIÊU THỨC TẤN CÔNG ----
// tgt: "one" (đơn thể, mặc định) · "two" (mục tiêu đã chọn + 1 kẻ kế bên) · "all" (toàn thể). Nhiều mục tiêu thì mỗi mục tiêu chịu BT_CFG.AOE[tgt] sát thương.
// Chiêu sinh tự động (data_skills2.js, id s-<hệ>-a<bậc>): bậc 3 → "two", bậc 4–5 → "all". Chiêu cũ chỉnh tay ở bảng dưới. Muốn đổi: thêm k.tgt vào chiêu hoặc sửa bảng.
const TGT_BY_ID = { "hoa-cau": "two", "thuong-phap": "two", "moc-tien": "two", "huyet-anh": "two", "loi-phap": "all", "than-niem-pha": "two", "thai-hu-niem": "all" };
const TGT_NAME = { one: "Đơn thể", two: "2 mục tiêu", all: "Toàn thể" };
SKILLS.forEach(k => {
  if (k.sub !== "atk" || k.tgt) return;
  const m = /^s-[a-z]+-a(\d)$/.exec(k.id);
  k.tgt = TGT_BY_ID[k.id] || (m ? (+m[1] >= 3 ? "all" : +m[1] === 2 ? "two" : "one") : "one");
});
// Kỹ năng phi chu (data_equip.js nạp sau): vài chiêu mạnh đánh diện rộng
(typeof BOAT_SK !== "undefined" ? Object.values(BOAT_SK) : []).forEach(k => { if (k.sub === "atk" && !k.tgt) k.tgt = /Phá Lãng|Phần Thiên|Oanh Kích|Pháo|Tinh Hà|Thôn Thiên|Liên Châu/.test(k.name) ? "all" : "one"; });
