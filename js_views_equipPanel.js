// Tab con Trang bị (trong tab Tu hành): vũ khí, giáp trụ, pháp bảo đang mặc
const EQ = { sel: null };
function renderEquip() {
  const noW = PH().noWeapon;
  const entries = S.gear.map(id => { const g = gearOf(id); return { key: "g:" + id, raw: id, g, name: g.name, qty: 1, tier: g.realm, img: imgTag("equips", id, "gc-i") }; });
  if (EQ.sel && !entries.some(x => x.key === EQ.sel) && !wornEntries().some(w => w.key === EQ.sel && w.g)) EQ.sel = null;
  const sx = entries.find(x => x.key === EQ.sel), sw = wornEntries().find(w => w.key === EQ.sel && w.g);
  let det = `<div class="mini">Bấm một ô để xem rồi dùng nút.</div>`;
  if (sx) { const g = sx.g, dis = S.dead || busy() || S.realm < g.realm || (g.slot === "weapon" && noW);
    det = `<div class="gdet"><div class="gdet-i">${sx.img}</div><div class="gdet-t"><b>${g.name}</b><small>${g.grade} · ${SLOTS.find(s => s.id === g.slot).name}${S.realm < g.realm ? ` · cần ${REALMS[g.realm].name}` : ""}</small><small>${gearDesc(g)}</small></div></div><div class="gdet-b"><button class="go" data-eq="${sx.raw}" ${dis ? "disabled" : ""}>Trang bị</button></div>`; }
  else if (sw) { const g = sw.g, warn = g.wt && masLv(g.wt) === 0 ? `<small style="color:var(--blood)">Chưa luyện ${WT(g.wt).name}: hiệu quả ×${MASLV[0].eff}</small>` : "";
    det = `<div class="gdet"><div class="gdet-i">${sw.img}</div><div class="gdet-t"><b>${g.name}</b><small>${g.grade} · ${sw.slot.name} · đang mặc</small><small>${gearDesc(g)}${g.hon ? ` · hồn ${S.hon || 0}/${soulCap()}` : ""}</small>${warn}${sw.slot.any ? `<small style="color:var(--blood)">Ô điều khiển phụ: chỉ phát huy ${Math.round(CTL_W * 100)}% công / khí huyết / giảm sát thương</small>` : ""}</div></div><div class="gdet-b"><button class="go" data-un="${sw.slot.id}" ${S.dead ? "disabled" : ""}>Tháo xuống</button></div>`; }
  $("equip").innerHTML = `<h3 class="sk-h">Trang bị đang mặc</h3><div class="wide">${wornHtml(EQ.sel)}</div>` +
    `<h3 class="sk-h">Trang bị trong túi · ${entries.length}</h3>` + (entries.length ? `<div class="wide">${gridHtml(entries, EQ.sel, 14)}</div>` : `<div class="mini wide">Không có. Chỉ hiện trang bị ngươi đang sở hữu — mua ở cửa tiệm (Lịch luyện → Khám phá → Vào phố).</div>`) +
    `<div class="wide gdetail">${det}</div>`;
  $("equip").querySelectorAll("[data-gk]").forEach(b => b.onclick = () => { EQ.sel = EQ.sel === b.dataset.gk ? null : b.dataset.gk; renderEquip(); });
  $("equip").querySelectorAll("[data-un]").forEach(el => el.onclick = () => { EQ.sel = null; unequip(el.dataset.un); });
  $("equip").querySelectorAll("[data-eq]").forEach(el => el.onclick = () => { EQ.sel = null; equipItem(el.dataset.eq); });
}
