// Thanh tab dưới cùng + thanh trạng thái trên cùng: mỗi tab chỉ hiện một nhóm bảng, không phải kéo dài
// Nhóm bảng của từng tab đặt bằng thuộc tính data-t trong index.html; ẩn/hiện do css_tabs.css
const TABS = [
  { id: "tu", ico: "修", name: "Tu hành" },
  { id: "nv", ico: "人", name: "Nhân vật" },
  { id: "map", ico: "勢", name: "Lịch luyện" },
  { id: "dan", ico: "藝", name: "Bách nghệ" },
  { id: "nk", ico: "記", name: "Nhật ký" },
];
let TAB = "tu";

function setTab(id) {
  TAB = id; applyTabs(); updateBg();
  const m = document.querySelector("main"); if (m) m.scrollTop = 0;
}

function renderTopbar() {
  const mx = maxHp(), nd = need(), pct = (a, b) => (b > 0 && isFinite(b) ? Math.max(0, Math.min(100, a / b * 100)) : 0);
  $("topbar").innerHTML = `<div class="tb-row"><div class="tb-age"><small>Tuổi</small><b>${S.age}</b></div><div class="tb-who"><b>${R().name} tầng ${S.layer}${S.dead ? " · Đã tọa hóa" : ""}</b><span>${O().name} · ${S.stone} linh thạch</span></div></div>
    <div class="tb-bars"><div class="tbar hp"><i style="width:${pct(S.hp, mx)}%"></i><em>Khí huyết ${S.hp}/${mx}</em></div><div class="tbar qi"><i style="width:${pct(S.qi, nd)}%"></i><em>Linh khí ${S.qi}/${nd}</em></div></div>`;
}

// Vài dòng nhật ký mới nhất hiện ngay ở tab Tu luyện để thấy kết quả hành động
function renderRecent() {
  $("recent").innerHTML = [...$("log").children].slice(0, 3).map(p => `<p class="${p.className}">${p.innerHTML}</p>`).join("");
}

function renderNav() {
  const nav = $("nav");
  if (!nav.children.length) {
    nav.innerHTML = TABS.map(t => `<button data-tab="${t.id}"><i>${t.ico}</i>${t.name}</button>`).join("");
    nav.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => setTab(b.dataset.tab));
  }
  nav.querySelectorAll("[data-tab]").forEach(b => {
    b.classList.toggle("on", b.dataset.tab === TAB);
    b.classList.toggle("dot", (b.dataset.tab === "tu" && TAB !== "tu" && !!(S.pending || S.dead)) || (b.dataset.tab === "map" && TAB !== "map" && hasEvHere())); // có lựa chọn chờ trả lời hoặc đã tọa hóa (cần Luân hồi)
  });
}

// Gọi cuối render()
function applyTabs() {
  const on = !!S.started;
  document.body.classList.toggle("playing", on);
  if (!on) { TAB = "tu"; delete document.body.dataset.tab; return; }
  document.body.dataset.tab = TAB;
  ["shop", "alchemy", "bag", "skills", "equip", "talisman", "array", "mastery"].forEach(i => $(i).hidden = false); // hiện/ẩn do tab quyết định (css_tabs.css)
  renderTopbar(); renderRecent(); renderNav(); applySubs(); renderMap(); renderExplore();
}
