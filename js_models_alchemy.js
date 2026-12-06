// Model đan dược & luyện đan (chỉ tra cứu/tính toán)
const QUAL = [
  { name: "Hạ Phẩm", eff: 0.8, tox: 15 }, { name: "Trung Phẩm", eff: 1, tox: 10 },
  { name: "Thượng Phẩm", eff: 1.2, tox: 5 }, { name: "Cực Phẩm", eff: 1.5, tox: 0 },
];
const pillOf = id => PILLS.find(p => p.id === id), herbOf = id => HERBS.find(h => h.id === id);
const bagKey = (id, q) => `${id}:${q}`;
const toxinEff = () => (S.toxin > 50 ? 0.5 : 1); // Đan Độc > 50%: đan dược yếu một nửa
const craftChance = r => Math.min(0.95, Math.max(0.05, (r.base + NGHE_LV[ngheLv("dan")].ok + S.furnace * 0.05 + px("alch", 0)) * lhMul()));
const canCraft = r => (S.herbs[r.main] || 0) > 0 && (S.herbs[r.aux] || 0) > 0;
const rollQuality = () => { let x = Math.min(99.9, Math.random() * 100 + NGHE_LV[ngheLv("dan")].q); return Math.max(0, FIRES[S.fire].q.findIndex(v => (x -= v) < 0)); };
const furnaceCost = () => 100 * S.furnace ** 2 * (S.realm + 1) ** 2, MAX_FURNACE = 5;
const springCost = () => Math.floor(50 * (S.realm + 1) ** 1.5 * (1 + S.can / 25)); // tăng theo Căn Cốt
const springChance = () => Math.max(0.1, Math.min(0.7, 0.6 - S.can * 0.008 + S.van * 0.001)); // xác suất +1 Căn Cốt
const SPRING_CD = 3; // năm nghỉ giữa 2 lần ngâm
const springWait = () => Math.max(0, SPRING_CD - (S.clock - (S.springAt == null ? -99 : S.springAt)));
