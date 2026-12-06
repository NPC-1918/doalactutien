// Vẽ nền bản đồ lên canvas: giấy cổ, sóng ven bờ, đất liền, núi/rừng nét bút, tên vùng. Gọi drawTerrain(canvas) một lần.
function drawTerrain(cv) {
  const w = world(), W = w.W, H = w.H, SC = 1.6, R = seededRng(777 + w.seed);
  cv.width = Math.round(W * SC); cv.height = Math.round(H * SC); cv.style.width = W + "px"; cv.style.height = H + "px";
  const g = cv.getContext("2d"); g.scale(SC, SC);
  // 1. giấy: nền, vệt loang, hạt
  g.fillStyle = "#ece1c3"; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 46; i++) {
    const x = R() * W, y = R() * H, r = 90 + R() * 220, gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(${150 + R() * 40 | 0},${118 + R() * 30 | 0},70,${.05 + R() * .06})`); gr.addColorStop(1, "rgba(150,120,70,0)");
    g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(110,85,50,${R() * .08})`; g.fillRect(R() * W, R() * H, 1.3, 1.3); }
  // 2. đường bờ dạng đường cong mượt
  const path = new Path2D();
  w.loops.forEach(l => {
    const n = l.length, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], m0 = mid(l[n - 1], l[0]);
    path.moveTo(m0[0], m0[1]);
    for (let i = 0; i < n; i++) { const m = mid(l[i], l[(i + 1) % n]); path.quadraticCurveTo(l[i][0], l[i][1], m[0], m[1]); }
    path.closePath();
  });
  g.lineJoin = "round";
  [[30, .035], [20, .04], [11, .05], [5, .06]].forEach(([lw, a]) => { g.strokeStyle = `rgba(125,98,62,${a})`; g.lineWidth = lw; g.stroke(path); }); // sóng ven bờ
  g.fillStyle = "#e1d4b1"; g.fill(path, "evenodd");
  // 3. núi + rừng (chỉ trong đất liền)
  g.save(); g.clip(path, "evenodd");
  const ink = a => `rgba(88,68,46,${a})`;
  for (let j = 1; j < w.gh - 1; j++) for (let i = 1; i < w.gw - 1; i++) {
    const v = w.grid[j * w.gw + i]; if (v < w.T + 0.015) continue;
    const x = i * w.C + (R() - .5) * w.C * 2, y = j * w.C + (R() - .5) * w.C * 2, e = w.elev(x, y), r = R();
    if (e > 0.56 && v > w.T + 0.05 && r < 0.42) { // núi
      const s = 6 + R() * 6; g.strokeStyle = ink(.62); g.lineWidth = .9;
      g.beginPath(); g.moveTo(x - s, y + s * .55); g.lineTo(x, y - s * .75); g.lineTo(x + s, y + s * .55); g.stroke();
      g.strokeStyle = ink(.4); g.beginPath();
      for (let k = 1; k <= 3; k++) { g.moveTo(x + s * .12 * k, y - s * .55 + s * .3 * k); g.lineTo(x + s * .55 + s * .1 * k, y + s * .55 - s * .05 * k + 1); }
      g.stroke();
    } else if (e > 0.42 && r < 0.3) { // rừng
      const s = 2.2 + R() * 1.6; g.fillStyle = ink(.34); g.beginPath(); g.arc(x, y, s, 0, 6.3); g.fill();
      g.strokeStyle = ink(.3); g.lineWidth = .7; g.beginPath(); g.moveTo(x, y + s); g.lineTo(x, y + s + 2.5); g.stroke();
    } else if (r > 0.93) { g.fillStyle = ink(.22); g.fillRect(x, y, 1.5, 1.5); } // chấm đất
  }
  g.restore();
  g.strokeStyle = "rgba(84,66,46,.85)"; g.lineWidth = 1.4; g.stroke(path); // nét bờ
  // 4. tên vùng: chữ giãn cách, nghiêng
  const spaced = (t, x, y, sp, stroke) => { const ch = [...t], ws = ch.map(c => g.measureText(c).width); let cx = x - (ws.reduce((a, b) => a + b, 0) + sp * (ch.length - 1)) / 2; ch.forEach((c, i) => { if (stroke) g.strokeText(c, cx, y); else g.fillText(c, cx, y); cx += ws[i] + sp; }); };
  g.textBaseline = "middle"; g.textAlign = "left";
  w.labels.forEach(([t, fx, fy, sz, kind]) => {
    g.font = `${kind === "sea" ? "italic " : "600 "}${sz}px "Noto Serif","Palatino Linotype",Georgia,serif`;
    if (kind === "land") { g.lineWidth = 5; g.strokeStyle = "rgba(225,212,177,.85)"; g.lineJoin = "round"; spaced(t, fx * W, fy * H, sz * .3, true); } // viền nền cho chữ dễ đọc trên núi
    g.fillStyle = kind === "sea" ? "rgba(92,76,58,.5)" : "rgba(122,31,27,.55)";
    spaced(t, fx * W, fy * H, sz * (kind === "sea" ? .4 : .3));
  });
  // 5. viền tối nhẹ quanh mép giấy
  const vg = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .45, W / 2, H / 2, Math.max(W, H) * .75);
  vg.addColorStop(0, "rgba(110,80,40,0)"); vg.addColorStop(1, "rgba(110,80,40,.28)"); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  g.strokeStyle = "rgba(122,31,27,.55)"; g.lineWidth = 3; g.strokeRect(3, 3, W - 6, H - 6);
}
