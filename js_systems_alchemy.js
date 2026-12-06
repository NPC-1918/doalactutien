// Luyện đan, học đan phương, nâng cấp lò, mua hỏa chủng
function craft(i) {
  const r = RECIPES[i]; if (S.dead || !S.recipes.includes(r.pill) || !canCraft(r)) return;
  S.herbs[r.main]--; S.herbs[r.aux]--;
  const p = pillOf(r.pill);
  if (Math.random() < craftChance(r)) {
    const q = rollQuality(), k = bagKey(r.pill, q); S.bag[k] = (S.bag[k] || 0) + 1;
    log(`Luyện thành ${p.name} ${QUAL[q].name}!`, q >= 2 ? "gold" : "good"); noteCraft("dan", true);
  } else log(`Luyện ${p.name} thất bại, dược liệu hóa tro.`, "bad");
  save(); render();
}
function learnRecipe(i) {
  const r = RECIPES[i], c = price({ price: r.learn }); if (S.dead || S.recipes.includes(r.pill) || S.stone < c) return;
  if (ngheLv("dan") < recipeLv(r)) return log(`Cần Luyện Đan đạt ${NGHE_LV[recipeLv(r)].name} mới học được đan phương này.`, "bad");
  S.stone -= c; S.recipes.push(r.pill); log(`Học được đan phương ${pillOf(r.pill).name}.`, "gold"); save(); render();
}
function upgradeFurnace() {
  if (S.dead || S.furnace >= MAX_FURNACE || S.stone < furnaceCost()) return;
  S.stone -= furnaceCost(); S.furnace++; log(`Nâng cấp lò luyện đan lên cấp ${S.furnace}.`, "good"); save(); render();
}
function buyFire(i) {
  const c = price(FIRES[i]); if (S.dead || i <= S.fire || S.stone < c) return;
  S.stone -= c; S.fire = i; log(`Thu phục ${FIRES[i].name}!`, "gold"); save(); render();
}
function dropHerb(id) { // rơi thảo dược sau trận (id: chỉ định)
  const pool = HERBS.filter(h => h.realm <= S.realm && h.realm >= Math.max(0, S.realm - 2)), h = id ? herbOf(id) : pool[rnd(0, pool.length - 1)];
  S.herbs[h.id] = (S.herbs[h.id] || 0) + 1; log(`Thu được 1 ${h.name}.`, "gold");
}
