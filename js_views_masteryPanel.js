// Bách nghệ → Mastery: thông thạo vũ khí/quyền pháp, Ý Cảnh, thu hồn (Ma đạo)
function renderMastery() {
  const mas = WTYPES.map(w => {
    const e = S.mas[w.id], M = MASLV[e.lv], c = masCost(w.id), max = e.lv >= 4;
    return `<div class="sk"><div class="slotcard"><b>${w.name} — ${M.name}</b><small>Điểm ${max ? "tối đa" : `${e.xp}/${MAS_XP[e.lv]}`} · Buff công +${pc(M.atk)}% (khi đeo vũ khí cùng loại) · hiệu quả trang bị/chiêu ×${M.eff}${e.lv === 0 ? " (chưa luyện: bị giảm)" : ""}</small></div>` +
      (max ? "" : `<button class="ghost" data-tm="${w.id}" ${S.dead || S.qi < c ? "disabled" : ""}>Tập luyện ${w.name}<small>${c} linh khí · +5 điểm</small></button>`) + `</div>`;
  }).join("");
  const yi = WTYPES.map(w => {
    const lv = yiLv(w.id), c = yiCost(w.id), req = yiReq(w.id), ok = masLv(w.id) >= req;
    const eff = lv ? `Chiêu ${w.name} +${pc(YI_DMG * lv)}% sát thương, +${pc(YI_CRIT * lv)}% bộc phát` : "Chưa lĩnh ngộ";
    return `<div class="sk"><div class="slotcard"><b>${w.yi} — cấp ${lv}/${YI_MAX}</b><small>${eff}</small></div>` +
      (lv >= YI_MAX ? "" : `<button class="ghost" data-ty="${w.id}" ${S.dead || !ok || S.qi < c ? "disabled" : ""}>${lv ? "Nâng" : "Lĩnh ngộ"} ${w.yi}<small>${ok ? `${c} linh khí` : `Cần ${MASLV[req].name} ${w.name}`}</small></button>`) + `</div>`;
  }).join("");
  const sg = soulGear(), on = soulOn();
  const soul = on
    ? `<div class="sk" style="grid-column:1/-1"><div class="slotcard"><b>Hồn: ${S.hon || 0}/${soulCap()}</b><small>Nguồn: ${[maDao() ? "Ma đạo" : "", sg ? sg.name : ""].filter(Boolean).join(" + ")} · mỗi hồn +${pc(SOUL_ATK)}% công (hiện +${pc((S.hon || 0) * SOUL_ATK)}%) · tự thu hồn khi hạ gục địch</small></div><button class="ghost" data-soul="1" ${S.dead || !(S.hon > 0) ? "disabled" : ""}>Luyện hóa 1 hồn<small>-1 hồn · +${Math.max(1, Math.floor(need() * 0.06))} linh khí</small></button></div>`
    : `<div class="mini" style="grid-column:1/-1">Chỉ dành cho Ma đạo (Ma Khí ≥ 30, danh hiệu Ma Đầu hoặc Thôn Phệ Thể) hoặc khi trang bị pháp bảo thu hồn như Thập Hồn Phiên.</div>`;
  const nghe = NGHE.map(n => { const lv = ngheLv(n.id), L = NGHE_LV[lv], nx = NGHE_LV[lv + 1], pts = nghePts(n.id);
    return `<div class="sk"><div class="slotcard"><b>${n.name} — ${L.name}</b><small>Điểm ${pts}${nx ? "/" + nx.at : " (tối đa)"} · chế tác thành công ${ngheN(n.id)} lần + Thần Thức ${thuc()} · thành công +${pc(L.ok)}%${n.id === "dan" ? `, phẩm chất +${L.q}` : ""}</small></div></div>`; }).join("");
  const nour = S.hon > 0 ? `<button class="ghost" data-nour="1" ${S.dead ? "disabled" : ""}>Nuôi Thần Hồn<small>1 Linh Hồn → +5 Thần Hồn (hiện ${thanHon()}${soulReq() ? `, cần ${soulReq()} để đột phá` : ""})</small></button>` : "";
  $("mastery").innerHTML = `<h3 class="sk-h">Bách nghệ</h3><div class="mini" style="grid-column:1/-1">Điểm thông thạo = số lần chế tác thành công + Thần Thức. Thông thạo cao: tăng tỷ lệ thành công, phẩm chất, mở đan phương cao cấp.</div>` + nghe + `<h3 class="sk-h">Thông thạo</h3><div class="mini" style="grid-column:1/-1">Đeo trang bị hoặc dùng chiêu thức thuộc loại chưa luyện sẽ bị giảm hiệu quả. Dùng chiêu trong chiến đấu cũng tăng điểm.</div>` + mas +
    `<h3 class="sk-h">Ý Cảnh</h3>` + yi + `<h3 class="sk-h">Thu hồn (Ma đạo)</h3><div class="mini" style="grid-column:1/-1">Chỉ thu được hồn của kẻ có Thần Hồn ≥ ${SOUL_MIN}; mỗi ${SOUL_PER_LINH} điểm Thần Hồn = 1 Linh Hồn (đang tích lũy ${S.soulPool || 0}/${SOUL_PER_LINH}).</div>` + soul + nour;
  $("mastery").querySelectorAll("[data-tm]").forEach(el => el.onclick = () => trainMas(el.dataset.tm));
  $("mastery").querySelectorAll("[data-ty]").forEach(el => el.onclick = () => upgradeYi(el.dataset.ty));
  $("mastery").querySelectorAll("[data-nour]").forEach(el => el.onclick = nourishSoul);
  $("mastery").querySelectorAll("[data-soul]").forEach(el => el.onclick = refineSoul);
}
