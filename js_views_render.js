// Điều phối vẽ giao diện
function render() {
  const creating = !S.started;
  $("create").hidden = !creating;
  ["stats", "actions", "log"].forEach(i => $(i).hidden = creating);
  if (creating) { $("scene").hidden = true; $("shop").hidden = true; $("alchemy").hidden = true; $("bag").hidden = true; $("skills").hidden = true; $("portrait").innerHTML = ""; $("title").textContent = "Khởi nguyên"; return renderCreate(); }
  renderHeader(); renderStats(); renderActions(); renderShop(); renderBag(); renderAlchemy(); renderSkills();
}
