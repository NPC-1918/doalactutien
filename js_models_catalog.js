// Tra cứu dữ liệu theo trạng thái hiện tại
const R = () => REALMS[S.realm], O = () => ORIGINS[S.origin], RT = () => ROOTS[S.root], PH = () => (S.phys2 != null && PHYSIQUES[S.phys2] ? mergedPh() : PHYSIQUES[S.phys]);
// Khi mở khóa thể chất thứ hai (S.phys2) thì cộng dồn: hệ số nhân với nhau, cờ gộp lại
let _PHM = null;
function mergedPh() {
  const key = S.phys + ":" + S.phys2; if (_PHM && _PHM.key === key) return _PHM.v;
  const a = PHYSIQUES[S.phys], b = PHYSIQUES[S.phys2], v = { ...a };
  Object.keys(b).forEach(k => { if (k === "name" || k === "desc" || k === "w" || k === "dual") return; const x = b[k];
    if (typeof x === "number") v[k] = k === "vanCap" || k === "lifeCap" ? Math.min(v[k] ?? x, x) : (v[k] ?? 1) * x; else if (x === true) v[k] = true; else if (v[k] === undefined) v[k] = x; });
  v.name = `${a.name} + ${b.name}`; v.desc = `${a.desc} | ${b.desc}`; _PHM = { key, v }; return v;
}
const px = (k, d = 1) => PH()[k] ?? d; // hệ số mở rộng của thể chất
const hasFlag = f => !f || !!PH()[f] || !!O()[f];
function pick() { // chọn yêu thú: 60% loại mạnh nhất hiện có, còn lại ngẫu nhiên
  const pool = MONSTERS.filter(m => m.minRealm <= S.realm);
  return { ...(Math.random() < 0.6 ? pool[pool.length - 1] : pool[rnd(0, pool.length - 1)]) };
}
