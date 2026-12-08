// Hành động: thu hồn, đoạt xá, tàn hồn xâm chiếm, Hộ Đạo Giả, chế tác Bách nghệ
function collectSoul(m) { // gọi khi hạ gục địch: chỉ thu được hồn có Thần Hồn ≥ 100; 100 điểm = 1 Linh Hồn
  if (!soulOn()) return;
  const v = soulOf(m); if (v < SOUL_MIN) return;
  if ((S.hon || 0) >= soulCap()) return;
  S.soulPool = (S.soulPool || 0) + v; let n = 0;
  while (S.soulPool >= SOUL_PER_LINH && (S.hon || 0) < soulCap()) { S.soulPool -= SOUL_PER_LINH; S.hon = (S.hon || 0) + 1; n++; }
  if ((S.hon || 0) >= soulCap()) S.soulPool = 0;
  log(`Thu hồn ${m.name} (Thần Hồn ${v}): ${n ? `+${n} Linh Hồn (${S.hon}/${soulCap()}), công +${pc(SOUL_ATK)}% mỗi hồn` : `tích lũy ${S.soulPool}/${SOUL_PER_LINH}`}.`, "gold");
}
function nourishSoul() { // dùng 1 Linh Hồn nuôi Thần Hồn
  if (S.dead || !(S.hon > 0)) return;
  S.hon--; S.thanHon = (S.thanHon || 0) + 5; log("Luyện hóa một Linh Hồn nuôi Thần Hồn: +5 Thần Hồn.", "gold"); save(); render();
}
function possess() { // đoạt xá khi tọa hóa (Hóa Thần trở lên)
  if (!canPossess()) return;
  if (Math.random() < possessChance()) {
    S.dead = false; S.age = Math.floor(maxLife() * 0.5); S.layer = 1; S.qi = 0; S.hp = Math.max(1, Math.floor(maxHp() * 0.3));
    S.thanHon = Math.floor((S.thanHon || 0) * 0.9);
    log(`Đoạt xá thành công! Nguyên Thần nhập thể xác mới (tuổi ${S.age}), tu vi rớt về tầng 1, Thần Hồn -10%.`, "gold");
    save(); render();
  } else { log("Đoạt xá thất bại, Nguyên Thần tan vào luân hồi.", "bad"); reincarnate(); }
}
function soulAmbush(e) { // tàn hồn lão quái xâm chiếm thức hải
  log(`${e.title}: ${e.text}`, "gold");
  const p = Math.min(0.95, thanHon() / (thanHon() + 30 * (S.realm + 1)) + tamRes());
  if (Math.random() < p) {
    const q = Math.floor(need() * 0.15); gain(q); S.thanHon += 2; S.thuc += 3;
    log(`Thần Hồn phản sát, thôn phệ ngược tàn hồn (kháng ${Math.round(p * 100)}%): +${q} linh khí, Thần Hồn +2, Thần Thức +3.`, "good");
  } else {
    S.thanHon = Math.max(1, Math.floor((S.thanHon || 0) * 0.9)); S.ma += 5; S.hp = Math.max(1, Math.floor(S.hp * 0.8));
    log(`Bị tàn hồn đoạt xá một phần (kháng ${Math.round(p * 100)}%): Thần Hồn -10%, Ma Khí +5, mất 20% khí huyết.`, "bad");
  }
}
function summonHodao(who) { // cướp đoạt / sát hại Thiên Tài → Hộ Đạo Giả xuất thế
  S.hodao = (S.hodao || 0) + 1;
  log(`Hộ Đạo Giả của ${who} xuất thế! Độ Kiếp kỳ 999 tầng, sức mạnh gấp 3 lần ngươi — hắn ra tay trước!`, "bad");
  fight(hodaoFoe(), { where: here().name }); save(); render();
}
function hodaoOpen(b) { // Hộ Đạo Giả auto đánh trước
  bLine(b, "Hộ Đạo Giả ra tay trước, thiên địa biến sắc!");
  enemyPhase(b, true);
  if (S.hp <= 0 || b.mine <= 0) return endBattle(false);
  bLine(b, "Ngươi sống sót sau đòn đầu tiên! Có thể liều bỏ chạy (50%).");
}
function noteCraft(id, ok) { // ghi nhận chế tác Bách nghệ, trả về dòng lên cấp
  if (!ok) return;
  const before = ngheLv(id); if (!S.nghe) S.nghe = {}; S.nghe[id] = ngheN(id) + 1;
  const after = ngheLv(id); if (after > before) log(`${NGHE.find(n => n.id === id).name} đạt ${NGHE_LV[after].name}!`, "gold");
}
