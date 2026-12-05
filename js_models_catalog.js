// Tra cứu dữ liệu theo trạng thái hiện tại
const R = () => REALMS[S.realm], O = () => ORIGINS[S.origin], RT = () => ROOTS[S.root], PH = () => PHYSIQUES[S.phys];
const px = (k, d = 1) => PH()[k] ?? d; // hệ số mở rộng của thể chất
const hasFlag = f => !f || !!PH()[f] || !!O()[f];
function pick() { // chọn yêu thú: 60% loại mạnh nhất hiện có, còn lại ngẫu nhiên
  const pool = MONSTERS.filter(m => m.minRealm <= S.realm);
  return { ...(Math.random() < 0.6 ? pool[pool.length - 1] : pool[rnd(0, pool.length - 1)]) };
}
const shopItems = () => ITEMS.filter(i => hasFlag(i.only));
const shopPills = () => PILLS.filter(p => p.realm <= S.realm && hasFlag(p.only));
const shopGear = () => EQUIPS.filter(g => g.realm <= S.realm && (!g.only || maDao()) && !S.gear.includes(g.id) && !Object.values(S.equip || {}).includes(g.id));
const shopHerbs = () => HERBS.filter(h => h.realm <= S.realm);
