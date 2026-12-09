// Bảng phụ chi tiết khi bấm vào Xuất thân / Linh căn / Thể chất / Hệ linh khí ở tab Nhân vật
function showModal(title, html) {
  const m = $("modal");
  m.innerHTML = `<div class="md"><button class="mx" id="mdx">✕</button><h3>${title}</h3>${html}</div>`; m.hidden = false;
  m.onclick = e => { if (e.target === m || e.target.id === "mdx") m.hidden = true; };
}
const mulTxt = v => `×${v}` + (Math.abs(v - 1) > 1e-9 ? ` (${v > 1 ? "+" : ""}${Math.round((v - 1) * 100)}%)` : "");
function detailRows(rows) { return `<table class="sheet dt">${rows.map(([a, b, c]) => `<tr><th>${a}</th><td class="${c || ""}">${b}</td></tr>`).join("")}</table>`; }
const mrow = (label, v, lowGood) => [label, mulTxt(v), Math.abs(v - 1) < 1e-9 ? "" : (v > 1) !== !!lowGood ? "good" : "bad"];
function showDetail(kind) {
  if (kind === "race") {
    const c = RACE(), r = [mrow("Tốc độ tu luyện", c.qi), mrow("Khí huyết", c.hp), mrow("Công kích", c.dmg), mrow("Thọ nguyên", c.life), mrow("Linh thạch đột phá", c.stone, true), mrow("Giá mua", c.market, true)];
    if (c.than !== 1) r.push(["Thân pháp khởi điểm", mulTxt(c.than), "good"]);
    if (c.van) r.push(["Khí vận khởi điểm", "+" + c.van, "good"]);
    if (c.id === "ma") r.push(["Ma đạo", "Vào Ma đạo không cần Ma Khí", "good"]);
    return showModal(c.name, `<div class="race-card">${playerAvatar("npc-av lg")}<div><small>${c.desc}</small></div></div>${detailRows(r)}`);
  }
  if (kind === "origin") {
    const o = O(), r = [["Linh thạch khởi điểm", S.started && PH().doom ? "0 (Cô Tinh)" : o.stone]];
    if (o.gong) r.push(["Cống hiến tông môn", o.gong]);
    if (o.cp) r.push(["Tốc độ tu luyện", "×1.1 (+10%)", "good"], ["Công pháp", "Gia truyền miễn phí, mua được bí tịch gia tộc"]);
    if (o.tuy) r.push(["Căn cốt khởi điểm", "+8", "good"]);
    if (o.than) r.push(["Thân pháp", "+" + o.than, "good"]);
    if (o.van) r.push(["Khí vận", "+" + o.van, "good"]);
    if (o.life) r.push(["Thọ nguyên", "+" + o.life, "good"]);
    if (o.weapon) r.push(["Công khi có pháp khí", "×1.1 (+10%)", "good"]);
    if (o.market) r.push(["Giá mua", "×0.8 (-20%)", "good"]);
    if (o.hide) r.push(["Đào tẩu", "+20%", "good"]);
    if (o.sect) r.push(["Tông môn", "Tàng Kinh Các, công pháp tông môn", "good"]);
    if (o.hunted) r.push(["Kẻ thù", "Bị truy sát khi lịch luyện", "bad"]);
    return showModal(o.name, `<p>${o.desc}</p>${detailRows(r)}`);
  }
  if (kind === "phys") {
    const p = PH(), r = [mrow("Tốc độ tu luyện", p.qi), mrow("Khí huyết", p.hp), mrow("Công kích", p.dmg), mrow("Sát thương nhận vào (nhỏ = cứng)", p.def, true), mrow("Linh thạch đột phá", p.stone, true), mrow("Thiệt hại Tâm Ma", p.tam, true)];
    [["can", "Căn cốt", 0], ["thanMul", "Thân pháp", 0], ["thucMul", "Thần thức", 0], ["vanMul", "Khí vận", 0], ["ngo", "Ngộ tính", 0], ["kiep", "Thất bại thiên kiếp", 1], ["toxMul", "Đan Độc tích lũy", 1]].forEach(([k, n, low]) => { if (p[k] != null) r.push(mrow(n, p[k], !!low)); });
    if (p.vanCap) r.push(["Khí vận tối đa", p.vanCap, "bad"]);
    if (p.alch) r.push(["Tỉ lệ luyện đan", "+" + Math.round(p.alch * 100) + "%", "good"]);
    if (p.lifeCap) r.push(["Thọ tối đa trước Trúc Cơ", p.lifeCap, "bad"]);
    const F = { doom: "Mất hết gia sản, gia tộc diệt vong", hunted: "Bị kẻ khác đoạt cốt", duel: "Kiếm tu tới khiêu chiến", calam: "Thiên tai liên miên", foresee: "Tránh được hung hiểm", poison: "Đòn đánh kèm độc", devour: "Thôn phệ xác địch, tích Ma Khí", cold: "Hàn độc phát tác nếu không áp chế", noPill: "Đan hồi phục vô dụng", noWeapon: "Không dùng vũ khí" };
    Object.keys(F).forEach(k => { if (p[k]) r.push(["Đặc tính", F[k], ["foresee", "poison"].includes(k) ? "good" : "bad"]); });
    return showModal(p.name, `<p>${p.desc}</p>${detailRows(r)}`);
  }
  if (kind === "root") {
    const t = RT(), r = [mrow("Tốc độ tu luyện", t.speed), mrow("Công kích", t.dmg), ["Tỉ lệ đột phá Trúc Cơ", (t.brk >= 0 ? "+" : "") + Math.round(t.brk * 100) + "%", t.brk > 0 ? "good" : t.brk < 0 ? "bad" : ""], mrow("Hiệu quả đan dược", t.pill)];
    if (t.hidden) r.push(["Hỗn Độn Linh Căn", S.awake ? "Đã thức tỉnh: tu luyện ×5" : "Chưa thức tỉnh (có thể gặp khi lịch luyện)", S.awake ? "good" : ""]);
    return showModal(t.name, `<p>${t.desc}</p>${detailRows(r)}`);
  }
  if (kind === "elem") {
    const e = S.elem, m = mainSk(), r = [];
    if (e < 0) r.push(["Hệ", "Vô hệ (Tạp Linh Căn)"], ["Tâm pháp", "Học mọi hệ không bị lệch", "good"]);
    else r.push(["Hệ", ELEMS[e]], ["Khắc hệ", ELEMS[elemHit(e)], "good"], ["Bị khắc bởi", ELEMS[elemHitBy(e)], "bad"], ["Tâm pháp cùng hệ", "Tu luyện bình thường"], ["Tâm pháp lệch hệ", "Tu luyện chậm 50%", "bad"]);
    r.push(["Chiêu khắc hệ địch", `+${pc(COUNTER - 1)}% sát thương`, "good"], ["Tâm pháp hiện tại", `${m.name} (${elemName(m.elem)})${mismatch() ? " — đang lệch hệ" : ""}`, mismatch() ? "bad" : ""]);
    return showModal(`Hệ linh khí: ${elemName(e)}`, `<p>Ngũ hành tương khắc: Kim → Mộc → Thổ → Thủy → Hỏa → Kim.<br>Dị hệ: Lôi → Phong → Băng → Lôi · Quang ⇄ Ám.</p>${detailRows(r)}`);
  }
}
