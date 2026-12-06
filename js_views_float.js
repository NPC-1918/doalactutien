// Cửa sổ nổi (Túi đồ, Cửa tiệm, Bế quan): bật lên TRÊN tab đang mở, không bao giờ tự chuyển tab. Bấm ngoài hoặc ✕ để đóng.
const FLOAT = { kind: null };
function openFloat(kind) { FLOAT.kind = kind; renderFloat(); }
function closeFloat() { FLOAT.kind = null; renderFloat(); }
function floatRetreat() {
  const gap = Math.max(0, need() - S.qi), left = Math.max(0, maxLife() - S.age), per = Math.max(1, Math.floor(retreatPerYear()));
  const recent = [...$("log").children].slice(0, 3).map(x => `<p class="${x.className}">${x.innerHTML}</p>`).join("");
  const html = `<div class="mini wide">${dateStr()} · Tuổi ${S.age}/${maxLife()} (còn ${left} năm) · Linh khí ${S.qi}/${need()}<br>Mỗi năm bế quan thu khoảng ${per} linh khí${gap ? ` · cần thêm ${gap} (≈ ${Math.ceil(gap / per)} năm)` : " · đã đủ để đột phá"}.${unfit(mainSk()) ? "<br><span style='color:var(--blood)'>Đang ép luyện tâm pháp vượt khả năng: bế quan lâu dễ Tẩu Hỏa Nhập Ma!</span>" : ""}</div>` +
    RETREAT_CHOICES.map(n => `<button data-rt="${n}" ${S.dead || busy() ? "disabled" : ""}>Bế quan ${n} năm<small>≈ +${per * n} linh khí${n >= left ? " · có thể tọa hóa!" : ""}</small></button>`).join("") +
    `<button data-rt="brk" class="go wide" ${S.dead || busy() || !gap ? "disabled" : ""}>Bế quan đến khi đủ linh khí<small>Tối đa 100 năm hoặc hết thọ nguyên</small></button>` +
    (recent ? `<div class="mini wide">Vừa xảy ra:</div><div class="exlog wide">${recent}</div>` : "");
  return { title: "Bế quan", html, bind: el => el.querySelectorAll("[data-rt]").forEach(b => b.onclick = () => {
    const v = b.dataset.rt; if (+v >= left && v !== "brk" && !confirm("Thời gian bế quan vượt thọ nguyên còn lại — có thể tọa hóa. Tiếp tục?")) return;
    v === "brk" ? retreatUntilBreak() : retreatYears(+v); save(); render();
  }) };
}
function renderFloat() {
  const el = $("float"); if (!el) return;
  if (!FLOAT.kind || !S.started) { el.hidden = true; el.innerHTML = ""; return; }
  const old = el.querySelector(".fl-body"), top = old ? old.scrollTop : 0;
  const B = { bag: floatBag, shop: floatShop, retreat: floatRetreat }[FLOAT.kind]();
  el.innerHTML = `<div class="fl-box"><div class="fl-head"><b>${B.title}</b><button class="fl-x" aria-label="Đóng">✕</button></div>${B.tabs || ""}<div class="fl-body">${B.html}</div></div>`;
  el.hidden = false; el.querySelector(".fl-x").onclick = closeFloat; el.onclick = e => { if (e.target === el) closeFloat(); };
  B.bind(el); const nb = el.querySelector(".fl-body"); if (nb) nb.scrollTop = top;
}
