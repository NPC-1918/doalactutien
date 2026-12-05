// Bảng hành động
function renderActions() {
  const can = S.qi >= need() && S.stone >= stoneCost() && !isTop() && !capped() && !S.dead;
  const b = (k, t, s, d) => `<button data-a="${k}" ${d ? "disabled" : ""}>${t}<small>${s}</small></button>`;
  const lib = O().sect ? b("library", "Tàng Kinh Các", "10 cống hiến, 1 năm", S.dead || S.gong < 10 || S.realm > 2) : "";
  const dev = PH().devour ? b("devour", "Thôn Phệ", S.corpse ? `Xác ${S.corpse.name}` : "Chưa có xác địch", S.dead || !S.corpse) : "";
  const reb = S.dead ? `<button id="rebirthBtn" class="rebirth" style="grid-column:1/-1">Luân hồi<small>Chuyển thế ngẫu nhiên: giới tính, xuất thân, linh căn, thể chất</small></button>` : "";
  $("actions").innerHTML = reb + b("train", "Tu luyện", "1 năm", S.dead) + b("retreat", "Bế quan", "5 năm, linh khí lớn", S.dead) +
    b("explore", "Lịch luyện", "Yêu thú / cơ duyên", S.dead || S.hp <= 1) + b("rest", "Điều tức", PH().noPill ? "Hồi 50% khí huyết" : "Hồi đầy khí huyết", S.dead) + lib + dev +
    b("breakthrough", "Đột phá", capped() ? "Căn cốt chưa đủ, cần Tẩy Tủy Đan" : `${need()} linh khí + ${stoneCost()} linh thạch`, !can) + b("spring", "Linh Tuyền", `${springCost()} linh thạch · -30 Đan Độc, +1 căn cốt`, S.dead || S.stone < springCost());
  if ($("rebirthBtn")) $("rebirthBtn").onclick = reincarnate;
  document.querySelectorAll("[data-a]").forEach(el => el.onclick = () => { $("scene").hidden = true; act(el.dataset.a); });
}
