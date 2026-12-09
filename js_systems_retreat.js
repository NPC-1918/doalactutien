// Bế quan: tu luyện liền nhiều năm (giao diện: cửa sổ nổi Bế quan, mở từ nút trên thanh trạng thái)
const RETREAT_CHOICES = [1, 5, 10, 20, 50, 100];
const retreatPerYear = () => (8 + 14) / 2 * (S.realm + 1) * 2 * qiMul() * TRAIN_RATE; // linh khí trung bình mỗi năm bế quan
const RETREAT_MONTHS = [1, 3, 6]; // lựa chọn theo tháng (cửa sổ Bế quan) — bên cạnh RETREAT_CHOICES theo năm
const TRAIN_MONTHS = [1, 3, 6, 12]; // nút Tu luyện ở tab Tu hành
const CULT_BASE = { train: [6, 12, 0.35], retreat: [8, 14, 0.6] }; // [linh khí thấp, cao mỗi năm, xác suất Tẩu Hỏa khi ép luyện]
const cultLabel = m => (m % 12 === 0 ? `${m / 12} năm` : m > 12 ? `${Math.floor(m / 12)} năm ${m % 12} tháng` : `${m} tháng`);
const cultLeftMonths = () => Math.max(1, Math.floor((maxLife() - S.age - (S.fy || 0)) * 12)); // số tháng còn lại trước khi hết thọ
const retreatPerMonth = () => retreatPerYear() / 12;
// Tu luyện / bế quan `months` tháng. untilBreak: dừng NGAY tháng linh khí đủ đột phá (không dư thời gian / thọ nguyên)
function cultivate(months, kind, untilBreak) {
  if (S.dead || busy() || months < 1) return;
  const B = CULT_BASE[kind], max = Math.min(Math.floor(months), cultLeftMonths());
  let g = 0, used = 0;
  for (; used < max;) {
    g += Math.max(1, Math.floor(rnd(B[0], B[1]) * (S.realm + 1) * 2 * qiMul() * TRAIN_RATE / 12)); used++;
    if (untilBreak && S.qi + g >= need()) break;
  }
  gain(g); advanceTime(used / 12); if (S.dead) return;
  log(`${kind === "train" ? "Tu luyện" : "Bế quan"} ${cultLabel(used)}, thu được ${g} linh khí.`, "good");
  const yrs = used / 12;
  for (let i = 0; i < Math.max(1, Math.ceil(yrs / 5)) && !S.dead; i++) practiceMain(B[2] * Math.min(1, yrs), Math.min(5, yrs)); // mỗi 5 năm có nguy cơ Tẩu Hỏa nếu ép luyện
  if (!S.dead && S.qi >= need()) log("Linh khí đã đủ, có thể đột phá!", "gold");
}
const retreatYears = n => cultivate(Math.max(1, n) * 12, "retreat");
function retreatUntilBreak(kind) { // đến khi vừa đủ linh khí đột phá (tối đa 100 năm hoặc hết thọ nguyên)
  if (need() - S.qi <= 0) return log("Linh khí đã đủ để đột phá rồi.", "gold");
  cultivate(1200, kind || "retreat", true);
}
