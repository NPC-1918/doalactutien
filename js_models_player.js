// Model nhân vật: dựng trạng thái người chơi từ lựa chọn tạo nhân vật (xem docs/MODELS.md)
function createPlayer(origin, root, phys) {
  const o = ORIGINS[origin], x = (k, d = 1) => phys[k] ?? d, lh = 1 + 0.01 * ((typeof S === "object" && S && S.lh) || 0); // lh: bonus Luân hồi vĩnh viễn
  return { started: true, origin, root: ROOTS.indexOf(root), phys: PHYSIQUES.indexOf(phys), realm: 0, layer: 1, qi: 0, age: 16, hp: 1,
    stone: phys.doom ? 0 : o.stone, gong: phys.doom ? 0 : o.gong, life: o.life || 0, bonus: 0, pass: 0, dead: false, awake: false,
    hpBonus: 0, bag: {}, herbs: {}, recipes: ["hoiXuan", "tuKhi"], furnace: 1, fire: 0, toxin: 0, buff: {}, tuyUsed: 0, lifeUsed: [], nhan: false, ma: 0, suppress: 0, corpse: null, ...skillInit(ROOTS.indexOf(root), origin),
    can: Math.floor((rnd(12, 22) + (o.tuy ? 8 : 0)) * x("can") * lh),
    than: Math.floor((rnd(8, 14) + (o.than || 0)) * x("thanMul") * lh),
    thuc: Math.floor(rnd(8, 14) * x("thucMul") * lh),
    van: Math.min(x("vanCap", 100), Math.floor((rnd(20, 40) + (o.van || 0)) * x("vanMul") * lh)) };
}
