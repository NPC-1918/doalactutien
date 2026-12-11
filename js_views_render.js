// Điều phối vẽ giao diện
function render() {
  if (S.started) { ensureExtra(); ensureWorld(); ensureArts(); ensurePets(); }
  const creating = !S.started;
  $("create").hidden = !creating;
  ["stats", "actions", "log"].forEach(i => $(i).hidden = creating);
  if (creating) {
    ["battle", "scene", "alchemy", "skills", "equip", "talisman", "array", "mastery", "choice", "sect", "library", "explore", "coords", "wevents", "relations", "settings", "updates", "logbar"].forEach(i => $(i).hidden = true);
    $("portrait").innerHTML = ""; $("title").textContent = "Khởi nguyên"; closeFloat(); document.body.classList.remove("in-battle"); renderCreate(); applyTabs(); return updateBg();
  }
  renderHeader(); renderStats(); renderActions(); renderChoice(); renderAlchemy(); renderSkills(); renderEquip(); renderTalisman(); renderArray(); renderMastery();
  renderSect(); renderLibrary(); renderExplore(); renderBattle(); renderCoords(); renderWevents(); renderRelations(); renderSettings(); renderUpdates(); applyTabs(); renderFloat(); updateBg(); checkStory();
}
