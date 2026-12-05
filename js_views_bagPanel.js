// Túi đan dược
function renderBag() {
  const keys = Object.keys(S.bag).filter(k => S.bag[k] > 0);
  $("bag").innerHTML = `<div class="mini" style="grid-column:1/-1">Đan Độc ${S.toxin}%${S.toxin > 50 ? " — đan yếu một nửa" : ""}${S.toxin >= 100 ? " — cấm dùng đan!" : ""}</div>` +
    (keys.length ? keys.map(k => { const [id, q] = k.split(":"), p = pillOf(id);
      return `<button data-use="${k}" ${S.dead || S.toxin >= 100 ? "disabled" : ""}>${imgTag("pills", id)}${p.name} ×${S.bag[k]}<small>${QUAL[+q].name} · ${p.group} · +${Math.round(QUAL[+q].tox * px("toxMul"))} Đan Độc</small></button>`; }).join("")
    : `<div class="mini" style="grid-column:1/-1">Túi trống. Mua đan ở Tiệm hoặc tự luyện.</div>`);
  document.querySelectorAll("[data-use]").forEach(el => el.onclick = () => usePill(el.dataset.use));
}
