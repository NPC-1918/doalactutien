// Tab con (nút lớn / gạch chân) + tiêu đề thu gọn cho từng bảng, theo giao diện video mẫu
// Gọi từ applyTabs() trong js_views_tabs.js. Muốn thêm tab con: thêm một mục vào SUBS (id tab: nv / dan / nk ...)
const SECTION_TITLE = { recent: "Vừa xảy ra", actions: "Hành động", skills: "Công pháp & thần thông" };
const SUBS = {
  nv:  { style: "big",  items: [{ n: "Căn cơ", ids: ["hdr"] }, { n: "Chỉ số", ids: ["stats"] }] },
  dan: { style: "big",  items: [{ n: "Luyện đan", ids: ["alchemy"] }, { n: "Túi đan", ids: ["bag"] }, { n: "Tiệm", ids: ["shop"] }] },
  nk:  { style: "line", count: true, items: [{ n: "Tất cả", f: "" }, { n: "Đại sự", f: "gold" }, { n: "Thuận lợi", f: "good" }, { n: "Hiểm họa", f: "bad" }] },
};
const SUBI = { nv: 0, dan: 0, nk: 0 };

function applySubs() {
  Object.keys(SECTION_TITLE).forEach(id => { const el = $(id); if (el) el.dataset.title = SECTION_TITLE[id]; });
  const bar = $("subnav"), cfg = SUBS[TAB], i = SUBI[TAB] || 0;
  document.body.classList.toggle("sub-on", !!cfg);
  bar.hidden = !cfg;
  if (!cfg) { $("log").removeAttribute("data-f"); return; }
  cfg.items.forEach((t, j) => (t.ids || []).forEach(id => { const el = $(id); if (el) el.classList.toggle("sub-off", j !== i); }));
  const logs = [...$("log").children], cnt = f => f ? logs.filter(p => p.classList.contains(f)).length : logs.length;
  if (cfg.count) $("log").dataset.f = cfg.items[i].f; else $("log").removeAttribute("data-f");
  bar.className = cfg.style;
  bar.innerHTML = cfg.items.map((t, j) => `<button data-sub="${j}" class="${j === i ? "on" : ""}">${t.n}${cfg.count ? ` <em>· ${cnt(t.f)}</em>` : ""}</button>`).join("");
  bar.querySelectorAll("[data-sub]").forEach(b => b.onclick = () => { SUBI[TAB] = +b.dataset.sub; applySubs(); const m = document.querySelector("main"); if (m) m.scrollTop = 0; });
}

// Bấm vào tiêu đề đỏ của bảng để thu gọn / mở ra (chỉ ở các tab không có tab con)
document.querySelector("main").addEventListener("click", e => {
  const s = e.target;
  if (s.matches && s.matches("section[data-title]") && !document.body.classList.contains("sub-on") && e.offsetY < 38) s.classList.toggle("fold");
});
