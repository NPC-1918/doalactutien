// Cài đặt → Quan hệ: người đã gặp (NPC của thế giới này), cảm tình, nơi ở, trò chuyện / tặng quà khi cùng một chỗ
function renderRelations() {
  const el = $("relations"); if (!el) return;
  const ids = Object.keys(S.rel || {}).sort((a, b) => S.rel[b].fav - S.rel[a].fav), lock = S.dead || busy();
  const row = id => {
    const r = S.rel[id], pid = relPlace(id, r), pl = pid != null ? placeOf(pid) : null, same = pid === S.pos;
    return `<div class="mrow"><div><b>${relName(id, r)}</b><small>${relRole(id, r)}${npcById(+id) ? ` · ${realmTag(npcRealm(npcById(+id)))}` : ""}${npcOrgan(id) && !ownOrgan(npcOrgan(id)) ? " · <b>Thiên Tài</b>" : ""}${npcOrgan(id) && !ownOrgan(npcOrgan(id)) ? ` · <b style="color:var(--blood)">mang ${organOf(npcOrgan(id)).name}</b>` : ""}${pl ? ` · ${pl.name} (${pl.x}, ${pl.y})` : ""}<br>${relTier(r.fav)} (${r.fav})</small>
      <div class="relbar"><i style="width:${Math.max(0, Math.min(100, (r.fav + 30) / 1.3))}%"></i></div></div>
      <div class="mbt">${same && npcOrgan(id) && !ownOrgan(npcOrgan(id)) ? `<button class="go2" data-ro="${id}" ${lock ? "disabled" : ""}>${organOf(npcOrgan(id)).act} ${organOf(npcOrgan(id)).name}<small>${Math.round(npcExtractChance() * 100)}%</small></button>` : ""}${same ? `<button data-rt1="${id}" ${lock ? "disabled" : ""}>Trò chuyện</button><button data-rg="${id}" ${lock || S.stone < giftCost() ? "disabled" : ""}>Tặng quà<small>${giftCost()}</small></button>` : pl && typeof id !== "undefined" ? `<button data-rgo="${pid}" ${lock ? "disabled" : ""}>Đi tìm</button>` : ""}</div></div>`;
  };
  el.innerHTML = `<div class="mini">Kiếp thứ ${S.kiep || 1} · đã gặp ${ids.length}/${world().npcs.length} nhân vật của thế giới này. Gặp gỡ khi đến các địa điểm; cảm tình đạt 30 / 60 / 90 sẽ được đáp lễ.</div>` + (ids.length ? ids.map(row).join("") : `<div class="empty-box"><b>Chưa quen biết ai</b><p>Hãy đi lại trên bản đồ, vào tông môn, thôn trấn để gặp gỡ.</p></div>`);
  el.querySelectorAll("[data-rt1]").forEach(b => b.onclick = () => talkNpc(+b.dataset.rt1 || b.dataset.rt1));
  el.querySelectorAll("[data-ro]").forEach(b => b.onclick = () => { if (confirm("Ra tay đoạt bảo vật của người quen? Thất bại sẽ bị phản kích, thành công thì tình nghĩa đoạn tuyệt và nhiễm Ma Khí.")) extractFromNpc(+b.dataset.ro); });
  el.querySelectorAll("[data-rg]").forEach(b => b.onclick = () => giftNpc(+b.dataset.rg || b.dataset.rg));
  el.querySelectorAll("[data-rgo]").forEach(b => b.onclick = () => travelTo(+b.dataset.rgo));
}
