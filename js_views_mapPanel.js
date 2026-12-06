// Giao diện tab Lịch luyện (bản đồ): kéo / phóng to, địa điểm, sự kiện thế cục, thẻ vị trí, chú giải. Nền vẽ ở js_views_mapTerrain.js
const MV = { x: 0, y: 0, z: 0.85, sel: null, evf: "", evOpen: true, legend: false, hide: {}, ready: false, lastLog: null, toastT: 0 };
const EVF_TABS = [["", "Tất cả"], ["tongmon", "Tông môn"], ["coduyen", "Cơ duyên"], ["hiemhoa", "Hiểm họa"], ["lehoi", "Lễ hội"]];
const MZ = { min: 0.3, max: 1.8 };
const vw = () => window.innerWidth, vh = () => window.innerHeight;

function renderMap() {
  if (TAB !== "map") { MV.lastLog = $("log").firstElementChild || false; return; } // giữ mốc nhật ký để không hiện lại dòng cũ
  if (!MV.ready) buildMap();
  if (MV.sel === S.pos) MV.sel = null;
  if (MV.at !== S.pos) { MV.at = S.pos; centerOn(here()); } // di chuyển xong thì bản đồ tự về chỗ ta đứng
  renderMarkers(); renderEvPanel(); renderBtns(); renderCard(); renderLegend(); mapToast(); renderExplore();
}

function buildMap() {
  const root = $("worldmap"); MV.ready = true;
  root.innerHTML = `<canvas id="mapcv"></canvas><svg id="mapsvg"></svg><div id="mapmk"></div><div id="mapev" class="mappanel"></div><div id="maplegend" class="mappanel" hidden></div><div id="mapsub"></div><div id="mapexp" class="mappanel" hidden></div><div id="mapdock"><div id="maptoast" hidden></div><div id="mapbtns"></div><div id="mapcard" class="mapcard"></div></div><div id="maploading">Đang vẽ bản đồ…</div>`;
  const p = here(); MV.x = vw() / 2 - p.x * MV.z; MV.y = vh() / 2 - p.y * MV.z;
  bindMap(root); applyView();
  setTimeout(() => { drawTerrain($("mapcv")); $("maploading").remove(); applyView(); }, 40);
}

// ---- khung nhìn: kéo / chụm / lăn chuột ----
function applyView() {
  MV.z = Math.min(MZ.max, Math.max(MZ.min, MV.z));
  const w = world(), m = 120; // luôn chừa lại một mảnh bản đồ trong màn hình
  MV.x = Math.min(m, Math.max(vw() - m - w.W * MV.z, MV.x)); MV.y = Math.min(m + 60, Math.max(vh() - m - w.H * MV.z, MV.y));
  const cv = $("mapcv"); if (cv) cv.style.transform = `translate(${MV.x}px,${MV.y}px) scale(${MV.z})`;
  positionMarkers();
}
function zoomAt(cx, cy, f) {
  const nz = Math.min(MZ.max, Math.max(MZ.min, MV.z * f)); f = nz / MV.z;
  MV.x = cx - (cx - MV.x) * f; MV.y = cy - (cy - MV.y) * f; MV.z = nz; applyView();
}
function centerOn(p, z) { if (z) MV.z = z; MV.x = vw() / 2 - p.x * MV.z; MV.y = vh() * 0.42 - p.y * MV.z; applyView(); }
function bindMap(root) {
  const ptrs = new Map(); let moved = 0, prev = null;
  const info = () => { const a = [...ptrs.values()]; return a.length < 2 ? null : { mx: (a[0].x + a[1].x) / 2, my: (a[0].y + a[1].y) / 2, d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1 }; };
  root.addEventListener("pointerdown", e => {
    if (e.target.closest(".mk,.mapcard,.mappanel,#mapbtns,#maptoast,#mapsub")) return;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (ptrs.size === 1) moved = 0; prev = info();
  });
  window.addEventListener("pointermove", e => {
    const o = ptrs.get(e.pointerId); if (!o) return;
    const dx = e.clientX - o.x, dy = e.clientY - o.y; o.x = e.clientX; o.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    if (ptrs.size === 1) { MV.x += dx; MV.y += dy; applyView(); }
    else { const n = info(); if (prev && n) { MV.x += n.mx - prev.mx; MV.y += n.my - prev.my; zoomAt(n.mx, n.my, n.d / prev.d); } prev = n; }
  });
  const up = e => {
    if (!ptrs.has(e.pointerId)) return;
    const single = ptrs.size === 1; ptrs.delete(e.pointerId); prev = info();
    if (single && moved < 8 && e.type === "pointerup" && MV.sel != null) { MV.sel = null; renderMarkers(); renderCard(); } // chạm chỗ trống: bỏ chọn
  };
  window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
  root.addEventListener("wheel", e => { e.preventDefault(); zoomAt(e.clientX, e.clientY, e.deltaY < 0 ? 1.15 : 1 / 1.15); }, { passive: false });
}

// ---- địa điểm trên bản đồ ----
function renderMarkers() {
  const w = world(), ev = {}; (S.wev || []).forEach(e => ev[e.place] = e);
  $("mapmk").innerHTML = w.places.map(p => { const k = PLACE_KINDS[p.kind];
    return `<button class="mk ${k.shape} k-${p.kind}${MV.sel === p.id ? " sel" : ""}${S.pos === p.id ? " here" : ""}" data-id="${p.id}" style="--c:${k.color}"><b>${p.glyph}</b>${ev[p.id] ? '<i class="eb">!</i>' : ""}${msAt(p.id) ? '<i class="mb">★</i>' : ""}<span class="ml">${p.name}</span></button>`; }).join("") +
    `<div class="me" id="memk"><b>吾</b><span>Ngươi</span></div>`;
  $("mapmk").querySelectorAll(".mk").forEach(b => b.onclick = () => { MV.sel = +b.dataset.id === S.pos ? null : +b.dataset.id; renderMarkers(); renderCard(); });
  positionMarkers();
}
function positionMarkers() {
  const box = $("mapmk"); if (!box) return;
  const w = world(), W = vw(), H = vh(), s = MV.z < 0.55 ? 0.72 : 1, show = MV.z >= 0.7;
  box.querySelectorAll(".mk").forEach(el => {
    const p = w.places[+el.dataset.id], sx = p.x * MV.z + MV.x, sy = p.y * MV.z + MV.y, keep = p.id === S.pos || p.id === MV.sel;
    const off = sx < -60 || sx > W + 60 || sy < -40 || sy > H + 40 || (MV.hide[p.kind] && !keep);
    el.style.display = off ? "none" : ""; el.style.transform = `translate(${sx}px,${sy}px) scale(${s})`;
    el.classList.toggle("lbl", show || keep || SECT_KINDS.includes(p.kind) && MV.z >= 0.5 || !!el.querySelector(".eb") && MV.z >= 0.5);
  });
  const me = $("memk"), hp = here();
  if (me) me.style.transform = `translate(${hp.x * MV.z + MV.x}px,${hp.y * MV.z + MV.y - 30}px)`;
  const svg = $("mapsvg"), sel = MV.sel != null ? placeOf(MV.sel) : null;
  svg.innerHTML = sel ? `<line x1="${hp.x * MV.z + MV.x}" y1="${hp.y * MV.z + MV.y}" x2="${sel.x * MV.z + MV.x}" y2="${sel.y * MV.z + MV.y}" stroke="#a32d27" stroke-width="2.5" stroke-dasharray="7 6" stroke-linecap="round"/>` : "";
}

// ---- bảng sự kiện thế cục (góc trên) ----
function renderEvPanel() {
  const el = $("mapev"), all = (S.wev || []).slice().sort((a, b) => a.exp - b.exp), cnt = k => k ? all.filter(e => e.k === k).length : all.length;
  el.hidden = !MV.evOpen;
  const rows = all.filter(e => !MV.evf || e.k === MV.evf).map(e => {
    const pl = placeOf(e.place), y = travelYears(here(), pl), left = e.exp - S.clock, late = y > left;
    return `<button class="evrow${late ? " late" : ""}" data-p="${e.place}"><b>${e.title}</b> · ${pl.name}<small>Đi ${fmtYears(y)} · còn chừng ${fmtYears(left)}${late ? " · khó kịp" : ""}</small></button>`;
  }).join("") || `<div class="mini">Hiện chưa có sự kiện nào.</div>`;
  el.innerHTML = `<div class="evtabs">${EVF_TABS.map(([k, n]) => `<button data-f="${k}" class="${MV.evf === k ? "on" : ""}">${n} <em>· ${cnt(k)}</em></button>`).join("")}</div><div class="evlist">${rows}</div>`;
  el.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { MV.evf = b.dataset.f; renderEvPanel(); });
  el.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { const id = +b.dataset.p; MV.sel = id === S.pos ? null : id; MV.evOpen = false; centerOn(placeOf(id)); renderMarkers(); renderEvPanel(); renderCard(); });
}

// ---- nút bên phải: sự kiện, về chỗ mình, chú giải, phóng to/thu nhỏ ----
function renderBtns() {
  const n = (S.wev || []).length;
  $("mapbtns").innerHTML = `<button data-b="ev" title="Sự kiện">ⓘ${n ? `<i>${n}</i>` : ""}</button><button data-b="me" title="Về chỗ ta">吾</button><button data-b="lg" title="Chú giải">例</button><button data-b="in">＋</button><button data-b="out">－</button>`;
  $("mapbtns").querySelectorAll("[data-b]").forEach(b => b.onclick = () => {
    const k = b.dataset.b;
    if (k === "ev") { MV.evOpen = !MV.evOpen; renderEvPanel(); } else if (k === "me") { MV.sel = null; centerOn(here()); renderMarkers(); renderCard(); }
    else if (k === "lg") { MV.legend = !MV.legend; renderLegend(); } else zoomAt(vw() / 2, vh() / 2, k === "in" ? 1.3 : 1 / 1.3);
  });
}
function renderLegend() {
  const el = $("maplegend"); el.hidden = !MV.legend; if (!MV.legend) return;
  el.innerHTML = `<h3>Chú giải <small>(chạm để ẩn / hiện)</small></h3><div class="lgrid">` + Object.entries(PLACE_KINDS).map(([k, v]) =>
    `<button data-k="${k}" class="${MV.hide[k] ? "off" : ""}"><span class="lg ${v.shape}" style="--c:${v.color}">${v.glyph}</span>${v.name}</button>`).join("") + `<button disabled><span class="lg ci" style="--c:#c0392b">!</span>Sự kiện</button></div>`;
  el.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { MV.hide[b.dataset.k] = !MV.hide[b.dataset.k]; renderLegend(); positionMarkers(); });
}

// ---- thẻ vị trí phía dưới ----
function renderCard() {
  const id = MV.sel != null ? MV.sel : S.pos, p = placeOf(id), k = PLACE_KINDS[p.kind], e = (S.wev || []).find(v => v.place === id), dead = S.dead || busy(), m = msAt(id);
  let html;
  const mtxt = m ? ` · ★ ${m.title}` : "";
  if (id === S.pos) {
    const member = inSect() && S.sectId === p.id, jr = SECT_KINDS.includes(p.kind) && !member ? joinReq(p) : null;
    const act = MARKET_KINDS.includes(p.kind) ? ["enter", "Vào phố"] : member ? ["sect", "Vào sơn môn"] : SECT_KINDS.includes(p.kind) ? ["join", "Xin nhập môn"] : p.kind === "biCanh" ? ["wild", "Vào bí cảnh"] : ["wild", "Vào hoang dã"];
    html = `<div class="cd-t"><b>${p.name}</b><small>${k.name} · (${p.x}, ${p.y}) · ${S.battle ? "đang giao chiến" : S.pending ? "đang chờ lựa chọn (tab Tu hành)" : S.dead ? "đã tọa hóa" : "ta đang ở đây"}${mtxt}${jr && !jr.ok ? " · " + jr.text : ""}</small></div><button class="go" data-do="${act[0]}" ${dead || (jr && !jr.ok) ? "disabled" : ""}>${act[1]}</button>` +
      (m ? `<div class="cd-ev"><span><b>Nhiệm vụ:</b> ${m.title}</span><button class="go2" data-do="ms" ${dead ? "disabled" : ""}>Làm nhiệm vụ</button></div>` : "") +
      (e ? `<div class="cd-ev"><span><b>${e.title}</b> · còn chừng ${fmtYears(e.exp - S.clock)}</span><button class="go2" data-do="ev" ${dead ? "disabled" : ""}>Tham gia</button></div>` : "");
  } else {
    const y = travelYears(here(), p), late = e && y > e.exp - S.clock;
    html = `<div class="cd-t"><b>${p.name}</b><small>${k.name} · (${p.x}, ${p.y}) · Đi ${fmtYears(y)}${p.kind === "biCanh" && S.realm < 1 ? " · cần Trúc Cơ" : ""}${world().dist(here(), p) / Math.hypot(p.x - here().x, p.y - here().y) > 1.05 ? " (vượt biển)" : ""}${mtxt}</small></div><button class="go" data-do="go" ${dead ? "disabled" : ""}>Lên đường</button>` +
      (e ? `<div class="cd-ev${late ? " late" : ""}"><span><b>${e.title}</b> · còn chừng ${fmtYears(e.exp - S.clock)}${late ? " — đến sẽ muộn!" : ""}</span></div>` : "");
  }
  const c = $("mapcard"); c.innerHTML = html;
  c.querySelectorAll("[data-do]").forEach(b => b.onclick = () => {
    const d = b.dataset.do;
    if (d === "go") { const t = MV.sel; MV.sel = null; travelTo(t); }
    else if (d === "wild") { if (p.kind === "biCanh" && S.realm < 1) log(`${p.name} quá nguy hiểm, cần đạt Trúc Cơ trở lên mới dám bước vào.`, "bad"), render(); else act("explore"); }
    else if (d === "enter") openFloat("shop");
    else if (d === "sect") { SECT_OPEN = null; setTab("tong"); }
    else if (d === "join") joinSect(p.id)
    else if (d === "ms") doMission(m.id);
    else if (d === "ev") attendEvent(e.id);
  });
}

// ---- hiện các dòng nhật ký mới ngay trên bản đồ (vì bản đồ che mất tab Nhật ký) ----
function mapToast() {
  const log = $("log"), first = log.firstElementChild;
  if (MV.lastLog === undefined || MV.lastLog === null) { MV.lastLog = first || false; return; }
  if (first === MV.lastLog || !first) return;
  const fresh = []; for (const p of log.children) { if (p === MV.lastLog) break; fresh.push(p); if (fresh.length >= 3) break; }
  MV.lastLog = first;
  const t = $("maptoast"); t.hidden = false; t.innerHTML = fresh.reverse().map(p => `<p class="${p.className}">${p.innerHTML}</p>`).join("");
  clearTimeout(MV.toastT); MV.toastT = setTimeout(() => { t.hidden = true; }, 6000); t.onclick = () => { t.hidden = true; };
}
