// Tab TÔNG MÔN: chưa gia nhập → thông báo; đã gia nhập → danh sách ô chức năng (ô dài theo chiều ngang, ngắn theo chiều dọc)
let SECT_OPEN = null;
function renderSect() {
  const el = $("sect"); if (!el) return;
  if (!inSect()) {
    el.innerHTML = `<div class="empty-box"><b>Chưa gia nhập tông môn</b><p>Hãy đến một tông môn trên bản đồ (tab Lịch luyện → chọn tông môn → Vào sơn môn) để xin nhập môn. Chính đạo không nhận kẻ nhiễm Ma Khí nặng, Ma đạo chỉ nhận người mang Ma Khí.</p></div>`; return;
  }
  const p = sectPlace(), r = sectRank();
  const head = `<div class="sect-head sect-hd">${sectAvatar(p, "sect-av lg")}<div><b>${S.sectName}</b><small>${PLACE_KINDS[p.kind].name} · ${r.name} · Cống hiến ${S.gong} · tọa độ (${p.x}, ${p.y})</small></div></div>`;
  if (!SECT_OPEN) {
    el.innerHTML = head + `<div class="tiles">${SECT_TILES.map(t => `<button data-sx="${t.id}"><i>${t.ico}</i><span>${t.name}<small>${t.desc}</small></span>${t.id === "mission" && S.ms.length ? `<em>${S.ms.length}</em>` : t.id === "stipend" && stipendReady() ? "<em>!</em>" : t.id === "rank" && canPromote() ? "<em>!</em>" : ""}</button>`).join("")}</div>`;
    el.querySelectorAll("[data-sx]").forEach(b => b.onclick = () => { SECT_OPEN = b.dataset.sx; if (SECT_OPEN === "mission") refreshBoard(); renderSect(); });
    return;
  }
  const T = SECT_TILES.find(t => t.id === SECT_OPEN), lock = S.dead || busy();
  let body = "";
  if (SECT_OPEN === "mission") {
    const row = (m, act) => `<div class="mrow"><div><b>${m.title}</b><small>${m.desc}<br>Tọa độ (${placeOf(m.place).x}, ${placeOf(m.place).y}) · +${m.gong} cống hiến, +${m.stone} linh thạch${m.exp ? ` · còn ${fmtYears(m.exp - S.clock)}` : ""}</small></div>${act}</div>`;
    body = `<h4>Đang làm (${S.ms.length}/${MS_MAX})</h4>` + (S.ms.length ? S.ms.map(m => row(m, `<div class="mbt"><button data-go="${m.place}" ${lock || m.place === S.pos ? "disabled" : ""}>${m.place === S.pos ? "Đã tới" : "Đi tới"}</button><button class="ghost" data-md="${m.id}">Bỏ</button></div>`)).join("") : `<div class="mini">Chưa nhận nhiệm vụ nào.</div>`) +
      `<h4>Bảng nhiệm vụ</h4>` + (S.msBoard.length ? S.msBoard.map(m => row(m, `<div class="mbt"><button data-ma="${m.id}" ${lock || S.ms.length >= MS_MAX ? "disabled" : ""}>Nhận</button></div>`)).join("") : `<div class="mini">Hiện không còn nhiệm vụ mới (mỗi nhiệm vụ chỉ xuất hiện một lần).</div>`) +
      `<div class="mini">Đến đúng địa điểm rồi vào Lịch luyện → Khám phá (hoặc thẻ vị trí trên bản đồ) để làm nhiệm vụ. Quá hạn bị trừ cống hiến.</div>`;
  } else if (SECT_OPEN === "rank") {
    const n = nextRank();
    body = `<table class="sheet"><tr><th>Chức vụ</th><td>${r.name}</td></tr><tr><th>Cống hiến hiện có</th><td>${S.gong}</td></tr><tr><th>Tổng đã kiếm</th><td>${S.gongEarned || 0}</td></tr><tr><th>Bổng lộc / năm</th><td>${r.stipend * (S.realm + 1) ** 2} linh thạch</td></tr></table>` +
      (n ? `<div class="mini">Lên ${n.name}: tổng cống hiến ≥ ${n.need}, cảnh giới ≥ ${REALMS[n.realm].name}.</div><button data-sp="1" ${lock || !canPromote() ? "disabled" : ""}>Thăng chức: ${n.name}</button>` : `<div class="mini">Đã đạt chức vụ cao nhất.</div>`);
  } else if (SECT_OPEN === "stipend") {
    const y = Math.min(5, Math.floor(S.clock - (S.stipendAt || 0)));
    body = `<div class="mini">Chức vụ ${r.name}. Bổng lộc tích lũy tối đa 5 năm.</div><button data-sb="1" ${lock || !stipendReady() ? "disabled" : ""}>Lĩnh bổng lộc${stipendReady() ? ` (${y} năm)` : ""}<small>${stipendReady() ? `+${r.stipend * (S.realm + 1) ** 2 * y} linh thạch` : "Chưa đủ một năm"}</small></button>`;
  } else if (SECT_OPEN === "store") {
    body = `<div class="mini">Cống hiến hiện có: ${S.gong}</div><div class="grid2">` + SECT_STORE.map(o => `<button data-ss="${o.id}" ${lock || S.gong < storeCost(o) || (o.ok && !o.ok()) ? "disabled" : ""}>${o.name}<small>${o.desc()} · ${storeCost(o)} cống hiến</small></button>`).join("") + `</div>`;
  } else if (SECT_OPEN === "mates") {
    const list = npcsAt(S.sectId);
    body = list.length ? list.map(n => { const r2 = relGet(n.id); return `<div class="mrow"><div><b>${n.name}</b><small>${n.role}${r2 ? ` · ${relTier(r2.fav)} (${r2.fav})` : " · chưa quen biết"}</small></div>${S.pos === S.sectId ? `<div class="mbt">${r2 ? `<button data-nt="${n.id}" ${lock ? "disabled" : ""}>Thỉnh giáo</button>` : `<button data-nm="${n.id}" ${lock ? "disabled" : ""}>Làm quen</button>`}</div>` : ""}</div>`; }).join("") : `<div class="mini">Chưa có ai.</div>`;
    body += S.pos === S.sectId ? "" : `<div class="mini">Hãy về ${S.sectName} để gặp đồng môn.</div>`;
  } else if (SECT_OPEN === "train") {
    body = `<div class="mini">Linh mạch tông môn giúp tu luyện gấp ba. Tốn ${trainCost()} cống hiến, 1 năm.${S.pos !== S.sectId ? "<br>Cần ở tại tông môn." : ""}</div><button data-st2="1" ${lock || S.gong < trainCost() || S.pos !== S.sectId ? "disabled" : ""}>Tu luyện tại linh mạch</button>`;
  } else if (SECT_OPEN === "leave") {
    body = `<div class="mini">Rời ${S.sectName} sẽ mất toàn bộ cống hiến, chức vụ và nhiệm vụ đang làm.</div><button data-sl2="1" ${lock ? "disabled" : ""}>Rời tông môn</button>`;
  }
  el.innerHTML = head + `<button class="ghost back" data-back="1">← ${T.name}</button>` + body;
  const on = (sel, f) => el.querySelectorAll(sel).forEach(b => b.onclick = () => f(b));
  on("[data-back]", () => { SECT_OPEN = null; renderSect(); });
  on("[data-go]", b => travelTo(+b.dataset.go)); on("[data-md]", b => dropMission(+b.dataset.md)); on("[data-ma]", b => acceptMission(+b.dataset.ma));
  on("[data-sp]", promote); on("[data-sb]", claimStipend); on("[data-ss]", b => buyStore(b.dataset.ss)); on("[data-st2]", sectTrain);
  on("[data-nt]", b => talkNpc(+b.dataset.nt)); on("[data-nm]", b => { S.rel[+b.dataset.nm] = { fav: 2, met: S.clock }; save(); render(); });
  on("[data-sl2]", () => { if (confirm(`Rời ${S.sectName}? Mất toàn bộ cống hiến.`)) { SECT_OPEN = null; leaveSect(); } });
}
