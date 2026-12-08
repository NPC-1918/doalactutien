// Sự kiện đánh nhau & kỳ ngộ ngẫu nhiên khi Lịch luyện, không lặp lại trong một kiếp (dữ liệu: data_encounters.js)
const ENC_RATE = 0.24;
function maybeEncounter() {
  if (S.dead || Math.random() >= ENC_RATE) return false;
  const p = here(), wild = WILD_KINDS.includes(p.kind), city = !wild;
  const pool = ENCOUNTERS.filter(e => !S.seenEv[e.id] && (e.minRealm || 0) <= S.realm && (e.maxRealm == null || e.maxRealm >= S.realm) &&
    (e.where === "any" || (e.where === "wild" && wild) || (e.where === "city" && city)) && (!e.needLh || S.lh > 0));
  if (!pool.length) return false;
  const e = pool[rnd(0, pool.length - 1)]; S.seenEv[e.id] = 1;
  if (e.k === "fight") {
    log(`${e.title}: ${e.text}`, "gold");
    const mo = pick(), f = e.fight;
    fight({ ...mo, name: f.name, atk: mo.atk * f.mul, hp: mo.hp * f.mul, loot: mo.loot * (f.loot || 1), npc: f.npc ? npcName(f.npc) : undefined, duel: f.duel, win: f.win, lose: f.lose }, { where: p.name, crew: f.crew });
  } else if (e.k === "doatxa") soulAmbush(e);
  else { log(`Kỳ ngộ — ${e.title}: ${e.text}`, "gold"); applyFx(e.fx); }
  return true;
}
