// Đầu trang: bảng thông tin nhân vật (không còn hình nhân vật ngồi thiền)
const AURA = ["#9fb8ad", "#6fae9a", "#5aa0d8", "#d9b44a", "#b07ad9", "#e86a5a"]; // màu theo cảnh giới (giữ lại cho file khác dùng)
const TITLE_NAMES = { maDau: "Ma Đầu", wanted: "Bị truy sát" };
function sheetRows() {
  const t = f => { try { const v = f(); return v == null || v === "" ? "—" : v; } catch (e) { return "—"; } };
  const titles = Object.keys(S.titles || {}).filter(k => S.titles[k]).map(k => TITLE_NAMES[k] || k).join(", ");
  return [
    ["Chủng tộc", RACE().name, "race"],
    ["Giới tính", S.gender === "nu" ? "Nữ tu" : "Nam tu"],
    ["Xuất thân", t(() => O().name), "origin"],
    ["Linh căn", t(() => RT().name + (RT().hidden && S.awake ? " (Hỗn Độn đã thức tỉnh)" : "")), "root"],
    ["Thể chất", t(() => PH().name), "phys"],
    ["Cảnh giới", t(() => `${R().name} ${layerTxt()}${S.dead ? " · Đã tọa hóa" : ""}`)],
    ["Tuổi / Thọ nguyên", t(() => `${S.age} / ${maxLife()}`)],
    ["Công pháp chính", t(() => mainSk().name)],
    ["Hệ linh khí", t(() => elemName(S.elem)), "elem"],
    ["Quê quán", S.home],
    ["Tông môn", S.sectName ? `${S.sectName} · ${sectRank().name}` : "Chưa gia nhập"],
    ["Thời gian", dateStr()],
    ["Luân hồi", `Kiếp ${S.kiep || 1}${S.lh ? ` · Đạo Duyên cấp ${S.lh}/${DD_MAX_LV} (Thần Hồn +${S.lh}%)` : ""}`],
    ["Ma Khí", S.ma || 0],
    ["Đạo tâm", S.tam || 0],
    ["Đan Độc", `${S.toxin || 0}%`],
    ["Danh hiệu", titles],
  ].filter(r => r[1] != null && r[1] !== "").map(r => `<tr${r[2] ? ` class="dl" data-d="${r[2]}"` : ""}><th>${r[0]}</th><td>${r[1]}</td></tr>`).join("");
}
function renderHeader() {
  $("title").textContent = `${R().name} ${layerTxt()}${S.dead ? " · Đã tọa hóa" : ""} · ${S.age} tuổi · ${O().name}`;
  const rc = RACE();
  $("portrait").innerHTML = `<div class="race-card" data-d="race">${playerAvatar("npc-av lg")}<div><b>${rc.name}</b> · ${S.gender === "nu" ? "nữ tu" : "nam tu"}<br><small>${rc.perks}</small></div></div><table class="sheet">${sheetRows()}</table><div class="mini">Chạm vào Chủng tộc, Xuất thân, Linh căn, Thể chất, Hệ linh khí để xem hệ số cộng thêm.</div>`;
  $("portrait").querySelectorAll("[data-d]").forEach(tr => tr.onclick = () => showDetail(tr.dataset.d));
}
function showScene(group, name, text) { $("scene").hidden = false; $("scene").innerHTML = `${imgTag(group, name, "big")}<p>${text}</p>`; }
