// Giao diện chiến đấu theo lượt trong Lịch luyện → Khám phá (luật: js_systems_combat.js)
function focusBattle() { TAB = "map"; SUBI.map = 0; closeFloatQuiet(); }
function closeFloatQuiet() { if (typeof FLOAT !== "undefined" && FLOAT.kind === "retreat") FLOAT.kind = null; }
function battleHtml(b) {
  const m = b.m, B = b.B, pct = (a, c) => Math.max(0, Math.min(100, a / c * 100)), mp = maxMp();
  const status = [b.stun > 0 ? "Choáng" : "", b.burn > 0 ? `Thiêu đốt ${b.burn}` : "", b.charge ? "⚠ Đang tụ lực" : "", B.shield > 0 ? `Hộ thể ${B.shield}` : "", B.rage > 1 ? "Bí thuật" : "", B.mindLeft > 0 ? `Ngưng thần ${B.mindLeft}` : ""].filter(Boolean).join(" · ");
  const skBtn = (s, cls) => {
    const cost = s.sub === "secret" ? 0 : spCost(s), cd = B.cd[s.id] || 0;
    const dis = cd > 0 || B.mp < cost || (s.sub === "def" && B.shield > 0) || (s.sub === "mind" && B.mindLeft > 0) || (s.sub === "secret" && (B.rage > 1 || S.hp <= maxHp() * s.hpCost + 1));
    const info = s.sub === "secret" ? `-${pc(s.hpCost)}% khí huyết, +${pc(s.val * mast(s.id).eff)}% sát thương` : `${cost} linh lực${cd ? ` · hồi ${cd}` : ""}`;
    return `<button class="${cls || ""}" data-bs="${s.id}" ${dis ? "disabled" : ""}>${s.name}<small>${info}</small></button>`;
  };
  const LD = S.loadout || { atk: [], def: [] }, inSlot = id => LD.atk.includes(id) || LD.def.includes(id);
  const slots = (t, n, title) => `<div class="bt-slots ${t}"><h4>${title}</h4>${Array.from({ length: n }, (_, i) => { const s = LD[t][i] && (B.skills || []).find(x => x.id === LD[t][i]); return s ? skBtn(s, "slot") : `<button class="slot empty" disabled>Ô ${i + 1}<small>Trống</small></button>`; }).join("")}</div>`;
  const sk = slots("atk", LOAD_ATK, "Chiêu tấn công") + slots("def", LOAD_DEF, "Chiêu phòng ngự") +
    (B.skills || []).filter(s => !inSlot(s.id) && (s.sub === "atk" || s.sub === "def" || s.sub === "secret" || s.sub === "mind")).map(s => skBtn(s)).join("");
  return `<h3>Giao chiến · lượt ${b.round}</h3><div class="bt-foe">${imgTag("monsters", m.name, "big")}<b>${m.name}${m.npc ? " " + m.npc : ""}</b><small>${b.where}${b.strong ? " · KHÍ TỨC ÁP ĐẢO" : ""}</small><small>Cảnh giới: ${m.hodao ? "Độ Kiếp kỳ · tầng 999" : realmTag(m.realm != null ? m.realm : m.minRealm || 0)}${m.psy ? " · có đòn tinh thần" : ""}</small></div>
    <div class="bt-bars"><div class="tbar hp foe"><i style="width:${pct(b.mhp, b.mhp0)}%"></i><em>Địch ${bFmt(b.mhp)}/${bFmt(b.mhp0)}</em></div>
    <div class="tbar hp"><i style="width:${pct(S.hp, maxHp())}%"></i><em>Khí huyết ${bFmt(S.hp)}/${bFmt(maxHp())}</em></div>
    <div class="tbar qi"><i style="width:${pct(b.soul, b.soul0 || 1)}%"></i><em>Giáp Thần Hồn ${bFmt(b.soul)}/${bFmt(b.soul0)}</em></div>
    <div class="tbar qi"><i style="width:${pct(B.mp, mp)}%"></i><em>Linh lực ${bFmt(B.mp)}/${bFmt(mp)}</em></div></div>
    ${status ? `<div class="mini">${status}</div>` : ""}<div class="exlog bt-log">${b.lines.map(l => `<p>${l}</p>`).join("")}</div>
    <div class="bt-btns"><button data-ba="attack">Ra đòn<small>Đánh thường</small></button><button data-ba="guard">Thủ thế<small>Đỡ đòn, hồi linh lực</small></button>${sk}
    <button data-ba="pill" ${hasHpPill() ? "" : "disabled"}>Uống đan<small>Hồi khí huyết (mất lượt)</small></button><button data-ba="flee">Đào tẩu<small>${b.m.hodao ? "Cố định 50%" : "Thân Pháp " + thanNow()}</small></button>
    <button data-ba="auto" class="go wide">Tự động chiến đấu<small>Dùng chiêu thức đã trang bị đến khi phân thắng bại</small></button></div>`;
}
function bindBattle(el) {
  el.querySelectorAll("[data-ba]").forEach(b => b.onclick = () => battleAct(b.dataset.ba));
  el.querySelectorAll("[data-bs]").forEach(b => b.onclick = () => battleAct("skill", b.dataset.bs));
}
