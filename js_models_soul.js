// Thần Thức / Thần Hồn / Bách nghệ / Cảnh giới NPC & quái / Hộ Đạo Giả — chỉ tra cứu & tính toán (hành động: js_systems_soul.js)
// ---- Thần Hồn ----
const SOUL_REQ = { 3: 40, 4: 55, 5: 75, 6: 100, 7: 130, 8: 165, 9: 200 }; // Thần Hồn tối thiểu để đột phá đại cảnh giới (key = cảnh giới đang đứng; từ Kim Đan → Nguyên Anh trở lên)
const soulReq = () => 0; // đã bỏ: đột phá KHÔNG còn đòi Thần Hồn (bảng SOUL_REQ giữ lại để khôi phục nếu cần)
// const soulReqOld = () => (S.layer === R().layers || S.realm === 9 ? SOUL_REQ[S.realm] || 0 : 0); // Độ Kiếp: mọi tầng đều cần
const soulOk = () => thanHon() >= soulReq();
const soulMax = () => Math.floor(thanHon() * R().hp / 40); // giáp ảo Thần Hồn: hấp thụ sát thương tinh thần thay khí huyết
const tamRes = () => 0.001 * (S.lh || 0); // +0.1% kháng Tâm Ma / chống đoạt xá mỗi lần Luân hồi
const possessChance = () => Math.min(0.9, 0.25 + 0.001 * Math.floor((S.lh || 0) / 100)); // +0.1% mỗi 100 lần Luân hồi (chỉ Hóa Thần trở lên)
const canPossess = () => S.dead && S.realm >= 5;
const SOUL_PER_LINH = 100; // 100 điểm Thần Hồn thu được = 1 Linh Hồn
const SOUL_MIN = 100; // chỉ thu hồn kẻ có Thần Hồn ≥ 100
const soulOf = m => Math.floor(m.soul || 14 * 2 ** (m.realm != null ? m.realm : m.minRealm || 0));
const layerTxt = () => (S.realm === 9 && S.layer >= 10 ? "Đại Viên Mãn" : "tầng " + S.layer); // Độ Kiếp tầng 10 = Đại Viên Mãn
const QUA_ID = "tay_tuy_qua", quaNeed = () => S.realm === 9, quaHave = () => (S.herbs && S.herbs[QUA_ID]) || 0; // Độ Kiếp: mỗi lần đột phá cần 1 Tẩy Tủy Quả
// ---- Thần Thức ----
const psyPow = () => 1 + thuc() / 400; // tăng sát thương phép thuật tinh thần
const psyRes = () => Math.min(0.75, thuc() / (thuc() + 300)); // kháng sát thương tinh thần
const extraSlotN = () => Math.floor(thucBase() / 100); // mỗi 100 Thần Thức: +1 ô vũ khí / pháp bảo
const senseReach = () => S.realm + Math.floor(thuc() / 50); // Thần Thức quét được cảnh giới tối đa
const canSense = r => r <= senseReach();
const realmTag = (r, layer) => (canSense(r) ? `${REALMS[r].name}${layer ? " tầng " + layer : ""}` : "??? (vượt tầm Thần Thức)");
// ---- Cảnh giới NPC ----
const NPC_REALM = { "Chưởng môn": 6, "Giáo chủ": 7, "Yêu Vương": 6, "Trưởng lão": 5, "Ẩn sĩ": 5, "Hộ pháp": 5, "Thành chủ": 4, "Chân truyền đệ tử": 3, "Luyện đan sư": 3, "Chủ phường thị": 3, "Ma tu": 3, "Nội môn đệ tử": 2, "Đệ tử": 2, "Chưởng quầy": 1, "Thợ săn": 1, "Trấn trưởng": 1, "Thôn trưởng": 0 };
const npcRealm = n => Math.max(0, Math.min(REALMS.length - 1, (NPC_REALM[n.role] ?? 1) + Math.floor(hash2(n.id, 321, world().seed) * 3) - 1));
// ---- Bách nghệ ----
const NGHE = [{ id: "dan", name: "Luyện Đan" }, { id: "phu", name: "Chế Phù" }, { id: "tran", name: "Trận Pháp" }, { id: "khi", name: "Luyện Khí" }];
const NGHE_LV = [{ name: "Học Đồ", at: 0, ok: 0, q: 0 }, { name: "Sơ Thông", at: 40, ok: 0.03, q: 2 }, { name: "Thành Thạo", at: 120, ok: 0.06, q: 4 }, { name: "Đại Sư", at: 300, ok: 0.1, q: 7 }, { name: "Tông Sư", at: 700, ok: 0.15, q: 10 }];
const ngheN = id => (S.nghe && S.nghe[id]) || 0; // số lần chế tác thành công
const nghePts = id => ngheN(id) * 4 + Math.floor(thuc() * 0.5); // điểm thông thạo = chế tác + Thần Thức
const ngheLv = id => NGHE_LV.reduce((a, l, i) => (nghePts(id) >= l.at ? i : a), 0);
const recipeLv = r => Math.min(4, Math.floor(((pillOf(r.pill) || {}).realm || 0) / 2)); // cấp Luyện Đan tối thiểu để học đan phương
// ---- Hộ Đạo Giả ----
const hodaoFoe = () => ({ name: "Hộ Đạo Giả", elem: 4, realm: 9, layer: 999, hodao: true, psy: 0.5, loot: need() * 20,
  atk: 3 * maxHp(), hp: 3 * (maxHp() + atk() * 20) }); // x3 sức mạnh người chơi
