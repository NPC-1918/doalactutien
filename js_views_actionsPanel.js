// Bảng hành động
function renderActions() {
  const can = S.qi >= need() && S.stone >= stoneCost() && !isTop() && !capped() && !S.dead;
  const b = (k, t, s, d) => `<button data-a="${k}" ${d ? "disabled" : ""}>${t}<small>${s}</small></button>`;
  const lib = O().sect ? b("library", "Tàng Kinh Các", "10 cống hiến, 1 năm", S.dead || S.gong < 10 || S.realm > 2) : "";
  const dev = PH().devour ? b("devour", "Thôn Phệ", S.corpse ? `Xác ${S.corpse.name}` : "Chưa có xác địch", S.dead || !S.corpse) : "";
  const reb = S.dead ? `<button id="newCharBtn" class="rebirth" style="grid-column:1/-1">Tạo nhân vật mới<small>Nhân vật đã tọa hóa — xóa save và bắt đầu lại</small></button>` : "";
  $("actions").innerHTML = reb + b("train", "Tu luyện", "1 năm", S.dead) + b("retreat", "Bế quan", "5 năm, linh khí lớn", S.dead) +
    b("breakthrough", "Đột phá", capped() ? "Căn cốt chưa đủ, cần Tẩy Tủy Đan" : `${need()} linh khí + ${stoneCost()} linh thạch`, !can) +
    b("rest", "Điều tức", PH().noPill ? "Hồi 50% khí huyết" : "Hồi đầy khí huyết", S.dead) + lib + dev +
    b("spring", "Linh Tuyền", `${springCost()} linh thạch · -30 Đan Độc, +1 căn cốt`, S.dead || S.stone < springCost());
  if ($("newCharBtn")) $("newCharBtn").onclick = () => {
    if (!confirm("Xóa save hiện tại và tạo nhân vật mới?")) return;
    wipe(); S = { started: false }; P = { origin: null, root: null, phys: null }; $("log").innerHTML = ""; $("scene").hidden = true; render();
  };
  document.querySelectorAll("[data-a]").forEach(el => el.onclick = () => { $("scene").hidden = true; act(el.dataset.a); });
}
