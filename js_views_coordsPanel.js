// Cài đặt → Tọa độ: vị trí hiện tại, nhiệm vụ đang làm, danh sách địa điểm kèm tọa độ và quãng đường; đi theo tọa độ
let COORD_F = "all", COORD_N = 25;
const COORD_FILTERS = [["all", "Tất cả"], ["ms", "Nhiệm vụ"], ["market", "Thôn·Thành"], ["sect", "Tông môn"], ["wild", "Hoang dã"]];
function renderCoords() {
  const el = $("coords"); if (!el) return;
  const h = here(), lock = S.dead || busy(), msIds = new Set((S.ms || []).map(m => m.place));
  let list = world().places.filter(p => p.id !== S.pos).filter(p => COORD_F === "all" || (COORD_F === "ms" && msIds.has(p.id)) || (COORD_F === "market" && MARKET_KINDS.includes(p.kind)) || (COORD_F === "sect" && SECT_KINDS.includes(p.kind)) || (COORD_F === "wild" && WILD_KINDS.includes(p.kind)));
  list = list.map(p => ({ p, y: travelYears(h, p) })).sort((a, b) => a.y - b.y);
  const row = ({ p, y }) => { const m = msAt(p.id), e = (S.wev || []).find(v => v.place === p.id);
    return `<div class="mrow"><div><b>${m ? "★ " : ""}${p.name}</b><small>${PLACE_KINDS[p.kind].name} · (${p.x}, ${p.y}) · đi ${fmtYears(y)}${e ? ` · ${e.title}` : ""}${m ? ` · NV: ${m.title}` : ""}</small></div><div class="mbt"><button data-cg="${p.id}" ${lock || (p.kind === "biCanh" && S.realm < 1) ? "disabled" : ""}>Đi</button><button class="ghost" data-cv="${p.id}">Xem</button></div></div>`; };
  const near = nearestPlace(+(el.querySelector("#cx") || {}).value || 0, +(el.querySelector("#cy") || {}).value || 0);
  el.innerHTML = `<div class="sect-head"><b>Vị trí: ${h.name}</b><small>${dateStr()} · ${PLACE_KINDS[h.kind].name} · tọa độ (${h.x}, ${h.y}) / bản đồ ${world().W}×${world().H}</small></div>
    <div class="cgo"><span>Đi tới tọa độ</span><input id="cx" type="number" inputmode="numeric" placeholder="X" min="0" max="${world().W}"><input id="cy" type="number" inputmode="numeric" placeholder="Y" min="0" max="${world().H}"><button id="cgoBtn" ${lock ? "disabled" : ""}>Đi</button></div><div class="mini" id="cnear">Nhập tọa độ: sẽ đến nơi gần nhất.</div>
    ${(S.ms || []).length ? `<h4>Nhiệm vụ đang làm</h4>` + S.ms.map(m => `<div class="mrow"><div><b>★ ${m.title}</b><small>Tọa độ (${placeOf(m.place).x}, ${placeOf(m.place).y}) · còn ${fmtYears(m.exp - S.clock)}</small></div><div class="mbt"><button data-cg="${m.place}" ${lock || m.place === S.pos ? "disabled" : ""}>${m.place === S.pos ? "Đã tới" : "Đi"}</button></div></div>`).join("") : ""}
    <div class="fl-tabs">${COORD_FILTERS.map(([k, n]) => `<button data-cf="${k}" class="${COORD_F === k ? "on" : ""}">${n}</button>`).join("")}</div>` +
    list.slice(0, COORD_N).map(row).join("") + (list.length > COORD_N ? `<button class="ghost" id="cmore">Hiện thêm (${list.length - COORD_N})</button>` : list.length ? "" : `<div class="mini">Không có địa điểm nào.</div>`);
  el.querySelectorAll("[data-cf]").forEach(b => b.onclick = () => { COORD_F = b.dataset.cf; COORD_N = 25; renderCoords(); });
  el.querySelectorAll("[data-cg]").forEach(b => b.onclick = () => travelTo(+b.dataset.cg));
  el.querySelectorAll("[data-cv]").forEach(b => b.onclick = () => { MV.sel = +b.dataset.cv; MV.sub = "map"; MV.at = S.pos; setTab("map"); centerOn(placeOf(+b.dataset.cv)); renderMarkers(); renderCard(); });
  if ($("cmore")) $("cmore").onclick = () => { COORD_N += 25; renderCoords(); };
  const upd = () => { const x = $("cx").value, y = $("cy").value, n = $("cnear"); if (x === "" || y === "") return; const r = nearestPlace(+x, +y); n.textContent = `Gần nhất: ${r.p.name} (${r.p.x}, ${r.p.y}) · đi ${fmtYears(travelYears(h, r.p))}`; };
  $("cx").oninput = $("cy").oninput = upd;
  $("cgoBtn").onclick = () => { const x = $("cx").value, y = $("cy").value; if (x === "" || y === "") return; const r = nearestPlace(+x, +y); if (r.p.id === S.pos) return log("Ngươi đang ở đó rồi.", "gold"), render(); travelTo(r.p.id); };
}
