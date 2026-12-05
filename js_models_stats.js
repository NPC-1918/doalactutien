// Chỉ số suy ra từ trạng thái (chỉ tính toán, không thay đổi dữ liệu)
const maxLife = () => (S.realm >= 2 || !PH().lifeCap ? R().life : PH().lifeCap) + S.life;
const maxHp = () => Math.floor(R().hp * (1 + (S.layer - 1) * 0.15) * PH().hp) + (S.hpBonus || 0) + mainHp() + gearHp();
const atk = () => Math.floor(maxHp() / 6 * PH().dmg * RT().dmg * (O().weapon && !PH().noWeapon ? 1.1 : 1) * (S.buff.bao > 0 ? 1.5 : 1) * gearAtk());
const rootSpeed = () => (RT().hidden && S.awake ? 5 : RT().speed);
const qiMul = () => rootSpeed() * PH().qi * (1 + S.can / 100) * (O().cp ? 1.1 : 1) * mainQi();
const need = () => Math.floor(R().need * (1 + (S.layer - 1) * 0.35) * (1 + S.bonus));
const realmCap = () => Math.min(REALMS.length - 1, 1 + Math.floor(S.can / 18)); // Căn Cốt giới hạn cảnh giới
const capped = () => S.layer === R().layers && S.realm >= realmCap();
const isTop = () => S.realm === REALMS.length - 1 && S.layer === R().layers;
const stoneCost = () => Math.floor(5 * (S.realm + 1) * S.layer * PH().stone);
const price = i => Math.ceil(i.price * (O().market ? 0.8 : 1) * px("price") * (S.nhan ? 0.9 : 1));
