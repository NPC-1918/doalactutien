// Bảng sự kiện lựa chọn A–F / Đạo Tâm Vấn Đáp (hiện khi S.pending có giá trị)
function renderChoice() {
  const el = $("choice"), c = pendingChoice();
  if (!c || S.dead) { el.hidden = true; el.innerHTML = ""; return; }
  el.hidden = false;
  el.innerHTML = `<h2>${c.title}</h2><p>${c.text}</p>` + c.opts.map((o, i) => {
    const q = optReq(o), note = [o.hint, q.text && `<span class="rq${q.ok ? " ok" : ""}">${q.text}</span>`].filter(Boolean).join(" · ");
    return `<button data-c="${i}" ${q.ok ? "" : "disabled"}><span class="ck">${CHOICE_KEYS[i]}</span>${o.text}${note ? `<small>${note}</small>` : ""}</button>`;
  }).join("");
  el.querySelectorAll("[data-c]").forEach(b => b.onclick = () => chooseOpt(+b.dataset.c));
}
