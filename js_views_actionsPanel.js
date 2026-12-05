// Bảng hành động
function renderActions() {
  const can = S.qi >= need() && S.stone >= stoneCost() && !isTop() && !capped() && !S.dead;
  const b = (k, t, s, d) => `<button data-a="${k}" ${d ? "disabled" : ""}>${t}<small>${s}</small></button>`;
  const lib = O().sect ? b("library", "Tàng Kinh Các", "10 cống hiến, 1 năm", S.dead || S.gong < 10 || S.realm > 2) : "";
  const dev = PH().devour ? b("devour", "Thôn Phệ", S.corpse ? `Xác ${S.corpse.name}` : "Chưa có xác địch", S.dead || !S.corpse) : "";
  $("actions").innerHTML = b("train", "Tu luyện", "1 năm", S.dead) + b("retreat", "Bế quan", "5 năm, linh khí lớn", S.dead) +
    b("explore", "Lịch luyện", "Yêu thú / cơ duyên", S.dead || S.hp <= 1) + b("rest", "Điều tức", PH().noPill ? "Hồi 50% khí huyết" : "Hồi đầy khí huyết", S.dead) + lib + dev +
    b("breakthrough", "Đột phá", capped() ? "Căn cốt chưa đủ, cần Tẩy Tủy Đan" : `${need()} linh khí + ${stoneCost()} linh thạch`, !can) + b("spring", "Linh Tuyền", `${springCost()} linh thạch · -30 Đan Độc, +1 căn cốt`, S.dead || S.stone < springCost()) +
    `<button id="shopBtn">Tiệm</button><button id="alcBtn">Lò luyện đan</button><button id="skBtn">Công pháp</button><button id="bagBtn">Túi đan dược</button>`;
  document.querySelectorAll("[data-a]").forEach(el => el.onclick = () => { $("scene").hidden = true; act(el.dataset.a); });
  const toggle = (btn, id) => { $(btn).onclick = () => { $(id).hidden = !$(id).hidden; updateBg(); }; };
  toggle("shopBtn", "shop"); toggle("alcBtn", "alchemy"); toggle("bagBtn", "bag"); toggle("skBtn", "skills");
}
