// Trang bị đặc biệt: TRÙNG ĐỒNG (ô Trùng Đồng) và CHÍ TÔN CỐT (ô Chí Tôn Cốt). Dữ liệu: data_equip.js (id "trung-dong", "chi-ton-cot"), thể chất: data_physiques.js.
// - Nhận miễn phí khi có thể chất tương ứng (Trùng Đồng Vô Địch / Chí Tôn Cốt).
// - Móc / đào từ: kẻ địch vừa hạ gục, người quen (tab Quan hệ), thiên tài vừa sinh (sự kiện thế cục).
// - Sở hữu 1 món: kẻ địch mạnh hơn 10%. Đủ 2 món: mở khóa thể chất Song Tuyệt (cộng dồn) + có thể nhận thêm Căn Cốt,
//   và sau mỗi kiếp (Luân hồi) sức mạnh toàn bộ NPC / kẻ địch tăng thêm 10% (S.nb, tích lũy qua các kiếp).
const ORGANS = [{ id: "trung-dong", act: "Móc", name: "Trùng Đồng" }, { id: "chi-ton-cot", act: "Đào", name: "Chí Tôn Cốt" }];
const organOf = id => ORGANS.find(o => o.id === id);
const ownOrgan = id => !!S.equip && (S.equip[gearOf(id).slot] === id || (S.gear || []).includes(id));
const organCount = () => ORGANS.filter(o => ownOrgan(o.id)).length;
const missingOrgans = () => ORGANS.filter(o => !ownOrgan(o.id));
// Hệ số sức mạnh của kẻ địch / NPC: +10% nếu có 1–2 món, và +10% cho mỗi kiếp đã trôi qua khi từng sở hữu đủ cả hai (S.nb)
const enemyMul = () => (organCount() >= 1 ? 1.1 : 1) * (1 + 0.1 * (S.nb || 0)) * (1 + LH_FOE * (S.lh || 0)); // + mỗi kiếp Luân hồi +LH_FOE

function giveOrgan(id, free) {
  const g = gearOf(id); if (ownOrgan(id)) return false;
  if (!S.equip[g.slot]) S.equip[g.slot] = id; else S.gear.push(id);
  if (!free) log(`Ngươi đoạt được ${g.name}!${S.equip[g.slot] === id ? " Đã tự trang bị." : ""}`, "gold");
  checkDual(); return true;
}
function checkDual() { // đủ cả hai món: mở khóa thể chất mới trong kiếp này, có thể nhận thêm Căn Cốt
  if (organCount() < 2 || S.phys2 != null) return;
  const i = PHYSIQUES.findIndex(p => p.dual); if (i < 0) return;
  S.phys2 = i; log(`Trùng Đồng cộng hưởng với Chí Tôn Cốt! Mở khóa thể chất mới: ${PHYSIQUES[i].name}.`, "gold");
  if (Math.random() < 0.7) { const c = rnd(8, 20) + S.realm * 3; S.can += c; log(`Cơ duyên trời ban: Căn Cốt +${c}.`, "gold"); }
  S.hp = Math.min(S.hp, maxHp());
}
// Gọi mỗi lần render (ensureArts): thể chất có organ => tự nhận trang bị miễn phí (một lần mỗi kiếp)
function ensureOrgans() {
  if (!S.started || S.organGiven) return;
  S.organGiven = true; const id = PH().organ || PHYSIQUES[S.phys].organ;
  if (id && !ownOrgan(id)) giveOrgan(id, true);
  checkDual();
}
// Cơ duyên đoạt từ kẻ địch vừa hạ gục: chỉ lộ ra sau trận thắng, mất nếu bỏ đi nơi khác
function rollOrganDrop(m, b) {
  const miss = missingOrgans(); if (!miss.length || S.organTarget) return;
  const p = (m.npc ? 0.14 : 0.04) * (b && b.strong ? 1.5 : 1) + thanHon() * 0.0004;
  if (Math.random() >= p) return;
  const o = miss[rnd(0, miss.length - 1)];
  S.organTarget = { id: o.id, from: `${m.name}${m.npc ? " " + m.npc : ""}`, kind: "foe" };
  log(`Ngươi cảm ứng được ${o.name} nơi ${S.organTarget.from}! Có thể ${o.act.toLowerCase()} ngay (tab Lịch luyện → Khám phá).`, "gold");
}
function takeOrganTarget() {
  const t = S.organTarget; if (!t || S.dead || busy()) return;
  S.organTarget = null; const o = organOf(t.id);
  if (ownOrgan(t.id)) { const q = Math.floor(need() * 0.1); gain(q); return log(`Ngươi đã có ${o.name}, hấp thu tinh hoa của nó: +${q} linh khí.`, "good"), save(), render(); }
  if (t.kind === "genius") { S.ma += 10; S.van = Math.max(0, S.van - 5); log(`${o.act} ${o.name} của ${t.from}: Ma Khí +10, Khí Vận -5.`, "bad"); }
  else log(`${o.act} ${o.name} từ ${t.from}.`, "gold");
  giveOrgan(t.id); save(); render();
  if (t.kind === "genius") summonHodao(t.from);
}
// Đoạt từ người quen: NPC trong thế giới có thể mang Trùng Đồng / Chí Tôn Cốt (cố định theo seed)
function npcOrgan(id) {
  if (typeof id === "string" || (S.taken && S.taken[id])) return null;
  const h = hash2(+id, 777, world().seed); return h < 0.05 ? "trung-dong" : h < 0.1 ? "chi-ton-cot" : null;
}
const npcExtractChance = () => Math.min(0.85, 0.3 + thanHon() * 0.01 + S.realm * 0.05);
function extractFromNpc(id) {
  const r = relGet(id), oid = npcOrgan(id); if (!r || !oid || S.dead || busy() || relPlace(id, r) !== S.pos) return;
  const o = organOf(oid), name = relName(id, r); if (!S.taken) S.taken = {};
  if (ownOrgan(oid)) return log("Ngươi đã có món này rồi.", "bad"), render();
  if (Math.random() < npcExtractChance()) {
    S.taken[id] = 1; r.fav = -100; S.ma += 10; log(`Ngươi bất ngờ ra tay, ${o.act.toLowerCase()} ${o.name} của ${name}. Tình nghĩa đoạn tuyệt, Ma Khí +10.`, "bad"); giveOrgan(oid); summonHodao(name);
  } else {
    const d = Math.floor(maxHp() * 0.4); S.hp = Math.max(1, S.hp - d); r.fav = Math.min(r.fav, -50); log(`Ra tay với ${name} thất bại! Bị phản kích mất ${d} khí huyết, cảm tình tụt mạnh.`, "bad");
  }
  advanceTime(0.05); save(); render();
}
