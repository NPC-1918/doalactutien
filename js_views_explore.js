// Lịch luyện → tab con "Khám phá" (cạnh tab Bản đồ): đi khám phá, kỳ ngộ, sự kiện, bí cảnh
function renderExplore() {
  const sub = $("mapsub"), el = $("mapexp"); if (!sub || !el) return;
  const on = MV.sub === "exp";
  document.body.classList.toggle("map-exp", on);
  sub.innerHTML = [["map", "Bản đồ"], ["exp", "Khám phá"]].map(([k, n]) => `<button data-ms="${k}" class="${(MV.sub || "map") === k ? "on" : ""}">${n}${k === "exp" && S.pending ? " ❗" : ""}</button>`).join("");
  sub.querySelectorAll("[data-ms]").forEach(b => b.onclick = () => { MV.sub = b.dataset.ms; renderExplore(); });
  el.hidden = !on; if (!on) return;
  const p = here(), k = PLACE_KINDS[p.kind], bi = p.kind === "biCanh", lock = S.dead || !!S.pending || S.hp <= 1;
  const e = (S.wev || []).find(v => v.place === p.id);
  const recent = [...$("log").children].slice(0, 4).map(x => `<p class="${x.className}">${x.innerHTML}</p>`).join("");
  el.innerHTML = `<h3>Khám phá</h3><div class="mini">Đang ở ${p.name} · ${k.name}${S.pending ? " · đang chờ lựa chọn (tab Tu hành)" : S.dead ? " · đã tọa hóa" : S.hp <= 1 ? " · khí huyết quá thấp, hãy Điều tức" : ""}</div>` +
    `<button class="go" data-x="go" ${lock ? "disabled" : ""}>${bi ? "Thám hiểm bí cảnh" : "Đi khám phá"}<small>1 năm · yêu thú, kỳ ngộ, sự kiện ngẫu nhiên${bi && S.realm < 1 ? " · cần Trúc Cơ" : ""}</small></button>` +
    (e ? `<div class="cd-ev"><span><b>${e.title}</b> · còn chừng ${fmtYears(e.exp - S.clock)}</span><button class="go2" data-x="ev" ${S.dead || S.pending ? "disabled" : ""}>Tham gia</button></div>` : "") +
    (recent ? `<div class="mini">Vừa xảy ra:</div><div class="exlog">${recent}</div>` : "");
  el.querySelectorAll("[data-x]").forEach(b => b.onclick = () => {
    if (b.dataset.x === "ev") return attendEvent(e.id);
    if (bi && S.realm < 1) { log(`${p.name} quá nguy hiểm, cần đạt Trúc Cơ trở lên mới dám bước vào.`, "bad"); return render(); }
    act("explore");
  });
}
