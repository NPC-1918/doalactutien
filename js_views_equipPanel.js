// Tab con Trang bị (trong tab Tu hành): vũ khí, giáp trụ, pháp bảo đang mặc
function renderEquip() {
  const noW = PH().noWeapon;
  const slot = s => {
    const g = worn(s.id), off = s.id === "weapon" && noW;
    const warn = g && g.wt && masLv(g.wt) === 0 ? `<br><span style="color:var(--blood)">Chưa luyện ${WT(g.wt).name}: hiệu quả ×${MASLV[0].eff}</span>` : "";
    const soul = g && g.hon ? ` · hồn ${S.hon || 0}/${soulCap()}` : "";
    return `<div class="sk"><div class="slotcard"><b>${s.name}</b>${g ? `<div>${imgTag("equips", g.id)}${g.name}</div><small>${gearDesc(g)}${soul}${warn}</small>` : `<small>${off ? PH().name + " không dùng vũ khí" : "Chưa trang bị"}</small>`}</div>${g ? `<button class="ghost" data-un="${s.id}" ${S.dead ? "disabled" : ""}>Tháo ${g.name}</button>` : ""}</div>`;
  };
  const bag = S.gear.map(id => { const g = gearOf(id); return `<button data-eq="${id}" ${S.dead || (g.slot === "weapon" && noW) ? "disabled" : ""}>${imgTag("equips", id)}${g.name}<small>${SLOTS.find(s => s.id === g.slot).name} · ${gearDesc(g)}</small></button>`; }).join("");
  $("equip").innerHTML = `<h3 class="sk-h">Trang bị đang mặc</h3>` + SLOTS.map(slot).join("") +
    `<h3 class="sk-h">Trang bị trong túi</h3>` + (bag || `<div class="mini" style="grid-column:1/-1">Không có. Mua ở Tiệm (tab Tu hành → Túi đồ) khi đang ở thôn trấn / thành.</div>`);
  $("equip").querySelectorAll("[data-un]").forEach(el => el.onclick = () => unequip(el.dataset.un));
  $("equip").querySelectorAll("[data-eq]").forEach(el => el.onclick = () => equipItem(el.dataset.eq));
}
