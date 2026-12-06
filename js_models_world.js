// Mô hình thế giới: sinh tất định từ seed S.seed (lục địa, địa điểm + tọa độ, tên, NPC, tiệm, khoảng cách). Chỉ tính toán, không ghi save. Không còn vẽ bản đồ: người chơi đi lại bằng TỌA ĐỘ (x, y).
// Luân hồi / tạo nhân vật mới đổi S.seed => toàn bộ bản đồ, địa danh, tên NPC đổi theo.
let _WORLD = null, _WSEED = null;
const curSeed = () => (typeof S === "object" && S && S.seed != null ? S.seed : WORLD_SEED);
const world = () => { const key = curSeed() + ":" + worldVer(); return _WORLD && _WSEED === key ? _WORLD : (_WSEED = key, _WORLD = buildWorld(curSeed(), worldVer())); };
const placeOf = id => world().places[id];

function seededRng(seed) { // mulberry32
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function hash2(x, y, s) { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1442695041)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
function vnoise(x, y, s) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, s), b = hash2(xi + 1, yi, s), c = hash2(xi, yi + 1, s), d = hash2(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, y, s, o = 4) { let t = 0, a = 0.5, f = 1, n = 0; for (let i = 0; i < o; i++) { t += a * vnoise(x * f, y * f, s + i * 17); n += a; a *= 0.5; f *= 2.03; } return t / n; }
const smoothstep = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };

function buildWorld(seed, ver) {
  const cfg = WORLD_CFG[ver] || WORLD_CFG[WORLD_VER], W = cfg.W, H = cfg.H, T = 0.5, v3 = ver >= 3;
  const RB = seededRng(seed + 7), Z = n => (Math.imul(seed ^ 0x5bd1e995, 2654435761) + n * 40503) | 0; // Z: seed nhiễu riêng cho từng lớp địa hình
  const flipX = RB() < 0.5, flipY = RB() < 0.5; // lật bố cục lục địa ngẫu nhiên
  const BLOBS = [[.40, .22, .37, .16], [.17, .72, .19, .18], [.80, .66, .23, .20], [.52, .91, .11, .07]].map(([cx, cy, rx, ry]) => { // cx, cy, rx, ry (tỉ lệ)
    cx = Math.min(.9, Math.max(.1, cx + (RB() - .5) * .12)); cy = Math.min(.9, Math.max(.1, cy + (RB() - .5) * .1));
    return [flipX ? 1 - cx : cx, flipY ? 1 - cy : cy, rx * (.88 + RB() * .26), ry * (.88 + RB() * .26)];
  });
  const fieldAt = (x, y) => { // >T là đất liền
    const wx = x + (fbm(x / 260, y / 260, Z(3), 3) - 0.5) * 170, wy = y + (fbm(x / 260, y / 260, Z(9), 3) - 0.5) * 170; // uốn cong biên
    const u = wx / W, v = wy / H; let s = 0;
    for (const [cx, cy, rx, ry] of BLOBS) s = Math.max(s, Math.exp(-(((u - cx) / rx) ** 2 + ((v - cy) / ry) ** 2)));
    const n = fbm(x / 170, y / 170, Z(7), 4) - 0.5, m = fbm(x / 60, y / 60, Z(31), 3) - 0.5, k = fbm(x / 26, y / 26, Z(61), 2) - 0.5;
    const e = x / W, f = y / H, edge = smoothstep(.02, .09, e) * smoothstep(.02, .09, 1 - e) * smoothstep(.02, .09, f) * smoothstep(.02, .09, 1 - f);
    return (s * 1.15 + n * 0.8 + m * 0.5 + k * 0.22 - 0.08) * edge;
  };

  // địa điểm: rải điểm trên đất liền, cách nhau tối thiểu, gán loại + tên (tất định theo seed)
  const R = seededRng(seed + 1), kinds = [];
  Object.entries(PLACE_KINDS).forEach(([k, v]) => { for (let i = 0, n = v3 ? v.n : v.n2; i < n; i++) kinds.push(k); });
  const spots = []; let minD = 78, tries = 0;
  while (spots.length < kinds.length && tries < 120000) {
    const x = 40 + R() * (W - 80), y = 40 + R() * (H - 80); tries++;
    if (tries % 6000 === 0) minD *= 0.92;
    if (fieldAt(x, y) > T + 0.1 && spots.every(p => Math.hypot(p[0] - x, p[1] - y) >= minD)) spots.push([x, y]);
  }
  for (let i = kinds.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [kinds[i], kinds[j]] = [kinds[j], kinds[i]]; }
  const pools = {}; Object.keys(PLACE_KINDS).filter(k => v3 || PLACE_KINDS[k].n2 > 0).forEach(k => { const a = PLACES[k].slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } pools[k] = a; });
  const oneR = a => a[Math.floor(R() * a.length)], used = new Set();
  const nameFor = (kind, id) => { // nửa lấy từ kho tên, nửa ghép ngẫu nhiên [Tính từ][Địa hình][Hậu tố] => mỗi kiếp mỗi khác
    for (let t = 0; t < 40; t++) {
      const n = (R() < 0.5 && pools[kind].length) ? pools[kind].pop() : `${oneR(PLACE_PARTS.tt)} ${oneR(PLACE_PARTS.dh)} ${oneR(PLACE_SUFFIX[kind])}`.trim();
      if (v3 && /(^| )(\S+) \2( |$)/.test(n)) continue; // thế giới mới: bỏ tên lặp từ ("Huyền Động Động")
      if (!used.has(n)) { used.add(n); return n; }
    }
    return `${PLACE_KINDS[kind].name} ${id}`;
  };
  const places = spots.map((s, id) => { const kind = kinds[id], name = nameFor(kind, id), town = kind === "lang" && /Trấn/.test(name);
    return { id, kind, name, town, x: Math.round(s[0]), y: Math.round(s[1]), glyph: town ? "鎮" : PLACE_KINDS[kind].glyph }; });

  // vùng đất: tên lục địa gán cho từng địa điểm (địa điểm thuộc khối đất gần nhất)
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const lands = shuf(LAND_NAMES), regionOf = (x, y) => { let bi = 0, bd = 1e9; BLOBS.forEach(([cx, cy, rx, ry], i) => { const d = ((x / W - cx) / rx) ** 2 + ((y / H - cy) / ry) ** 2; if (d < bd) { bd = d; bi = i; } }); return lands[bi]; };
  places.forEach(p => { p.region = regionOf(p.x, p.y); });
  const npcs = buildNpcs(places, seed), shops = buildShops(places, seed);

  // khoảng cách giữa hai nơi (vượt biển tốn thêm công sức)
  const cache = new Map();
  const dist = (a, b) => {
    const key = a.id < b.id ? a.id + "-" + b.id : b.id + "-" + a.id; if (cache.has(key)) return cache.get(key);
    const dx = b.x - a.x, dy = b.y - a.y; let sea = 0;
    for (let i = 1; i < 16; i++) if (fieldAt(a.x + dx * i / 16, a.y + dy * i / 16) <= T) sea++;
    const d = Math.hypot(dx, dy) * (1 + sea / 15 * 0.7); cache.set(key, d); return d;
  };
  return { seed, ver, W, H, speed: cfg.speed, T, places, npcs, shops, fieldAt, dist };
}
