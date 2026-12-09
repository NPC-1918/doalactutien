// Thời gian trôi, lịch (Ngày / Tháng / Năm), linh khí, thọ nguyên
// Lịch: 1 năm = 12 tháng × 30 ngày. Mốc bắt đầu = Năm START_YEAR (500), dựng từ S.clock (tổng số năm, có phần lẻ) trừ S.clock0 (mốc lúc sinh ra).
function gain(q) { S.qi += Math.max(0, Math.floor(q)); }
function dateInfo() {
  const c = S.clock == null ? S.age : S.clock, c0 = S.clock0 == null ? 16 : S.clock0, days = Math.max(0, Math.floor((c - c0) * 360 + 1e-6));
  return { year: START_YEAR + Math.floor(days / 360), month: 1 + Math.floor((days % 360) / 30), day: 1 + (days % 30), days };
}
const dateStr = () => { const d = dateInfo(); return `Năm ${d.year} · Tháng ${d.month} · Ngày ${d.day}`; };
const dateShort = () => { const d = dateInfo(); return `Năm ${d.year}, T${d.month}, N${d.day}`; };
function tick(years) {
  if (S.dead) return;
  S.age += years; S.clock = (S.clock == null ? S.age : S.clock + years); // S.clock: tổng số năm (có phần lẻ) dùng cho lịch và sự kiện thế cục
  if (PH().cold) { // Cửu Âm Tuyệt Mạch: hàn độc phát tác nếu không áp chế
    const free = Math.max(0, years - S.suppress); S.suppress = Math.max(0, S.suppress - years);
    if (free > 0) { const d = Math.floor(maxHp() * 0.08 * free); S.hp = Math.max(1, S.hp - d); log(`Hàn độc phát tác! Mất ${d} khí huyết.`, "bad"); }
  }
  if (S.age >= maxLife()) {
    S.dead = true; S.age = maxLife();
    log(`Thọ nguyên cạn kiệt. Ngươi tọa hóa ở tuổi ${S.age}, cảnh giới ${R().name} ${layerTxt()}. Hãy Luân hồi để bắt đầu kiếp mới (Đạo Duyên nhận theo cảnh giới cao nhất đã đạt; tu càng cao càng nhiều).`, "bad");
  }
  if (typeof petTick === "function") petTick(years);
  if (typeof worldTick === "function") worldTick(years); // sự kiện thế cục / nhiệm vụ hết hạn theo thời gian
}
