// Điều phối vẽ giao diện
function render() {
  if (S.started) { ensureExtra(); ensureWorld(); ensureArts(); }
  const creating = !S.started;
  $("create").hidden = !creating;
  ["stats", "actions", "log"].forEach(i => $(i).hidden = creating);
  if (creating) { $("scene").hidden = true; $("shop").hidden = true; $("alchemy").hidden = true; $("bag").hidden = true; $("skills").hidden = true; $("equip").hidden = true; $("talisman").hidden = true; $("array").hidden = true; $("mastery").hidden = true; $("choice").hidden = true; $("portrait").innerHTML = ""; $("title").textContent = "Khởi nguyên"; renderCreate(); applyTabs(); return updateBg(); }
  renderHeader(); renderStats(); renderActions(); renderChoice(); renderShop(); renderBag(); renderAlchemy(); renderSkills(); renderEquip(); renderTalisman(); renderArray(); renderMastery(); applyTabs(); updateBg();
}
