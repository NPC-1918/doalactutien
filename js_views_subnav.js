// Tab con (nút lớn / gạch chân) + tiêu đề thu gọn cho từng bảng, theo giao diện video mẫu
// Gọi từ applyTabs() trong js_views_tabs.js. Muốn thêm tab con: thêm một mục vào SUBS (id tab: nv / dan / nk ...)
const SECTION_TITLE = { recent: "Vừa xảy ra", actions: "Hành động", skills: "Công pháp & thần thông" };
const SUBS = {
  nv:  { style: "big",  items: [{ n: "Căn cơ", ids: ["hdr"] }, { n: "Chỉ số", ids: ["stats"] }] },
  tu:  { style: "line", mark: true, items: [{ n: "Tu hành", ids: ["recent", "scene", "choice", "actions"] }, { n: "Công pháp", ids: ["skills"] }, { n: "Trang bị", ids: ["equip"] }] },
  dan: { style: "line", items: [{ n: "Luyện đan", ids: ["alchemy"] }, { n: "Luyện phù", ids: ["talisman"] }, { n: "Trận pháp", ids: ["array"] }, { n: "Mastery", ids: ["mastery"] }] },
  map: { style: "line", mark: true, items: [{ n: "Khám phá", ids: ["explore"] }, { n: "Tọa độ", ids: ["coords"] }, { n: "Sự kiện", ids: ["wevents"] }] },
  cd:  { style: "line", items: [{ n: "Nhật kí", ids: ["logbar", "log"] }, { n: "Nhân mạch", ids: ["relations"] }, { n: "Cài đặt", ids: ["settings"] }, { n: "Cập nhật", ids: ["updates"] }] },
};
const SUBI = { tu: 0, nv: 0, dan: 0, map: 0, cd: 0 };
let LOGF = "";
const LOG_FILTERS = [["", "Tất cả"], ["gold", "Đại sự"], ["good", "Thuận lợi"], ["bad", "Hiểm họa"]];
function renderLogBar() {
  const logs = [...$("log").children], cnt = f => f ? logs.filter(p => p.classList.contains(f)).length : logs.length;
  $("logbar").innerHTML = LOG_FILTERS.map(([f, n]) => `<button data-lf="${f}" class="${LOGF === f ? "on" : ""}">${n} <em>· ${cnt(f)}</em></button>`).join("");
  $("logbar").querySelectorAll("[data-lf]").forEach(b => b.onclick = () => { LOGF = b.dataset.lf; renderLogBar(); });
  if (LOGF) $("log").dataset.f = LOGF; else $("log").removeAttribute("data-f");
}

function applySubs() {
  Object.keys(SECTION_TITLE).forEach(id => { const el = $(id); if (el) el.dataset.title = SECTION_TITLE[id]; });
  const bar = $("subnav"), cfg = SUBS[TAB], i = SUBI[TAB] || 0;
  document.body.classList.toggle("sub-on", !!cfg);
  bar.hidden = !cfg;
  if (!cfg) { $("log").removeAttribute("data-f"); return; }
  if (TAB === "cd") renderLogBar(); else $("log").removeAttribute("data-f");
  cfg.items.forEach((t, j) => (t.ids || []).forEach(id => { const el = $(id); if (el) el.classList.toggle("sub-off", j !== i); }));
  bar.className = cfg.style;
  bar.innerHTML = cfg.items.map((t, j) => `<button data-sub="${j}" class="${j === i ? "on" : ""}">${t.n}${cfg.mark && j === 0 && (S.pending || (TAB === "map" && S.battle)) ? " ❗" : ""}</button>`).join("");
  bar.querySelectorAll("[data-sub]").forEach(b => b.onclick = () => { SUBI[TAB] = +b.dataset.sub; applySubs(); const m = document.querySelector("main"); if (m) m.scrollTop = 0; });
}

// Bấm vào tiêu đề đỏ của bảng để thu gọn / mở ra (chỉ ở các tab không có tab con)
document.querySelector("main").addEventListener("click", e => {
  const s = e.target;
  if (s.matches && s.matches("section[data-title]") && !document.body.classList.contains("sub-on") && e.offsetY < 38) s.classList.toggle("fold");
});
