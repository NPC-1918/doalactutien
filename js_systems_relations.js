// Quan hệ với NPC: ghi nhớ người đã gặp, trò chuyện, tặng quà, nhận quà đáp lễ
function rememberNpc(name, role, fav) {
  const k = Object.keys(S.rel).find(k => S.rel[k].name === name);
  if (k) { S.rel[k].fav = relClamp(S.rel[k].fav + fav); return; }
  const id = "x" + (S.relN = (S.relN || 0) + 1); S.rel[id] = { name, role, fav, met: S.clock, place: S.pos };
}
const talkLeft = id => { const r = relGet(id), y = dateInfo().year; return r ? TALK_PER_YEAR - (r.talk && r.talk.y === y ? r.talk.n : 0) : 0; }; // lượt trò chuyện còn lại trong năm
function talkNpc(id) {
  const r = relGet(id); if (!r || S.dead || busy() || relPlace(id, r) !== S.pos) return;
  if (talkLeft(id) <= 0) return log(`${relName(id, r)} đã trò chuyện với ngươi ${TALK_PER_YEAR} lần trong năm nay, hãy đợi sang năm.`, "bad");
  const y = dateInfo().year; r.talk = { y, n: (r.talk && r.talk.y === y ? r.talk.n : 0) + 1 };
  r.fav = relClamp(r.fav + rnd(1, 3)); const q = Math.floor(need() * 0.01 * (1 + S.realm)); gain(q); advanceTime(0.05);
  log(`Trò chuyện với ${relName(id, r)} (${r.talk.n}/${TALK_PER_YEAR} lần năm nay), cảm tình tăng, ngộ ra ${q} linh khí.`, "good"); relReward(id); save(); render();
}
function giftNpc(id) {
  const r = relGet(id); if (!r || S.dead || busy() || relPlace(id, r) !== S.pos || S.stone < giftCost()) return;
  S.stone -= giftCost(); r.fav = relClamp(r.fav + rnd(5, 9)); log(`Tặng quà cho ${relName(id, r)} (${giftCost()} linh thạch).`, "good"); relReward(id); save(); render();
}
function relReward(id) { // vượt các mốc cảm tình: NPC đáp lễ một lần
  const r = relGet(id), c = r.claim || 0; if (c >= REL_REWARDS.length || r.fav < REL_REWARDS[c]) return;
  r.claim = c + 1; const m = S.realm + 1;
  if (c === 0) { S.stone += stg(80 * m * m); dropHerb(); log(`${relName(id, r)} đáp lễ: ${stg(80 * m * m)} linh thạch và một ít thảo dược.`, "gold"); }
  else if (c === 1) { const p = bestPill("Tu vi") || bestPill(), k = bagKey(p.id, 2); S.bag[k] = (S.bag[k] || 0) + 2; log(`${relName(id, r)} tặng ngươi 2 viên ${p.name} Thượng Phẩm.`, "gold"); }
  else { S.thuc += 2; S.van = Math.min(px("vanCap", 100), S.van + 3); log(`${relName(id, r)} truyền cho ngươi tâm đắc tu hành: Thần Thức +2, Khí Vận +3.`, "gold"); }
}
