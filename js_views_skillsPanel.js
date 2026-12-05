// Bảng công pháp & thần thông
function skillDesc(k) {
  const el = elemName(k.elem), pc = x => Math.round(x * 100);
  if (k.kind === "main") return `Tu luyện ×${k.qi}${k.hp ? `, +${(k.hp * 100).toFixed(1)}% khí huyết/tầng` : ""}${k.thuc ? `, +${k.thuc} Thần Thức/tầng` : ""} · hệ ${el}${k.realm ? ` · cần ${REALMS[k.realm].name}` : ""}${k.ngo ? ` · Ngộ Tính ${k.ngo}` : ""}`;
  if (k.sub === "atk") return `Sát thương ×${k.mult} · ${pc(k.mp)}% linh lực · hồi ${k.cd} hiệp · ${k.elem == null ? "theo hệ tâm pháp" : "hệ " + el}${k.fx ? ` · Đại Thành: ${k.fx === "stun" ? "Choáng" : "Thiêu đốt"}` : ""}`;
  if (k.sub === "def") return `Giảm ${pc(k.val)}% sát thương trong ${k.dur} đòn · ${pc(k.mp)}% linh lực · hồi ${k.cd} hiệp`;
  if (k.sub === "move") return `Nội tại: +${k.val} Thân Pháp`;
  return `Mất ${pc(k.hpCost)}% khí huyết, +${pc(k.val)}% sát thương cả trận`;
}
function renderSkills() {
  const learned = SKILLS.filter(k => S.skills[k.id]), card = k => {
    const e = S.skills[k.id], M = MAST[e.lv - 1], isMain = k.kind === "main", on = isMain ? S.main === k.id : S.aux.includes(k.id);
    const act = isMain
      ? `<button data-sm="${k.id}" ${S.dead || on ? "disabled" : ""}>${imgTag("skills", k.id)}${k.name}${on ? " ✓" : ""}<small>${M.name}${M.yi ? " · " + (k.yi || "Ý Cảnh") : ""} · ${skillDesc(k)}${!on && unfit(k) ? " · ÉP LUYỆN: dễ Tẩu Hỏa Nhập Ma" : ""}${!on && needsTan(k.id) ? " · Tán Công Trùng Tu: tụt 1 tầng, mất tâm pháp cũ" : ""}</small></button>`
      : `<button data-sa="${k.id}" ${S.dead ? "disabled" : ""}>${imgTag("skills", k.id)}${k.name}${on ? " ✓" : ""}<small>${M.name}${M.yi ? " · " + (k.yi || "Ý Cảnh") : ""} · ${skillDesc(k)}</small></button>`;
    const up = e.lv >= 4 ? "" : `<button class="ghost" data-sg="${k.id}" ${S.dead || S.qi < masterCost(k.id) ? "disabled" : ""}>Lĩnh ngộ lên ${MAST[e.lv].name}<small>${masterCost(k.id)} linh khí · điểm ${e.xp}/${XP_NEED[e.lv - 1]}</small></button>`;
    return `<div class="sk">${act}${up}</div>`;
  };
  const mine = k => card(k), learnable = SKILLS.filter(k => !S.skills[k.id] && !(k.src === "sect" && !learnInfo(k).can && learnInfo(k).text.startsWith("Cần là")) && !(k.clan && !O().cp));
  const sec = (t, a) => a.length ? `<h3 class="sk-h">${t}</h3>` + a.join("") : "";
  const m = mainSk(), warn = [mismatch() ? `Lệch hệ (tâm pháp ${elemName(m.elem)} ≠ linh căn ${elemName(S.elem)}): tu luyện chậm 50%` : "", unfit(m) ? "Đang ép luyện: mỗi lần tu luyện có thể Tẩu Hỏa Nhập Ma" : ""].filter(Boolean).join("<br>");
  $("skills").innerHTML = `<div class="mini" style="grid-column:1/-1">Linh căn hệ ${elemName(S.elem)}${S.elem < 0 ? " (học mọi hệ, không bị lệch)" : ""} · Tâm pháp: ${m.name} (${mast(m.id).name}) · Ngộ Tính ${ngo()} · Linh lực mỗi trận ${maxMp()}<br>Chiêu thức ${S.aux.length}/${auxSlots()} · Chính Khí ${S.chinh} · Ma Khí ${S.ma}${warn ? "<br>" + warn : ""}</div>` +
    sec("Tâm pháp đã học (chỉ tu 1 bộ)", learned.filter(k => k.kind === "main").map(mine)) +
    sec("Chiêu thức đã học (✓ = trang bị)", learned.filter(k => k.kind === "aux").map(mine)) +
    sec("Có thể học", learnable.map(k => { const L = learnInfo(k); return `<button data-sl="${k.id}" ${S.dead || !L.can ? "disabled" : ""}>${imgTag("skills", k.id)}${k.name}<small>${{ common: "Phổ thông", sect: "Tông môn/Gia tộc", rare: "Bí kíp hiếm", demonic: "Ma công" }[k.src]} · ${skillDesc(k)}<br>${L.text}</small></button>`; }));
  document.querySelectorAll("[data-sm]").forEach(el => el.onclick = () => { const id = el.dataset.sm; if (needsTan(id) && !confirm("Tán Công Trùng Tu: phế tâm pháp hiện tại và tụt một tầng tu vi (giữ Căn Cốt, Ngộ Tính). Tiếp tục?")) return; setMain(id); });
  document.querySelectorAll("[data-sa]").forEach(el => el.onclick = () => toggleAux(el.dataset.sa));
  document.querySelectorAll("[data-sg]").forEach(el => el.onclick = () => masterSkill(el.dataset.sg));
  document.querySelectorAll("[data-sl]").forEach(el => el.onclick = () => learnSkill(el.dataset.sl));
}
