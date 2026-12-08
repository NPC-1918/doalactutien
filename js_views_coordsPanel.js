// Lịch luyện → Tọa độ + Sự kiện. Không có bản đồ: người chơi đi bằng tọa độ (x, y) hoặc chọn địa điểm trong danh sách.
const CO = { f: "all", n: 30, q: "", x: "", y: "" };
const COORD_FILTERS = [["all", "Tất cả"], ["ms", "Nhiệm vụ"], ["ev", "Sự kiện"], ["market", "Thôn·Thành"], ["sect", "Tông môn"], ["wild", "Hoang dã"], ["site", "Thám hiểm"]];
const EVF_TABS = [["", "Tất cả"], ["tongmon", "Tông môn"], ["coduyen", "Cơ duyên"], ["hiemhoa", "Hiểm họa"], ["thientai", "Thiên tài"], ["lehoi", "Lễ hội"]];
let EVF = "";
const placeLine = p => `${PLACE_KINDS[p.kind].name} · (${p.x}, ${p.y})${p.region ? " · " + p.region : ""}`;

function coordRows() {
  const h = here(), msIds = new Set((S.ms || []).map(m => m.place)), evIds = new Set((S.wev || []).map(e => e.place)), q = slug(CO.q || "");
  const okF = p => CO.f === "all" || (CO.f === "ms" && msIds.has(p.id)) || (CO.f === "ev" && evIds.has(p.id)) || (CO.f === "market" && MARKET_KINDS.includes(p.kind)) ||
    (CO.f === "sect" && SECT_KINDS.includes(p.kind)) || (CO.f === "wild" && ["sonMach", "yeu", "biCanh"].includes(p.kind)) || (CO.f === "site" && EXPLORE_KINDS.includes(p.kind));
  return world().places.filter(p => p.id !== S.pos && okF(p) && (!q || slug(p.name + " " + PLACE_KINDS[p.kind].name + " " + (p.region || "")).includes(q))).map(p => ({ p, y: travelYears(h, p) })).sort((a, b) => a.y - b.y);
}
function coordRow({ p, y }) {
  const lock = S.dead || busy(), m = msAt(p.id), e = (S.wev || []).find(v => v.place === p.id), weak = tooWeak(p), sea = world().dist(here(), p) / Math.hypot(p.x - here().x, p.y - here().y) > 1.05;
  return `<div class="mrow"><div><b>${m ? "★ " : ""}${e ? "❗ " : ""}${p.name}</b><small>${placeLine(p)}</small><small>Đi ${fmtYears(y)}${sea ? " (vượt biển)" : ""}${weak ? ` · cần ${needRealm(p)}` : ""}${e ? ` · ${e.title}` : ""}${m ? ` · NV: ${m.title}` : ""}</small></div><div class="mbt"><button data-cg="${p.id}" ${lock || weak ? "disabled" : ""}>Đi</button></div></div>`;
}
function renderCoords() {
  const el = $("coords"); if (!el || !S.started) return;
  const h = here(), lock = S.dead || busy(), msL = S.ms || [], w = world();
  const keep = id => { const n = el.querySelector("#" + id); return n ? n.value : ""; };
  if (el.querySelector("#cx")) { CO.x = keep("cx"); CO.y = keep("cy"); CO.q = keep("cq"); }
  el.innerHTML = `<div class="loc-card">${SECT_KINDS.includes(h.kind) ? sectAvatar(h, "sect-av") : `<span class="loc-g ${PLACE_KINDS[h.kind].shape}" style="--c:${PLACE_KINDS[h.kind].color}">${h.glyph}</span>`}<div><b>Đang ở: ${h.name}</b><small>${placeLine(h)}</small><small>${dateStr()} · thế giới ${w.W} × ${w.H} · ${w.places.length} tọa độ</small></div></div>
    <div class="cgo"><span>Đến tọa độ</span><input id="cx" type="number" inputmode="numeric" placeholder="X (0–${w.W})" min="0" max="${w.W}" value="${CO.x}"><input id="cy" type="number" inputmode="numeric" placeholder="Y (0–${w.H})" min="0" max="${w.H}" value="${CO.y}"><button id="cgoBtn" ${lock ? "disabled" : ""}>Đi</button></div>
    <div class="mini" id="cnear">Nhập X, Y: sẽ đến địa điểm gần tọa độ đó nhất.</div>
    ${msL.length ? `<h4>Nhiệm vụ đang làm</h4>` + msL.map(m => { const pl = placeOf(m.place); return `<div class="mrow"><div><b>★ ${m.title}</b><small>${placeLine(pl)} · còn ${fmtYears(m.exp - S.clock)}</small></div><div class="mbt"><button data-cg="${m.place}" ${lock || m.place === S.pos ? "disabled" : ""}>${m.place === S.pos ? "Đã tới" : "Đi"}</button></div></div>`; }).join("") : ""}
    <h4>Danh sách tọa độ</h4>
    <input id="cq" class="csearch" type="search" placeholder="Tìm theo tên, loại, vùng…" value="${CO.q.replace(/"/g, "&quot;")}">
    <div class="fl-tabs">${COORD_FILTERS.map(([k, n]) => `<button data-cf="${k}" class="${CO.f === k ? "on" : ""}">${n}</button>`).join("")}</div><div id="clist"></div>`;
  const upd = () => { const x = $("cx").value, y = $("cy").value, n = $("cnear"); if (x === "" || y === "") { n.textContent = "Nhập X, Y: sẽ đến địa điểm gần tọa độ đó nhất."; return; } const r = nearestPlace(+x, +y); n.textContent = r.p.id === S.pos ? "Ngươi đang ở địa điểm gần tọa độ này nhất." : `Gần nhất: ${r.p.name} (${r.p.x}, ${r.p.y}) · cách ${Math.round(r.d)} · đi ${fmtYears(travelYears(here(), r.p))}${tooWeak(r.p) ? ` · cần ${needRealm(r.p)}` : ""}`; };
  const fill = () => {
    const list = coordRows(), box = $("clist");
    box.innerHTML = list.slice(0, CO.n).map(coordRow).join("") + (list.length > CO.n ? `<button class="ghost" id="cmore">Hiện thêm (${list.length - CO.n})</button>` : list.length ? "" : `<div class="mini">Không có địa điểm nào.</div>`);
    box.querySelectorAll("[data-cg]").forEach(b => b.onclick = () => go(+b.dataset.cg));
    if ($("cmore")) $("cmore").onclick = () => { CO.n += 30; fill(); };
  };
  const go = id => { CO.x = CO.y = ""; SUBI.map = 0; travelTo(id); };
  el.querySelectorAll("[data-cf]").forEach(b => b.onclick = () => { CO.f = b.dataset.cf; CO.n = 30; renderCoords(); });
  el.querySelectorAll("#coords > .mrow [data-cg]").forEach(b => b.onclick = () => go(+b.dataset.cg));
  $("cx").oninput = $("cy").oninput = upd; $("cq").oninput = () => { CO.q = $("cq").value; CO.n = 30; fill(); };
  $("cgoBtn").onclick = () => { const x = $("cx").value, y = $("cy").value; if (x === "" || y === "") return; const r = nearestPlace(+x, +y); if (r.p.id === S.pos) return log("Ngươi đang ở đó rồi.", "gold"), render(); if (tooWeak(r.p)) { log(`${r.p.name} quá nguy hiểm, cần đạt ${needRealm(r.p)} trở lên mới dám bước vào.`, "bad"); return render(); } go(r.p.id); };
  upd(); fill();
}

// Lịch luyện → Sự kiện: sự kiện thế cục đang diễn ra (xuất hiện ngẫu nhiên, hết hạn sau vài năm), kèm tọa độ để đi tới
function renderWevents() {
  const el = $("wevents"); if (!el || !S.started) return;
  const all = (S.wev || []).slice().sort((a, b) => a.exp - b.exp), cnt = k => k ? all.filter(e => e.k === k).length : all.length, lock = S.dead || busy();
  const rows = all.filter(e => !EVF || e.k === EVF).map(e => {
    const pl = placeOf(e.place), here0 = e.place === S.pos, y = travelYears(here(), pl), left = e.exp - S.clock, late = y > left;
    return `<div class="mrow${late && !here0 ? " late" : ""}"><div><b>${e.title}</b><small>${pl.name} · ${placeLine(pl)}</small><small>${here0 ? "Ngươi đang ở đây" : `Đi ${fmtYears(y)}`} · còn chừng ${fmtYears(left)}${late && !here0 ? " · khó kịp" : ""}</small></div><div class="mbt">${here0 ? `<button data-ea="${e.id}" ${lock || S.pending ? "disabled" : ""}>Tham gia</button>` : `<button data-eg="${e.place}" ${lock || tooWeak(pl) ? "disabled" : ""}>Đi</button>`}</div></div>`;
  }).join("") || `<div class="mini">Hiện chưa có sự kiện nào.</div>`;
  el.innerHTML = `<div class="fl-tabs">${EVF_TABS.map(([k, n]) => `<button data-f="${k}" class="${EVF === k ? "on" : ""}">${n} <em>· ${cnt(k)}</em></button>`).join("")}</div>${rows}`;
  el.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { EVF = b.dataset.f; renderWevents(); });
  el.querySelectorAll("[data-eg]").forEach(b => b.onclick = () => { SUBI.map = 0; travelTo(+b.dataset.eg); });
  el.querySelectorAll("[data-ea]").forEach(b => b.onclick = () => attendEvent(+b.dataset.ea));
}
