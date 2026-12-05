// Tiện ích chung
const $ = id => document.getElementById(id);
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)); // số nguyên ngẫu nhiên trong [a, b]
const wpick = arr => { let x = Math.random() * arr.reduce((s, o) => s + o.w, 0); return arr.find(o => (x -= o.w) < 0) || arr[0]; }; // chọn theo trọng số w
function log(text, cls = "") {
  if (!text) return;
  const p = document.createElement("p"); p.textContent = text; if (cls) p.className = cls;
  const el = $("log"); el.prepend(p); while (el.children.length > 80) el.lastChild.remove();
}
