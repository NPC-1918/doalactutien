// Lịch luyện → tab con "Khám phá": nơi đang đứng (tọa độ), đi khám phá, kỳ ngộ, sự kiện, bí cảnh và CHIẾN ĐẤU theo lượt.
// Không còn bản đồ: di chuyển bằng tab con "Tọa độ" (js_views_coordsPanel.js).
const SITE_HINT = { hang: "khoáng thạch, thảo dược", dao: "di vật, thảo dược", duoc: "nhiều thảo dược", mo: "mạch linh thạch", mo2: "di vật cổ tu, cơ quan nguy hiểm", tich: "lĩnh ngộ linh khí từ trận văn", cam: "phần thưởng lớn, cực kỳ nguy hiểm" };
function renderExplore() {
  const el = $("explore"); if (!el) return;
  if (!S.started) return;
  if (S.battle) { el.innerHTML = `<div class="mini">Đang giao chiến — màn hình giao chiến đang mở.</div>`; return; }
  const p = here(), k = PLACE_KINDS[p.kind], dead = S.dead || busy(), lock = S.dead || !!S.pending || S.hp <= 1 || tooWeak(p);
  const e = (S.wev || []).find(v => v.place === p.id), ms = msHere();
  const member = inSect() && S.sectId === p.id, jr = SECT_KINDS.includes(p.kind) && !member ? joinReq(p) : null;
  const act1 = MARKET_KINDS.includes(p.kind) ? ["enter", "Vào phố", "Mở cửa tiệm của nơi này"] : member ? ["sect", "Vào sơn môn", "Mở tab Tông môn"] : SECT_KINDS.includes(p.kind) ? ["join", "Xin nhập môn", jr && !jr.ok ? jr.text : "Gia nhập tông môn này"] : null;
  const recent = [...$("log").children].slice(0, 4).map(x => `<p class="${x.className}">${x.innerHTML}</p>`).join("");
  const lb = S.lastBattle ? `<div class="mini">Trận gần nhất: ${S.lastBattle.win === true ? "thắng" : S.lastBattle.win === false ? "thua" : "đào tẩu"} ${S.lastBattle.name}.</div>` : "";
  const state = S.dead ? "đã tọa hóa" : S.pending ? "đang chờ lựa chọn (tab Tu hành)" : S.hp <= 1 ? "khí huyết quá thấp, hãy Điều tức" : "";
  el.innerHTML = `<div class="loc-card">${SECT_KINDS.includes(p.kind) ? sectAvatar(p, "sect-av") : `<span class="loc-g ${k.shape}" style="--c:${k.color}">${p.glyph}</span>`}<div><b>${p.name}</b><small>${k.name}${p.region ? " · " + p.region : ""}</small><div class="coord">Tọa độ <em>(${p.x}, ${p.y})</em></div></div></div>
    <div class="mini">${dateStr()}${state ? " · " + state : ""}</div>` +
    `<button class="go" data-x="go" ${lock ? "disabled" : ""}>${EXPLORE_KINDS.includes(p.kind) || p.kind === "biCanh" ? `Thám hiểm ${k.name.toLowerCase()}` : "Đi khám phá"}<small>Mất ngẫu nhiên từ ${fmtDays(EXPLORE_MIN_DAYS)} đến ${fmtDays(EXPLORE_MAX_DAYS)} · yêu thú, kỳ ngộ, đánh nhau, sự kiện${k.site ? ` · dễ gặp ${SITE_HINT[k.site]}` : ""}${tooWeak(p) ? ` · cần ${needRealm(p)}` : ""}</small></button>` +
    (act1 ? `<button class="go2b" data-x="${act1[0]}" ${dead || (jr && !jr.ok) ? "disabled" : ""}>${act1[1]}<small>${act1[2]}</small></button>` : "") +
    (S.organTarget ? `<div class="cd-ev organ"><span><b>${organOf(S.organTarget.id).name}</b> nơi ${S.organTarget.from}</span><button class="go2" data-x="organ" ${S.dead || busy() ? "disabled" : ""}>${organOf(S.organTarget.id).act} ngay</button></div>` : "") +
    (S.loot ? `<div class="cd-ev"><span><b>${S.loot.npc ? "Lục soát" : "Xẻ xác"}</b> ${S.loot.name} vừa hạ</span><button class="go2" data-x="loot" ${S.dead || busy() ? "disabled" : ""}>${S.loot.npc ? "Lục soát" : "Xẻ xác"}</button></div>` : "") +
    ms.map(m => `<div class="cd-ev"><span><b>Nhiệm vụ:</b> ${m.title}</span><button class="go2" data-x="ms${m.id}" ${S.dead || S.pending ? "disabled" : ""}>Làm</button></div>`).join("") +
    (e ? `<div class="cd-ev"><span><b>${e.title}</b> · còn chừng ${fmtYears(e.exp - S.clock)}</span><button class="go2" data-x="ev" ${S.dead || S.pending ? "disabled" : ""}>Tham gia</button></div>` : "") + lb +
    (recent ? `<div class="mini">Vừa xảy ra:</div><div class="exlog">${recent}</div>` : "") +
    `<div class="mini">Muốn đi nơi khác: tab con <b>Tọa độ</b> (nhập X, Y hoặc chọn từ danh sách ${world().places.length} địa điểm).</div>`;
  el.querySelectorAll("[data-x]").forEach(b => b.onclick = () => {
    const x = b.dataset.x;
    if (x === "ev") return attendEvent(e.id);
    if (x === "organ") return takeOrganTarget();
    if (x === "loot") return takeLoot();
    if (x.startsWith("ms")) return doMission(+x.slice(2));
    if (x === "enter") return openFloat("shop");
    if (x === "sect") { SECT_OPEN = null; return setTab("tong"); }
    if (x === "join") return joinSect(p.id);
    if (tooWeak(p)) { log(`${p.name} quá nguy hiểm, cần đạt ${needRealm(p)} trở lên mới dám bước vào.`, "bad"); return render(); }
    act("explore");
  });
}
