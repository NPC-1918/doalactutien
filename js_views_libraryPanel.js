// Tab TÀNG KINH CÁC (độc lập): học công pháp. Chỉ hiện công pháp phù hợp: cảnh giới ≤ hiện tại + 1; bí kíp hiếm chỉ hiện khi có tàn quyển; ma công chỉ hiện khi có Ma Khí
let LIBTAB = "main", LIBALL = false; // LIBALL: hiện cả công pháp khác hệ
const SRC_NAME = { common: "Phổ thông", sect: "Tông môn/Gia tộc", rare: "Bí kíp hiếm", demonic: "Ma công", art: "Công pháp tấn công" };
function libList() {
  return SKILLS.filter(k => k.src !== "art" && !S.skills[k.id] && (k.realm || 0) <= S.realm + 1 &&
    (k.src !== "rare" || S.scrolls.includes(k.id) || (k.realm || 0) <= S.realm && ngo() >= (k.ngo || 0) * 0.8) &&
    (k.src !== "demonic" || S.ma > 0 || maDao()) &&
    !(k.src === "sect" && !learnInfo(k).can && /^(Cần là|Chỉ xuất)/.test(learnInfo(k).text)) && (LIBALL || fitElem(k)));
}
function renderLibrary() {
  const el = $("library"); if (!el) return;
  const list = libList(), tabs = [["main", "Tâm pháp"], ["aux", "Chiêu thức"], ["study", "Nghiên cứu"]];
  const items = list.filter(k => k.kind === LIBTAB).sort((a, b) => (a.realm || 0) - (b.realm || 0) || (a.elem ?? -1) - (b.elem ?? -1));
  const card = k => { const L = learnInfo(k); return `<button data-sl="${k.id}" ${S.dead || !L.can ? "disabled" : ""}>${imgTag("skills", k.id)}${k.name}<small>${k.grade} · ${SRC_NAME[k.src]} · ${skillDesc(k)}<br>${L.text}</small></button>`; };
  let body;
  if (LIBTAB === "study") {
    const ok = inSect() && S.gong >= libCost() && !S.dead && !busy();
    body = `<div class="mini wide">${inSect() ? `Nghiên cứu điển tịch của ${S.sectName}: tốn ${libCost()} cống hiến, 1 năm, đổi lấy linh khí. Cống hiến: ${S.gong}.` : "Chỉ đệ tử tông môn mới được vào khu điển tịch nghiên cứu."}</div><button data-lib="1" class="wide" ${ok ? "" : "disabled"}>Nghiên cứu Tàng Kinh Các<small>${libCost()} cống hiến, 1 năm</small></button>`;
  } else body = items.length ? items.map(card).join("") : `<div class="mini wide">Chưa có công pháp nào phù hợp để học. Nâng cảnh giới, gia nhập tông môn hoặc tìm tàn quyển để mở thêm.</div>`;
  el.innerHTML = `<div class="mini wide">Linh thạch ${S.stone}${inSect() ? ` · Cống hiến ${S.gong}` : ""} · Ngộ Tính ${ngo()}. Công pháp đã học xem ở Tu hành → Công pháp.</div><div class="fl-tabs wide">${tabs.map(([k, n]) => `<button data-lt="${k}" class="${LIBTAB === k ? "on" : ""}">${n}</button>`).join("")}<button data-lall="1" class="${LIBALL ? "on" : ""}">${LIBALL ? "Mọi hệ" : "Hợp hệ ta"}</button></div>` + body;
  el.querySelectorAll("[data-lt]").forEach(b => b.onclick = () => { LIBTAB = b.dataset.lt; renderLibrary(); });
  el.querySelectorAll("[data-lall]").forEach(b => b.onclick = () => { LIBALL = !LIBALL; renderLibrary(); });
  el.querySelectorAll("[data-sl]").forEach(b => b.onclick = () => learnSkill(b.dataset.sl));
  el.querySelectorAll("[data-lib]").forEach(b => b.onclick = () => act("library"));
}
