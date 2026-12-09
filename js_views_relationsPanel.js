// Cài đặt → Nhân mạch (v6.2): danh sách người đã gặp (avatar, cảm tình); chạm vào để mở hồ sơ NPC (js_models_npcs.js: npcProfile) với Giao tiếp / Đối đầu
const relBoxes = f => Math.min(5, Math.floor(Math.abs(f) / 20)); // mỗi 20 điểm = 1 ô (tối đa 5)
const boxesHtml = f => `<span class="fvbox">${Array.from({ length: 5 }, (_, i) => `<i class="${i < relBoxes(f) ? (f < 0 ? "hate" : "on") : ""}"></i>`).join("")}</span>`;
function openNpcCard(id) {
  const r = relGet(id); if (!r) return;
  const p = npcProfile(id), pid = relPlace(id, r), pl = pid != null ? placeOf(pid) : null, same = pid === S.pos, lock = S.dead || busy();
  const og = npcOrgan(id) && !ownOrgan(npcOrgan(id)) ? organOf(npcOrgan(id)) : null, left = talkLeft(id), nm = relName(id, r);
  const html = `<div class="nc-top">${npcAvatar(id, "npc-av lg")}<div class="nc-info"><b class="nc-nm">${nm}</b> <span class="nc-tag">${relRole(id, r)}</span>
      <div><b>${npcRace(id).name}</b> · ${p.female ? "nữ tu" : "nam tu"} · <b>${elemName(p.elem)} tu</b></div><div>Cảnh giới: <b>${realmTag(p.realm)}</b></div><div>Tuổi: <b>${p.age}</b> / thọ ${p.life}</div>
      <div class="nc-xp">Tu vi ${p.xp}% <span class="relbar"><i style="width:${p.xp}%"></i></span></div></div></div>
    <div class="nc-sub">${p.root.name} · ${p.phys.name}${og ? ` · <b style="color:var(--blood)">mang ${og.name}</b>` : ""}</div>
    <div class="nc-fv">Hảo cảm: <b>${relTier(r.fav)}</b> (${r.fav}/±100) ${boxesHtml(r.fav)}</div>
    <div class="nc-place">${pl && SECT_KINDS.includes(pl.kind) ? sectAvatar(pl, "sect-av sm") + " " : ""}${pl ? `Đang ở: <b>${pl.name}</b> (${pl.x}, ${pl.y})${same ? " — ngươi cũng ở đây" : ""}` : "Không rõ tung tích"}</div>
    <h4>Giao tiếp</h4><div class="nc-btns">
      <button data-nc="talk" ${lock || !same || left <= 0 ? "disabled" : ""}>Trò chuyện<small>${!same ? "cần ở cùng nơi" : left > 0 ? `còn ${left}/${TALK_PER_YEAR} lần năm nay` : "năm nay đã đủ, chờ sang năm"}</small></button>
      <button data-nc="gift" ${lock || !same || S.stone < giftCost() ? "disabled" : ""}>Tặng quà<small>${giftCost()} linh thạch · +5–9 cảm tình</small></button>
      ${same ? "" : `<button data-nc="go" class="wide" ${lock || !pl ? "disabled" : ""}>Đi tìm<small>${pl ? "đến " + pl.name : ""}</small></button>`}</div>
    ${og ? `<h4>Đối đầu</h4><div class="nc-btns"><button data-nc="organ" class="wide" ${lock || !same ? "disabled" : ""}>${og.act} ${og.name}<small>${Math.round(npcExtractChance() * 100)}% thành công · mất tình nghĩa, nhiễm Ma Khí</small></button></div>` : ""}
    <div class="nc-quote"><b>${nm}:</b> “${npcQuote(id)}”</div>
    <div class="mini">Mỗi người chỉ trò chuyện tối đa ${TALK_PER_YEAR} lần mỗi năm; hảo cảm đạt 40 / 60 / 80 sẽ được đáp lễ.</div>`;
  showModal(nm, html);
  const m = $("modal"), act = { talk: () => talkNpc(id), gift: () => giftNpc(id), go: () => { m.hidden = true; travelTo(pid); },
    organ: () => { if (confirm("Ra tay đoạt bảo vật của người quen? Thất bại sẽ bị phản kích, thành công thì tình nghĩa đoạn tuyệt và nhiễm Ma Khí.")) { m.hidden = true; extractFromNpc(+id); } } };
  m.querySelectorAll("[data-nc]").forEach(b => b.onclick = () => { act[b.dataset.nc](); if (!m.hidden && S.rel[id]) openNpcCard(id); });
}
function renderRelations() {
  const el = $("relations"); if (!el) return;
  const ids = Object.keys(S.rel || {}).sort((a, b) => S.rel[b].fav - S.rel[a].fav);
  const row = id => {
    const r = S.rel[id], pid = relPlace(id, r), pl = pid != null ? placeOf(pid) : null, p = npcProfile(id), here1 = pid === S.pos;
    return `<button class="mrow rel-row" data-nm="${id}">${npcAvatar(id)}<div><b>${relName(id, r)}</b><small>${relRole(id, r)}${npcById(+id) ? ` · ${realmTag(p.realm)}` : ""}${pl ? ` · ${pl.name}${here1 ? " (cùng nơi)" : ""}` : ""}</small>
      <small>${relTier(r.fav)} (${r.fav}/±100) ${boxesHtml(r.fav)}</small></div></button>`;
  };
  el.innerHTML = `<div class="sect-head"><b>Nhân mạch</b><small>Kiếp thứ ${S.kiep || 1} · đã gặp ${ids.length}/${world().npcs.length} nhân vật. Chạm vào một người để xem hồ sơ, trò chuyện (tối đa ${TALK_PER_YEAR} lần/năm/người), tặng quà.</small></div>` +
    (ids.length ? ids.map(row).join("") : `<div class="empty-box"><b>Chưa quen biết ai</b><p>Hãy đi lại, vào tông môn, thôn trấn để gặp gỡ.</p></div>`);
  el.querySelectorAll("[data-nm]").forEach(b => b.onclick = () => openNpcCard(b.dataset.nm));
}
