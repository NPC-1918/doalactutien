// Chỉ số suy ra từ trạng thái (chỉ tính toán, không thay đổi dữ liệu)
const lhMul = () => 1; // (đã bỏ) Luân hồi KHÔNG còn tăng 1% toàn bộ chỉ số; chỉ Thần Hồn tăng 1% mỗi lần Luân hồi
const thanHon = () => Math.floor((S.thanHon || 0) * (1 + 0.01 * (S.lh || 0))); // Thần Hồn: +1% sau mỗi lần Luân hồi
const maxLife = () => Math.floor((S.realm >= 2 || !PH().lifeCap ? R().life : PH().lifeCap) * lhMul() * RACE().life) + S.life;
const maxHp = () => Math.floor(R().hp * (1 + (S.layer - 1) * 0.15) * PH().hp * RACE().hp * lhMul()) + (S.hpBonus || 0) + mainHp() + gearHp();
const atkBase = () => Math.floor(maxHp() / ATK_DIV * PH().dmg * RACE().dmg * RT().dmg * lhMul()); // thuần công gốc (từ khí huyết)
const atk = () => Math.floor((atkBase() + atkFlat()) * (1 + atkPct())); // công = (thuần công gốc + thuần công trang bị) × (1 + % công, có trần)
const rootSpeed = () => (RT().hidden && S.awake ? 5 : RT().speed);
const qiMul = () => rootSpeed() * PH().qi * RACE().qi * lhMul() * (1 + S.can / 100) * (O().cp ? 1.1 : 1) * mainQi();
const need = () => Math.floor(R().need * (1 + (S.layer - 1) * 0.35) * (1 + S.bonus));
const realmCap = () => Math.min(REALMS.length - 1, 1 + Math.floor(S.can / 18)); // Căn Cốt giới hạn cảnh giới
const capped = () => S.layer === R().layers && S.realm >= realmCap();
const isTop = () => S.realm === REALMS.length - 1 && S.layer === R().layers;
// ---- Cân bằng (v5.2) ----
const STONE_MUL = 0.35, TRAIN_RATE = 0.4; // STONE_MUL: nhân mọi nguồn thu linh thạch (chống lạm phát) · TRAIN_RATE: nhân linh khí khi Tu luyện / Bế quan / Tàng Kinh
const MON_HP_MUL = 2, MON_HP_REALM = 0.25, MON_ATK_MUL = 1.5, LH_FOE = 0.05; // MON_HP_REALM: yêu thú cảnh giới càng cao càng trâu (×(1 + MON_HP_REALM × bậc)), để không bị 1–2 đòn là chết
// // v5.2: yêu thú gốc ×2 khí huyết, ×1.5 công · mỗi lần Luân hồi mọi kẻ địch/NPC mạnh thêm 5% (khí huyết & công)
// Chiến lợi phẩm (xẻ xác / lục soát): giá thu mua gốc theo loại, ×(bậc+1)^MAT_EXP; mỗi món bán ra làm giá nơi đó tụt MAT_GLUT (hồi MAT_REC lượt/năm) để không lạm phát
const MAT_KINDS = { thit: ["Thịt", 2], da: ["Da", 4], xuong: ["Xương", 6], vat: ["Đồ lặt vặt", 8], trom: ["Tang vật", 9] }, MAT_EXP = 1.4, MAT_GLUT = 0.06, MAT_REC = 3;
const STEAL_CD = 1, BAN_YEARS = 2; // trộm: mỗi nơi tối đa 1 lần/năm · bị bắt: cấm vào các tiệm nơi đó 2 năm
const GEAR_SHOP_MUL = 3, COD_STAT_P = 0.1; // giá trang bị ở tiệm ×3 · COD_STAT_P: xác suất sự kiện Cơ duyên tặng 1–2 điểm chỉ số
const stg = n => (n <= 0 ? 0 : Math.max(1, Math.floor(n * STONE_MUL))); // linh thạch thu được sau khi nhân hệ số
const canNeed = () => 18 * S.realm; // Căn Cốt tối thiểu để đột phá sang đại cảnh giới kế (khớp realmCap)
const stoneCost = () => Math.floor(5 * (S.realm + 1) * S.layer * PH().stone * RACE().stone);
const price = i => Math.ceil(i.price * (O().market ? 0.8 : 1) * px("price") * RACE().market * (S.nhan ? 0.9 : 1));
