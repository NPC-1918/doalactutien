// Lò luyện đan
function renderAlchemy() {
  const hn = id => `${herbOf(id).name} (${S.herbs[id] || 0})`;
  const rec = RECIPES.map((r, i) => {
    const p = pillOf(r.pill);
    if (S.recipes.includes(r.pill)) return `<button data-craft="${i}" ${S.dead || !canCraft(r) ? "disabled" : ""}>${imgTag("pills", r.pill)}Luyện ${p.name}<small>${hn(r.main)} + ${hn(r.aux)} · thành công ${Math.round(craftChance(r) * 100)}%</small></button>`;
    const c = price({ price: r.learn });
    return `<button class="ghost" data-learn="${i}" ${S.dead || S.stone < c ? "disabled" : ""}>Học đan phương ${p.name}<small>${c} linh thạch</small></button>`;
  }).join("");
  const next = FIRES[S.fire + 1];
  const owned = HERBS.filter(h => !h.qua && S.herbs[h.id] > 0).map(h => `${h.name} ×${S.herbs[h.id]}`).join(", ") || "Chưa có";
  const slots = `<h3 class="sk-h">Luyện Đan</h3>` + slotGrid([
    slotCell("dan-lua", "Lửa (Dị hỏa / Đan hỏa)", FIRES[S.fire].name),
    slotCell("dan-nguyen-lieu", "Nguyên liệu", owned),
    slotCell("dan-phap-khi", "Pháp khí (Đan lô)", `Lò cấp ${S.furnace}/${MAX_FURNACE}`),
    slotCell("dan-cong-phap", "Công pháp liên quan", "Chưa có"),
  ]);
  $("alchemy").innerHTML = slots + `<button class="wide" data-fl="bag">Mở Túi đồ (xem nguyên liệu)<small>Cửa sổ nổi, không rời tab này</small></button><div class="mini" style="grid-column:1/-1">Lò cấp ${S.furnace}/${MAX_FURNACE} · Hỏa chủng: ${FIRES[S.fire].name} (Hạ/Trung/Thượng/Cực: ${FIRES[S.fire].q.join("/")}%) · Thần Thức ${thuc()} tăng tỉ lệ</div>` + rec +
    `<button id="furBtn" ${S.dead || S.furnace >= MAX_FURNACE || S.stone < furnaceCost() ? "disabled" : ""}>Nâng cấp lò<small>${S.furnace >= MAX_FURNACE ? "Đã tối đa" : furnaceCost() + " linh thạch · +5% tỉ lệ"}</small></button>` +
    (next ? `<button id="fireBtn" ${S.dead || S.stone < price(next) ? "disabled" : ""}>Thu phục ${next.name}<small>${price(next)} linh thạch · phẩm chất cao hơn</small></button>` : "");
  document.querySelectorAll("[data-craft]").forEach(el => el.onclick = () => craft(+el.dataset.craft));
  document.querySelectorAll("[data-learn]").forEach(el => el.onclick = () => learnRecipe(+el.dataset.learn));
  $("alchemy").querySelectorAll("[data-fl]").forEach(b => b.onclick = () => openFloat("bag"));
  $("furBtn").onclick = upgradeFurnace; if (next) $("fireBtn").onclick = () => buyFire(S.fire + 1);
}
