// Luân hồi: chuyển thế sang kiếp mới (có thể bấm khi tọa hóa hoặc bất cứ lúc nào ở tab Cài đặt).
// Random lại toàn bộ Linh căn, Thể chất, Xuất thân, Chỉ số, giới tính; ĐỔI SEED => bản đồ, địa danh, tên NPC đều mới.
//
// ---- Đạo Duyên (v5.8): luân hồi thưởng theo THÀNH TÍCH, không theo SỐ LẦN ----
// Mỗi đời tính điểm theo cảnh giới đạt được: (cảnh giới + tầng/số tầng)^DD_EXP. Chết sớm gần như không có điểm.
// Chỉ phần VƯỢT mức cao nhất từng đạt (S.ddBest) được tính đủ; đời chỉ bằng/thấp hơn mức cũ chỉ được DD_REPEAT (25%) => cày lại cùng đoạn đường rất lời ít.
// Điểm tích lũy S.dd đổi sang cấp S.lh theo đường cong có trần: lh = DD_MAX_LV × (1 − e^(−dd/DD_K)). Trần DD_MAX_LV => Thần Hồn tối đa +20%.
// S.lh giờ là "cấp Đạo Duyên" (các công thức cũ vẫn đọc S.lh: Thần Hồn +1%/cấp, kẻ địch +5%/cấp, kháng Tâm Ma) nên kẻ địch cũng dừng tăng ở mức trần.
//
// ---- Đặc quyền chiều ngang: tiêu Duyên Điểm (S.dp, nhận bằng đúng số Đạo Duyên mỗi lần luân hồi) để mua thêm LỰA CHỌN, không thêm chỉ số ----
// S.perk = { keep, root2, slot } (mua một lần, giữ vĩnh viễn qua mọi kiếp). Thêm đặc quyền mới: thêm một dòng vào PERKS rồi xử lý ở reincarnateNow().
const DD_MAX_LV = 20, DD_K = 80, DD_EXP = 1.6, DD_REPEAT = 0.25;
const PERKS = [
  { id: "keep", name: "Ký Ức Bảo Vật", cost: 20, desc: "Trước khi luân hồi được chọn giữ lại 1 món trang bị đang mang, kiếp sau nằm sẵn trong túi đồ (cần đủ cảnh giới mới dùng được)." },
  { id: "root2", name: "Thiên Mệnh Kép", cost: 35, desc: "Mỗi kiếp trời trắc linh căn hai lần, tự nhận linh căn tốt hơn (tốc độ tu luyện × công kích cao hơn). Thể chất và xuất thân vẫn ngẫu nhiên." },
  { id: "slot", name: "Ô Chiến Đấu Thứ Tư", cost: 60, desc: "Thêm 1 ô chiêu tấn công (tổng 4 ô tấn công + 2 ô phòng ngự), có hiệu lực ngay và ở mọi kiếp sau." },
];
const ddScore = () => Math.pow(S.realm + (S.layer - 1) / R().layers, DD_EXP); // điểm của đời này
const ddToLevel = dd => Math.round(DD_MAX_LV * (1 - Math.exp(-dd / DD_K)));
const ddFromLevel = lv => -DD_K * Math.log(1 - Math.min(lv, DD_MAX_LV * 0.95) / DD_MAX_LV); // save cũ (S.lh đếm số lần): quy ngược ra điểm, tự bị kẹp vào trần
const dpOf = () => (S.dp != null ? S.dp : S.dd == null ? ddFromLevel(S.lh || 0) : 0); // Duyên Điểm hiện có (save cũ: tặng bằng đúng số Đạo Duyên đã tích)
const hasPerk = id => !!(S.perk && S.perk[id]);
const rootScore = r => r.speed * r.dmg;

function perkHtml() {
  return PERKS.map(p => { const own = hasPerk(p.id), ok = !own && dpOf() >= p.cost && !S.battle;
    return `<button data-pk="${p.id}" ${ok ? "" : "disabled"}>${p.name}${own ? " ✓ đã có" : ` · ${p.cost} Duyên Điểm`}<small>${p.desc}</small></button>`; }).join("");
}
function buyPerk(id) {
  const p = PERKS.find(x => x.id === id); if (!p || !S.started || hasPerk(id) || S.battle || dpOf() < p.cost) return;
  const dp = dpOf() - p.cost; S.dp = Math.round(dp * 10) / 10; S.perk = Object.assign({}, S.perk, { [id]: true });
  if (id === "slot" && typeof loadInit === "function") loadInit(); // mở ngay ô tấn công mới
  log(`Đạo Duyên hiển linh: nhận được đặc quyền ${p.name}! (còn ${S.dp.toFixed(1)} Duyên Điểm)`, "gold"); save(); render();
}

function reincarnate() { // bước chọn món giữ lại (nếu có đặc quyền Ký Ức Bảo Vật) rồi mới luân hồi thật
  if (!S.started) return;
  const keepable = hasPerk("keep") ? [...new Set(Object.values(S.equip || {}).filter(id => id && gearOf(id) && !gearOf(id).organ))] : [];
  if (!keepable.length) return reincarnateNow(null);
  showModal("Ký Ức Bảo Vật", `<div class="mini">Chọn một món trang bị mang sang kiếp sau (vào túi đồ). Đóng bảng này nếu muốn hủy luân hồi.</div>` +
    keepable.map(id => `<button data-keep="${id}">${gearOf(id).name}<small>${gearOf(id).grade || ""}</small></button>`).join("") + `<button class="ghost" data-keep="">Không giữ món nào</button>`);
  document.querySelectorAll("[data-keep]").forEach(b => b.onclick = () => { $("modal").hidden = true; reincarnateNow(b.dataset.keep || null); });
}

function reincarnateNow(keepId) {
  if (!S.started) return;
  const prev = `${R().name} ${layerTxt()}, tuổi ${S.age}`, kiep = (S.kiep || 1) + 1, nb = (S.nb || 0) + (organCount() >= 2 ? 1 : 0); // đủ cả hai món: NPC mạnh thêm 10% sau mỗi kiếp
  const dd0 = S.dd != null ? S.dd : ddFromLevel(S.lh || 0), best0 = S.ddBest || 0, sc = ddScore(), dp0 = dpOf(), perk = Object.assign({}, S.perk);
  const gain = Math.max(0, sc - best0) + DD_REPEAT * Math.min(sc, best0), dd = dd0 + gain, ddBest = Math.max(best0, sc), lh = ddToLevel(dd), old = Math.min(S.lh || 0, DD_MAX_LV), dp = Math.round((dp0 + gain) * 10) / 10;
  let root = wpick(ROOTS), root2Txt = "";
  if (perk.root2) { const r2 = wpick(ROOTS); if (rootScore(r2) > rootScore(root)) { root = r2; root2Txt = " Thiên Mệnh Kép: trời ban linh căn tốt hơn trong hai lần trắc."; } else root2Txt = " Thiên Mệnh Kép: linh căn lần đầu đã là tốt nhất."; }
  P = { origin: rnd(0, ORIGINS.length - 1), root, phys: wpick(PHYSIQUES), gender: Math.random() < 0.5 ? "nam" : "nu", race: pickRace(), avCol: rnd(0, 99) };
  startGame({ lh, kiep, nb, pets: S.pets });
  S.dd = dd; S.ddBest = ddBest; S.dp = dp; S.perk = perk; S.gender = P.gender;
  if (typeof loadInit === "function") loadInit(); // ô tấn công thứ 4 nếu có đặc quyền
  let keepTxt = ""; if (keepId && gearOf(keepId)) { if (!S.gear.includes(keepId)) S.gear.push(keepId); keepTxt = ` Ký Ức Bảo Vật: mang theo ${gearOf(keepId).name} (có trong túi đồ).`; }
  log(`Kiếp trước: ${prev}.`);
  log(`Đạo Duyên +${gain.toFixed(1)} (tích lũy ${dd.toFixed(1)}; Duyên Điểm hiện có ${dp.toFixed(1)}).${gain < 0.5 ? " Kiếp trước tu chưa tới đâu, gần như không thu được gì." : sc > best0 ? " Vượt qua cảnh giới cao nhất từng đạt!" : ""}`, gain >= 0.5 ? "good" : "");
  log(`Luân hồi chuyển thế! Kiếp thứ ${kiep}: ngươi là ${S.gender === "nu" ? "nữ" : "nam"} tu. Đạo Duyên cấp ${lh}/${DD_MAX_LV} (Thần Hồn +${lh}%${lh >= DD_MAX_LV ? ", đã chạm trần" : lh > old ? `, tăng ${lh - old} cấp` : ""}). Thế giới đã đổi thay.${root2Txt}${keepTxt}`, "gold");
  FLOAT.kind = null; TAB = "tu"; SUBI.map = 0;
  save(); render();
}
