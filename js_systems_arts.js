// Luật trang bị, vứt đồ, Mastery, Ý Cảnh, thu hồn
function equipItem(id) {
  if (S.dead) return;
  const e = gearOf(id); if (!e || !S.gear.includes(id)) return;
  if (S.realm < e.realm) return log(`${e.name} (${e.grade}) cần cảnh giới ${REALMS[e.realm].name} mới dùng được.`, "bad");
  if (e.slot === "weapon" && PH().noWeapon) return log(`${PH().name} không dùng được vũ khí.`, "bad");
  const old = S.equip[e.slot]; S.gear.splice(S.gear.indexOf(id), 1); if (old) S.gear.push(old); S.equip[e.slot] = id;
  const raw = e.wt && masLv(e.wt) === 0;
  log(`Trang bị ${e.name}.${raw ? ` Chưa luyện ${WT(e.wt).name}: hiệu quả giảm 40% (tab Bách nghệ → Mastery).` : ""}`, raw ? "bad" : "good");
  save(); render();
}
function unequip(slot) {
  if (S.dead || !S.equip[slot]) return;
  S.gear.push(S.equip[slot]); S.equip[slot] = null; S.hp = Math.min(S.hp, maxHp());
  log("Đã tháo trang bị.", ""); save(); render();
}
function discardItems(keys) { // keys: "p:id:q" (đan) · "h:id" (thảo dược) · "g:id" (trang bị)
  let n = 0;
  keys.forEach(k => {
    const t = k[0], v = k.slice(2);
    if (t === "p" && S.bag[v]) { delete S.bag[v]; n++; }
    else if (t === "h" && S.herbs[v]) { delete S.herbs[v]; n++; }
    else if (t === "g" && S.gear.includes(v) && !(gearOf(v) || {}).organ) { S.gear.splice(S.gear.indexOf(v), 1); n++; }
  });
  if (n) log(`Vứt bỏ ${n} loại vật phẩm.`); save(); render();
}
function trainMas(wt) {
  const e = S.mas[wt], c = masCost(wt); if (S.dead || e.lv >= 4 || S.qi < c) return;
  S.qi -= c; const up = addMas(wt, 5);
  log(up || `Tập luyện ${WT(wt).name}: +5 điểm thông thạo (${e.xp}/${MAS_XP[e.lv] || "—"}).`, up ? "good" : ""); save(); render();
}
function upgradeYi(wt) {
  const lv = yiLv(wt), c = yiCost(wt); if (S.dead || lv >= YI_MAX || masLv(wt) < yiReq(wt) || S.qi < c) return;
  S.qi -= c; S.yi[wt] = lv + 1;
  log(`${WT(wt).yi} ${lv ? "tinh tiến lên" : "được lĩnh ngộ,"} cấp ${lv + 1}.`, "gold"); save(); render();
}
function collectSoul(m) { // gọi khi hạ gục địch
  if (!soulOn() || (S.hon || 0) >= soulCap()) return;
  S.hon = (S.hon || 0) + 1; log(`Thu một hồn từ ${m.name} (${S.hon}/${soulCap()}). Công +${pc(SOUL_ATK)}% mỗi hồn.`, "gold");
}
function refineSoul() {
  if (S.dead || !(S.hon > 0)) return;
  const q = Math.max(1, Math.floor(need() * 0.06)); S.hon--; gain(q);
  log(`Luyện hóa một hồn: +${q} linh khí.`, "gold"); save(); render();
}
