// Cửa sổ nổi (Túi đồ, Cửa tiệm, Bế quan): bật lên TRÊN tab đang mở, không bao giờ tự chuyển tab. Bấm ngoài hoặc ✕ để đóng.
const FLOAT = { kind: null };
function openFloat(kind) { FLOAT.kind = kind; renderFloat(); }
function closeFloat() { FLOAT.kind = null; BAG.sel = null; renderFloat(); }
function floatRetreat() {
  const gap = Math.max(0, need() - S.qi), left = Math.max(0, maxLife() - S.age), per = Math.max(1, Math.floor(retreatPerYear()));
  const recent = [...$("log").children].slice(0, 3).map(x => `<p class="${x.className}">${x.innerHTML}</p>`).join("");
  const html = `<div class="mini wide">${dateStr()} · Tuổi ${S.age}/${maxLife()} (còn ${left} năm) · Linh khí ${S.qi}/${need()}<br>Mỗi năm bế quan thu khoảng ${per} linh khí${gap ? ` · cần thêm ${gap} (≈ ${cultLabel(Math.ceil(gap / Math.max(1, per / 12)))})` : " · đã đủ để đột phá"}.${unfit(mainSk()) ? "<br><span style='color:var(--blood)'>Đang ép luyện tâm pháp vượt khả năng: bế quan lâu dễ Tẩu Hỏa Nhập Ma!</span>" : ""}</div>` +
    RETREAT_MONTHS.map(m => `<button data-rm="${m}" ${S.dead || busy() ? "disabled" : ""}>Bế quan ${m} tháng<small>≈ +${Math.floor(per / 12 * m)} linh khí</small></button>`).join("") + RETREAT_CHOICES.map(n => `<button data-rt="${n}" ${S.dead || busy() ? "disabled" : ""}>Bế quan ${n} năm<small>≈ +${per * n} linh khí${n >= left ? " · có thể tọa hóa!" : ""}</small></button>`).join("") +
    `<div class="cgo wide"><span>Tùy chọn</span><input id="rtc" type="number" min="1" inputmode="numeric" placeholder="số tháng"><button data-rmc="1" ${S.dead || busy() ? "disabled" : ""}>Bế quan</button></div><button data-rt="brk" class="go wide" ${S.dead || busy() || !gap ? "disabled" : ""}>Bế quan đến khi vừa đủ linh khí<small>Dừng đúng tháng đủ để đột phá, không dư · tối đa 100 năm hoặc hết thọ nguyên</small></button>` +
    (recent ? `<div class="mini wide">Vừa xảy ra:</div><div class="exlog wide">${recent}</div>` : "");
  return { title: "Bế quan", html, bind: el => { const goM = m => { if (m >= cultLeftMonths() && !confirm("Thời gian bế quan vượt thọ nguyên còn lại — có thể tọa hóa. Tiếp tục?")) return; cultivate(m, "retreat"); save(); render(); };
    el.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => goM(+b.dataset.rm));
    el.querySelectorAll("[data-rmc]").forEach(b => b.onclick = () => { const v = Math.floor(+(el.querySelector("#rtc") || {}).value); if (v >= 1) goM(v); });
    el.querySelectorAll("[data-rt]").forEach(b => b.onclick = () => {
    const v = b.dataset.rt; if (+v >= left && v !== "brk" && !confirm("Thời gian bế quan vượt thọ nguyên còn lại — có thể tọa hóa. Tiếp tục?")) return;
    v === "brk" ? retreatUntilBreak() : retreatYears(+v); save(); render();
  }); } };
}
function renderFloat() {
  const el = $("float"); if (!el) return;
  // bảng chi tiết vật phẩm của Túi đồ phải đóng theo khi cửa sổ đổi hoặc đóng
  if (IPOP.owner === "bag" && FLOAT.kind !== "bag") closeItemPop(true);
  if (!FLOAT.kind || !S.started) { el.hidden = true; el.innerHTML = ""; return; }
  const old = el.querySelector(".fl-body"), top = old ? old.scrollTop : 0;
  const B = { bag: floatBag, shop: floatShop, retreat: floatRetreat, pet: floatPet }[FLOAT.kind]();
  el.innerHTML = `<div class="fl-box"><div class="fl-head"><b>${B.title}</b><button class="fl-x" aria-label="Đóng">✕</button></div>${B.tabs || ""}<div class="fl-body">${B.html}</div></div>`;
  el.hidden = false; el.querySelector(".fl-x").onclick = closeFloat; el.onclick = e => { if (e.target === el) closeFloat(); };
  B.bind(el); const nb = el.querySelector(".fl-body"); if (nb) nb.scrollTop = top;
}
