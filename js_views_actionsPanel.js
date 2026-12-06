// Bảng hành động
function renderActions() {
  const can = S.qi >= need() && S.stone >= stoneCost() && !isTop() && !capped() && !S.dead && (!quaNeed() || quaHave() > 0);
  const b = (k, t, s, d) => `<button data-a="${k}" ${d ? "disabled" : ""}>${t}<small>${s}</small></button>`;
  const dev = PH().devour ? b("devour", "Thôn Phệ", S.corpse ? `Xác ${S.corpse.name}` : "Chưa có xác địch", S.dead || !S.corpse) : "";
  const reb = S.dead ? `<button id="lhBtn" class="rebirth" style="grid-column:1/-1">Luân hồi<small>Đã tọa hóa — chuyển thế kiếp ${(S.kiep || 1) + 1}, Thần Hồn +${(S.lh || 0) + 1}% vĩnh viễn, thế giới đổi mới</small></button>${canPossess() ? `<button id="dxBtn" class="rebirth" style="grid-column:1/-1">Đoạt xá<small>Nguyên Thần tìm thể xác mới · thành công ${Math.round(possessChance() * 100)}% (thất bại → buộc Luân hồi)</small></button>` : ""}<button id="newCharBtn" class="ghost" style="grid-column:1/-1">Xóa save, tạo nhân vật mới<small>Mất cả bonus Luân hồi</small></button>` : "";
  $("actions").innerHTML = reb + b("train", "Tu luyện", "1 năm", S.dead) + `<button data-fl="retreat" ${S.dead ? "disabled" : ""}>Bế quan<small>Chọn số năm (nút 閉 trên cùng)</small></button>` +
    b("breakthrough", "Đột phá", capped() ? `Căn cốt ${S.can}/${canNeed()} chưa đủ — cần Linh Tuyền / Tẩy Tủy Đan` : `${S.layer === R().layers && !isTop() ? `Căn cốt ${S.can}/${canNeed()} · ` : ""}${need()} linh khí + ${stoneCost()} linh thạch${quaNeed() ? ` + 1 Tẩy Tủy Quả (có ${quaHave()})` : ""}${soulReq() ? ` · Thần Hồn ${thanHon()}/${soulReq()}` : ""}`, !can) +
    b("rest", "Điều tức", PH().noPill ? "Hồi 50% khí huyết" : "Hồi đầy khí huyết", S.dead) + dev +
    b("spring", "Linh Tuyền", springWait() > 0 ? `Nghỉ thêm ${Math.ceil(springWait())} năm` : `${springCost()} linh thạch · -30 Đan Độc · ${Math.round(springChance() * 100)}% +1 căn cốt`, S.dead || S.stone < springCost() || springWait() > 0);
  $("actions").insertAdjacentHTML("beforeend", `<button data-fl="bag">Túi đồ<small>Đan dược, thảo dược, trang bị</small></button>`);
  document.querySelectorAll("#actions [data-fl]").forEach(el => el.onclick = () => openFloat(el.dataset.fl));
  if ($("lhBtn")) $("lhBtn").onclick = () => { if (confirm("Luân hồi sang kiếp mới?")) reincarnate(); };
  if ($("dxBtn")) $("dxBtn").onclick = () => { if (confirm("Đoạt xá? Thất bại sẽ buộc Luân hồi.")) possess(); };
  if ($("newCharBtn")) $("newCharBtn").onclick = () => {
    if (!confirm("Xóa save hiện tại và tạo nhân vật mới?")) return;
    wipe(); S = { started: false }; P = { origin: null, root: null, phys: null }; $("log").innerHTML = ""; $("scene").hidden = true; render();
  };
  document.querySelectorAll("#actions [data-a]").forEach(el => el.onclick = () => { $("scene").hidden = true; act(el.dataset.a); });
}
