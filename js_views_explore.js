// Lịch luyện → tab con "Khám phá": đi khám phá, kỳ ngộ, sự kiện, bí cảnh và CHIẾN ĐẤU theo lượt
function renderExplore() {
  const sub = $("mapsub"), el = $("mapexp"); if (!sub || !el) return;
  if (S.battle) MV.sub = "exp";
  const on = MV.sub === "exp";
  document.body.classList.toggle("map-exp", on);
  sub.innerHTML = [["map", "Bản đồ"], ["exp", S.battle ? "⚔ Giao chiến" : "Khám phá"]].map(([k, n]) => `<button data-ms="${k}" class="${(MV.sub || "map") === k ? "on" : ""}">${n}${k === "exp" && S.pending ? " ❗" : ""}</button>`).join("");
  sub.querySelectorAll("[data-ms]").forEach(b => b.onclick = () => { MV.sub = b.dataset.ms; renderExplore(); });
  el.hidden = !on; if (!on) return;
  if (S.battle) { el.innerHTML = battleHtml(S.battle); return bindBattle(el); }
  const p = here(), k = PLACE_KINDS[p.kind], bi = p.kind === "biCanh", lock = S.dead || !!S.pending || S.hp <= 1;
  const e = (S.wev || []).find(v => v.place === p.id), ms = msHere();
  const recent = [...$("log").children].slice(0, 4).map(x => `<p class="${x.className}">${x.innerHTML}</p>`).join("");
  const lb = S.lastBattle ? `<div class="mini">Trận gần nhất: ${S.lastBattle.win === true ? "thắng" : S.lastBattle.win === false ? "thua" : "đào tẩu"} ${S.lastBattle.name}.</div>` : "";
  el.innerHTML = `<h3>Khám phá</h3><div class="mini">${dateStr()} · ${p.name} · ${k.name} · tọa độ (${p.x}, ${p.y})${S.pending ? " · đang chờ lựa chọn (tab Tu hành)" : S.dead ? " · đã tọa hóa" : S.hp <= 1 ? " · khí huyết quá thấp, hãy Điều tức" : ""}</div>` +
    `<button class="go" data-x="go" ${lock ? "disabled" : ""}>${bi ? "Thám hiểm bí cảnh" : "Đi khám phá"}<small>1 năm · yêu thú, kỳ ngộ, đánh nhau, sự kiện ngẫu nhiên${bi && S.realm < 1 ? " · cần Trúc Cơ" : ""}</small></button>` +
    ms.map(m => `<div class="cd-ev"><span><b>Nhiệm vụ:</b> ${m.title}</span><button class="go2" data-x="ms${m.id}" ${S.dead || S.pending ? "disabled" : ""}>Làm</button></div>`).join("") +
    (e ? `<div class="cd-ev"><span><b>${e.title}</b> · còn chừng ${fmtYears(e.exp - S.clock)}</span><button class="go2" data-x="ev" ${S.dead || S.pending ? "disabled" : ""}>Tham gia</button></div>` : "") + lb +
    (recent ? `<div class="mini">Vừa xảy ra:</div><div class="exlog">${recent}</div>` : "");
  el.querySelectorAll("[data-x]").forEach(b => b.onclick = () => {
    const x = b.dataset.x;
    if (x === "ev") return attendEvent(e.id);
    if (x.startsWith("ms")) return doMission(+x.slice(2));
    if (bi && S.realm < 1) { log(`${p.name} quá nguy hiểm, cần đạt Trúc Cơ trở lên mới dám bước vào.`, "bad"); return render(); }
    act("explore");
  });
}
