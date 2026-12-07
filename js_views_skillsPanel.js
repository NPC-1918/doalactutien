// Bảng công pháp & thần thông
function skillDesc(k) {
  const el = elemName(k.elem), pc = x => Math.round(x * 100);
  if (k.kind === "main") return `Tu luyện ×${k.qi}${k.hp ? `, +${(k.hp * 100).toFixed(1)}% khí huyết/tầng` : ""}${k.thuc ? `, +${k.thuc} Thần Thức/tầng` : ""} · hệ ${el}${k.realm ? ` · cần ${REALMS[k.realm].name}` : ""}${k.ngo ? ` · Ngộ Tính ${k.ngo}` : ""}${k.artSk ? ` · CÔNG PHÁP TẤN CÔNG: kèm ${k.artSk.length} chiêu tháo lắp` : ""}`;
  if (k.sub === "mind") return `Ngưng thần: +${pc(k.val)}% sát thương (tăng theo Thần Thức) trong ${k.dur} đòn · ${pc(k.mp)}% linh lực · hồi ${k.cd} hiệp`;
  if (k.sub === "atk") return `${k.psy ? "Sát thương Thần Thức (tăng theo Thần Thức) " : "Sát thương "}×${k.mult} · ${pc(k.mp)}% linh lực · hồi ${k.cd} hiệp · ${k.elem == null ? "theo hệ tâm pháp" : "hệ " + el}${k.fx ? ` · ${k.boat ? "" : "Đại Thành: "}${k.fx === "stun" ? "Choáng" : "Thiêu đốt"}` : ""}`;
  if (k.sub === "def") return `Giảm ${pc(k.val)}% sát thương trong ${k.dur} đòn · ${pc(k.mp)}% linh lực · hồi ${k.cd} hiệp`;
  if (k.sub === "move") return `Nội tại: +${k.val} Thân Pháp`;
  return `Mất ${pc(k.hpCost)}% khí huyết, +${pc(k.val)}% sát thương cả trận`;
}
function renderSkills() {
  const learned = SKILLS.filter(k => S.skills[k.id]), card = k => {
    const e = S.skills[k.id], M = MAST[e.lv - 1], isMain = k.kind === "main", on = isMain ? S.main === k.id : (k.sub === "atk" || k.sub === "def") ? loadHas(k.id) : S.aux.includes(k.id), lock = !isMain && !artOk(k);
    const act = isMain
      ? `<button data-sm="${k.id}" ${S.dead || on ? "disabled" : ""}>${imgTag("skills", k.id)}${k.name}${on ? " ✓" : ""}<small>${k.grade} · ${M.name}${M.yi ? " · " + (k.yi || "Ý Cảnh") : ""} · ${skillDesc(k)}${!on && unfit(k) ? " · ÉP LUYỆN: dễ Tẩu Hỏa Nhập Ma" : ""}${!on && needsTan(k.id) ? " · Tán Công Trùng Tu: tụt 1 tầng, mất tâm pháp cũ" : ""}</small></button>`
      : `<button data-sa="${k.id}" ${S.dead || (lock && !on) ? "disabled" : ""}>${imgTag("skills", k.id)}${k.name}${on ? " ✓" : ""}<small>${lock ? `Cần tu luyện ${SK(k.art).name} · ` : ""}${k.grade} · ${M.name}${M.yi ? " · " + (k.yi || "Ý Cảnh") : ""} · ${skillDesc(k)}</small></button>`;
    const up = e.lv >= 4 ? "" : `<button class="ghost" data-sg="${k.id}" ${S.dead || S.qi < masterCost(k.id) ? "disabled" : ""}>Lĩnh ngộ lên ${MAST[e.lv].name}<small>${masterCost(k.id)} linh khí · điểm ${e.xp}/${XP_NEED[e.lv - 1]}</small></button>`;
    return `<div class="sk">${act}${up}</div>`;
  };
  const mine = k => card(k);
  const sec = (t, a) => a.length ? `<h3 class="sk-h">${t}</h3>` + a.join("") : "";
  const bt = worn("phichu"), bsel = boatSel(), boatSec = bt && bt.skills
    ? `<h3 class="sk-h">Phi chu kỹ · ${bt.name} (${bsel.length}/${boatSlots()} mang vào trận, ✓ = đã chọn)</h3>` + bt.skills.map(k => `<div class="sk"><button data-sb="${k.id}" ${S.dead ? "disabled" : ""}>${imgTag("equips", bt.id)}${k.name}${bsel.includes(k.id) ? " ✓" : ""}<small>Phi chu · ${skillDesc(k)}</small></button></div>`).join("")
    : `<div class="mini" style="grid-column:1/-1">Phi chu kỹ: chưa trang bị phi chu (mua ở tiệm Binh Khí / đấu giá, trang bị ở ô Phi chu). Mỗi phi chu có 3 kỹ năng để chọn.</div>`;
  const m = mainSk(), warn = [mismatch() ? `Lệch hệ (tâm pháp ${elemName(m.elem)} ≠ linh căn ${elemName(S.elem)}): tu luyện chậm 50%` : "", unfit(m) ? "Đang ép luyện: mỗi lần tu luyện có thể Tẩu Hỏa Nhập Ma" : ""].filter(Boolean).join("<br>");
  const chip = (t, i) => { const id = S.loadout && S.loadout[t][i], k = id && SK(id); return k ? `<button class="ghost" data-su="${t}:${i}">${k.name} ✕</button>` : `<button class="ghost" disabled>Ô ${i + 1}: trống</button>`; };
  const slotBar = `<div class="mini" style="grid-column:1/-1"><b>Ô chiến đấu</b> (chạm chiêu bên dưới để lắp, chạm ✕ để tháo)<div class="sk-slots">${Array.from({ length: atkN() }, (_, i) => chip("atk", i)).join("")}</div><div class="sk-slots">${[0, 1].map(i => chip("def", i)).join("")}</div></div>`;
  $("skills").innerHTML = slotBar + `<div class="mini" style="grid-column:1/-1">Linh căn hệ ${elemName(S.elem)}${S.elem < 0 ? " (học mọi hệ, không bị lệch)" : ""} · Tâm pháp: ${m.name} (${mast(m.id).name}) · Ngộ Tính ${ngo()} · Linh lực mỗi trận ${maxMp()}<br>Chiêu phụ trợ (thân pháp/bí thuật/ngưng thần) ${S.aux.length}/${auxSlots()} · Chính Khí ${S.chinh} · Ma Khí ${S.ma}${warn ? "<br>" + warn : ""}</div>` +
    sec("Tâm pháp đã học (chỉ tu 1 bộ)", learned.filter(k => k.kind === "main").map(mine)) +
    sec("Chiêu của công pháp tấn công (✓ = đang lắp ở ô chiến đấu)", learned.filter(k => k.kind === "aux" && k.src === "art").map(mine)) +
    sec("Chiêu thức đã học (✓ = trang bị)", learned.filter(k => k.kind === "aux" && k.src !== "art").map(mine)) + boatSec +
    `<div class="mini" style="grid-column:1/-1">Muốn học công pháp mới: tab Tàng Kinh Các.</div>`;
  document.querySelectorAll("[data-sm]").forEach(el => el.onclick = () => { const id = el.dataset.sm; if (needsTan(id) && !confirm("Tán Công Trùng Tu: phế tâm pháp hiện tại và tụt một tầng tu vi (giữ Căn Cốt, Ngộ Tính). Tiếp tục?")) return; setMain(id); });
  document.querySelectorAll("[data-sa]").forEach(el => el.onclick = () => toggleAux(el.dataset.sa));
  document.querySelectorAll("[data-su]").forEach(el => el.onclick = () => { const [t, i] = el.dataset.su.split(":"); unloadSlot(t, +i); });
  document.querySelectorAll("[data-sb]").forEach(el => el.onclick = () => toggleBoatSk(el.dataset.sb));
  document.querySelectorAll("[data-sg]").forEach(el => el.onclick = () => masterSkill(el.dataset.sg));
}
