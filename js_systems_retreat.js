// Bế quan: tu luyện liền nhiều năm (giao diện: cửa sổ nổi Bế quan, mở từ nút trên thanh trạng thái)
const RETREAT_CHOICES = [1, 5, 10, 20, 50, 100];
const retreatPerYear = () => (8 + 14) / 2 * (S.realm + 1) * 2 * qiMul() * TRAIN_RATE; // linh khí trung bình mỗi năm bế quan
function retreatYears(n) {
  if (S.dead || busy() || n < 1) return;
  const left = Math.max(0, maxLife() - S.age); n = Math.min(n, Math.max(1, left));
  let g = 0; for (let i = 0; i < n; i++) g += Math.max(1, Math.floor(rnd(8, 14) * (S.realm + 1) * 2 * qiMul() * TRAIN_RATE));
  gain(g); tick(n); if (S.dead) return;
  log(`Bế quan ${n} năm, thu được ${g} linh khí.`, "good");
  for (let i = 0; i < Math.ceil(n / 5) && !S.dead; i++) practiceMain(0.6, Math.min(5, n)); // mỗi 5 năm có nguy cơ Tẩu Hỏa nếu ép luyện
  if (!S.dead && S.qi >= need()) log("Linh khí đã đủ, có thể đột phá!", "gold");
}
function retreatUntilBreak() { // bế quan đến khi đủ linh khí đột phá (tối đa 100 năm hoặc hết thọ)
  const gap = need() - S.qi; if (gap <= 0) return log("Linh khí đã đủ để đột phá rồi.", "gold");
  retreatYears(Math.min(100, Math.max(1, Math.ceil(gap / Math.max(1, retreatPerYear())))));
}
