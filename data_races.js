// ====== CHỦNG TỘC (v7.0) ======
// Mỗi nhân vật (và NPC) thuộc một tộc, nhận diện bằng avatar. Người chơi: trời định ngẫu nhiên theo w (tỉ trọng) lúc tạo nhân vật và mỗi lần Luân hồi.
// Hệ số: qi (tốc độ tu luyện) · hp (khí huyết) · dmg (công) · life (thọ nguyên) · stone (linh thạch đột phá, nhỏ = rẻ) · market (giá mua, nhỏ = rẻ)
//        than (nhân thân pháp khởi điểm) · van (cộng khí vận khởi điểm)
// art: ảnh lưới avatar { file, cols, rows } — cảnh giới càng cao càng rút từ hàng dưới. art: null → hiện chữ Hán (glyph).
//      Ảnh lưới: ô vuông, 6 cột × 5 hàng (Nhân, Lộc), 5 × 6 (Long), 7 × 5 (Hồ), 6 × 5 (Ma: img_npc_ma.jpg)
// battle: ảnh giao chiến img_battle_player_{nu|nam}_{id}.png (ví dụ img_battle_player_nu_long.png); thiếu thì hiện chữ Hán.
const RACES = [
  { id: "nhan", name: "Nhân tộc", glyph: "人", color: "#7a6a4f", w: 40, art: { file: "img_npc_nhan_nu.jpg", cols: 6, rows: 5 },
    qi: 1.05, hp: 1, dmg: 1, life: 1, stone: 1, market: 1, than: 1, van: 0,
    desc: "Đông đảo nhất thiên hạ. Thân thể cân bằng, thiên phú không nổi trội nhưng dễ nhập đạo.",
    perks: "Tu luyện +5%." },
  { id: "long", name: "Long tộc", glyph: "龍", color: "#2f6f8f", w: 10, art: { file: "img_npc_long.jpg", cols: 5, rows: 6 },
    qi: 0.9, hp: 1.25, dmg: 1.1, life: 1.3, stone: 1.15, market: 1, than: 1, van: 0,
    desc: "Huyết mạch rồng cổ, sừng và vảy hộ thân. Thể phách cường hãn, sống lâu, nhưng tu luyện chậm và đột phá tốn linh thạch.",
    perks: "Khí huyết +25%, công +10%, thọ +30%; tu luyện -10%, linh thạch đột phá +15%." },
  { id: "ma", name: "Ma tộc", glyph: "魔", color: "#8a2a37", w: 14, art: { file: "img_npc_ma.jpg", cols: 6, rows: 5 },
    qi: 1.1, hp: 0.95, dmg: 1.2, life: 0.9, stone: 1, market: 1, than: 1, van: 0,
    desc: "Sinh ra giữa ma khí, hung tính khó thuần. Công kích mạnh, tu luyện nhanh nhưng thọ ngắn và thể phách mỏng.",
    perks: "Công +20%, tu luyện +10%; khí huyết -5%, thọ -10%." },
  { id: "ho", name: "Hồ tộc", glyph: "狐", color: "#b0603a", w: 18, art: { file: "img_npc_nuho.jpg", cols: 7, rows: 5 },
    qi: 1, hp: 0.9, dmg: 1.05, life: 1.15, stone: 1, market: 0.95, than: 1.3, van: 8,
    desc: "Nhiều đuôi, nhiều mưu mẹo. Thân pháp nhanh nhẹn, khí vận tốt, giỏi mặc cả nhưng thể phách yếu.",
    perks: "Thân pháp ×1.3, khí vận +8, giá mua -5%, công +5%, thọ +15%; khí huyết -10%." },
  { id: "loc", name: "Lộc tộc", glyph: "鹿", color: "#4f7a4a", w: 18, art: { file: "img_npc_loc.jpg", cols: 6, rows: 5 },
    qi: 0.95, hp: 1.1, dmg: 0.9, life: 1.5, stone: 1, market: 1, than: 1, van: 5,
    desc: "Linh lộc sống cùng rừng núi, hiền hòa trường thọ. Thọ nguyên rất dài, khí huyết dày, nhưng ít hiếu chiến.",
    perks: "Thọ +50%, khí huyết +10%, khí vận +5; công -10%, tu luyện -5%." },
];
const RACE_BY = id => RACES.find(r => r.id === id) || RACES[0];
const RACE = () => RACE_BY(typeof S === "object" && S ? S.race : null); // tộc của người chơi (save cũ chưa có → Nhân tộc)
const pickRace = () => { let t = Math.random() * RACES.reduce((s, r) => s + r.w, 0); for (const r of RACES) { if ((t -= r.w) < 0) return r.id; } return "nhan"; };
const raceRow = (r, realm) => (r.art ? Math.min(r.art.rows - 1, Math.floor((realm || 0) * r.art.rows / REALMS.length)) : 0);

// Ô avatar theo tộc: có ảnh lưới thì cắt ô (col, row), không thì chữ Hán của tộc (nam tu / tộc chưa có ảnh)
function raceAvatar(r, female, col, row, cls) {
  const A = female ? r.art : (r.id === "nhan" && typeof NPC_ART === "object" && NPC_ART.male) || null;
  if (!A) return `<span class="${cls || "npc-av"} noimg" style="--rc:${r.color}" title="${r.name}">${r.glyph}</span>`;
  const c = Math.abs(col || 0) % A.cols, rw = Math.min(A.rows - 1, row || 0);
  return `<span class="${cls || "npc-av"}" title="${r.name}" style="--rc:${r.color};background-image:url('${A.file}');background-size:${A.cols * 100}% ${A.rows * 100}%;background-position:${(c * 100 / (A.cols - 1)).toFixed(3)}% ${(rw * 100 / (A.rows - 1)).toFixed(3)}%"></span>`;
}
const playerAvatar = cls => raceAvatar(RACE(), S.gender === "nu", S.avCol || 0, raceRow(RACE(), S.realm), cls);
