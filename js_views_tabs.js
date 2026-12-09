// Thanh tab dưới cùng + thanh trạng thái trên cùng: mỗi tab chỉ hiện một nhóm bảng, không phải kéo dài
// Nhóm bảng của từng tab đặt bằng thuộc tính data-t trong index.html; ẩn/hiện do css_tabs.css
const TABS = [
  { id: "tu", ico: "修", name: "Tu hành" },
  { id: "nv", ico: "人", name: "Nhân vật" },
  { id: "map", ico: "勢", name: "Lịch luyện" },
  { id: "dan", ico: "藝", name: "Bách nghệ" },
  { id: "tong", ico: "宗", name: "Tông môn" },
  { id: "tk", ico: "經", name: "Tàng Kinh" },
  { id: "cd", ico: "設", name: "Cài đặt" },
];
let TAB = "tu";

function setTab(id) {
  TAB = id; applyTabs(); updateBg();
  const m = document.querySelector("main"); if (m) m.scrollTop = 0;
}

function renderTopbar() {
  const mx = maxHp(), nd = need(), pct = (a, b) => (b > 0 && isFinite(b) ? Math.max(0, Math.min(100, a / b * 100)) : 0);
  $("topbar").innerHTML = `<div class="tb-row"><div class="tb-age"><small>Tuổi</small><b>${S.age}</b></div><div class="tb-who"><b>${R().name} ${layerTxt()}${S.dead ? " · Đã tọa hóa" : ""}</b><span class="tb-date">${dateStr()}${S.lh ? ` · Kiếp ${S.kiep}` : ""}</span><span>${O().name} · ${S.stone} linh thạch</span></div>
    <div class="tb-btns"><button data-fl="retreat" title="Bế quan" ${S.battle ? "disabled" : ""}><i>閉</i>Bế quan</button><button data-fl="pet" title="Ngự linh"><i>靈</i>Ngự linh</button><button data-fl="bag" title="Túi đồ"><i>囊</i>Túi đồ</button></div></div>
    <div class="tb-bars"><div class="tbar hp"><i style="width:${pct(S.hp, mx)}%"></i><em>Khí huyết ${S.hp}/${mx}</em></div><div class="tbar qi"><i style="width:${pct(S.qi, nd)}%"></i><em>Linh khí ${S.qi}/${nd}</em></div></div>`;
  $("topbar").querySelectorAll("[data-fl]").forEach(b => b.onclick = () => openFloat(b.dataset.fl));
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
    const t = b.dataset.tab;
    b.classList.toggle("on", t === TAB);
    b.classList.toggle("dot", (t === "tu" && TAB !== "tu" && !!(S.pending || S.dead)) || (t === "map" && TAB !== "map" && (!!S.battle || hasEvHere())) || (t === "tong" && TAB !== "tong" && inSect() && (stipendReady() || canPromote())));
  });
}

// Gọi cuối render()
function applyTabs() {
  const on = !!S.started;
  document.body.classList.toggle("playing", on);
  if (!on) { TAB = "tu"; delete document.body.dataset.tab; return; }
  document.body.dataset.tab = TAB;
  ["alchemy", "skills", "equip", "talisman", "array", "mastery", "sect", "library", "explore", "coords", "wevents", "relations", "settings", "updates", "logbar"].forEach(i => $(i).hidden = false); // hiện/ẩn do tab quyết định (css_tabs.css)
  renderTopbar(); renderRecent(); renderNav(); applySubs();
}
