// Cửa sổ NGỰ LINH (nút 靈 trên thanh trên): Tùy thân · Tất cả · Ấp · Luyện. Mỗi thú có tab con Thông tin · Dưỡng · Tấn giai · Công pháp.
// Muốn thêm tab con: thêm vào PET_SUB; tab lớn: thêm vào mảng tabs trong floatPet() rồi viết hàm vẽ tương ứng trong petSubHtml / petTopHtml. Thanh tab tự cuộn ngang nên thêm bao nhiêu cũng không vỡ khung.
const PETUI = { top: "carry", sel: null, sub: "info", donor: null };
const PET_SUB = [["info", "Thông tin"], ["feed", "Dưỡng"], ["adv", "Tấn giai"], ["art", "Công pháp"]];
const fmtN = n => Math.floor(n).toLocaleString("vi-VN");
const petChip = p => `<button class="pet-chip ${PETUI.sel === p.id ? "on" : ""} ${S.pets.active === p.id ? "act" : ""}" data-psel="${p.id}"><span class="pg e${p.elem}">${p.glyph}</span><small>${p.kind === "linh" ? "Linh thú" : "Ngự thú"}</small><b>${p.name}</b>${S.pets.active === p.id ? "<i>♥</i>" : ""}</button>`;
const petBar = (v, m, cls = "") => `<div class="pet-bar ${cls}"><i style="width:${Math.max(0, Math.min(100, m > 0 ? v / m * 100 : 0))}%"></i></div>`;
function petInfoHtml(p) {
  const need = petXpNeed(p), full = p.lv >= 3 && p.xp >= need;
  return `<div class="pet-card"><span class="pg big e${p.elem}">${p.glyph}</span><div class="pet-kv">
    <div><span>Loại</span><b>${petDesc(p)}</b></div><div><span>Giai</span><b class="rd">${petGiaiTxt(p)}</b></div>
    <div><span>Huyết mạch</span><b class="bl">${PET_BLOOD[p.b].n} ${p.b + 1}/${p.bm + 1}</b></div><div><span>Hệ</span><b>${petElemTxt(p)}</b></div>
    <div><span>Ngự lực</span><b>${petCost(p)} / ${petCap()}</b></div></div></div>
    <div class="pet-grid"><div><span>Khí huyết</span><b>${fmtN(petHp(p))}</b></div><div><span>Linh lực</span><b>${petMp(p)}</b></div><div><span>Pháp lực</span><b>${fmtN(petMagic(p))}</b></div><div><span>Thân pháp</span><b>${petThan(p)}</b></div><div><span>Công</span><b>${fmtN(petAtk(p))}</b></div><div><span>Chiêu</span><b>${p.sk.length}/${petSlots(p)}</b></div></div>
    <h5>Tu vi <small>${fmtN(p.xp)} / ${fmtN(need)}${full ? " · đã đầy" : ""}</small></h5>${petBar(p.xp, need, "xp")}
    <h5>Nâng huyết mạch</h5><div class="pet-note">${p.b >= p.bm ? "Đã tới huyết mạch cao nhất của loài này." : `Thử nâng lên ${PET_BLOOD[p.b + 1].n}: ${fmtN(petBloodCost(p))} linh thạch · thành công ${Math.round(petBloodRate(p) * 100)}%`}</div>
    ${p.b < p.bm ? `<button class="pet-btn" data-pa="blood" ${S.stone < petBloodCost(p) ? "disabled" : ""}>Nâng huyết mạch</button>` : ""}
    <h5>Chiêu <small>${p.sk.length}/${petSlots(p)}</small></h5>` + p.sk.map(petSkill).filter(Boolean).map(s => `<div class="pet-sk"><b>${s.name}</b><small>${s.elem == null ? "Công" : "Công · " + elemName(s.elem)} · ${Math.max(1, Math.floor(petMp(p) * s.mp))} linh lực · hồi ${s.cd} lượt · ×${s.mult} · ${TGT_NAME[s.tgt]}</small></div>`).join("");
}
function petFeedHtml(p) {
  const need = petXpNeed(p), full = p.lv >= 3 && p.xp >= need, others = S.pets.list.filter(x => x.id !== p.id);
  return `<div class="pet-note">Tu vi ${fmtN(p.xp)} / ${fmtN(need)}. Thú mang theo tự tu luyện theo năm tháng trôi qua và nhận thêm tu vi sau mỗi trận thắng.</div>
    <button class="pet-btn" data-pa="feed" ${S.stone < petFeedCost(p) || full ? "disabled" : ""}>Bồi dưỡng<small>${fmtN(petFeedCost(p))} linh thạch · +20% tu vi kỳ này</small></button>
    <h5>Luyện hóa <small>hiến một thú khác lấy tu vi</small></h5>` + (others.length ? others.map(o => `<div class="mrow"><div>${o.name}<small>${petGiaiTxt(o)} · ${PET_BLOOD[o.b].n}</small></div><div class="mbt"><button data-pfuse="${o.id}" ${full ? "disabled" : ""}>Luyện hóa</button></div></div>`).join("") : `<div class="pet-note">Không còn thú nào khác.</div>`);
}
function petAdvHtml(p) {
  const need = petXpNeed(p), ok = p.g < 9 && p.lv >= 3 && p.xp >= need;
  return `<div class="pet-note">${p.g >= 9 ? "Đã tới Thập giai, không thể tấn giai thêm." : ok ? `Đủ tu vi. Tấn giai lên ${PET_GIAI[p.g + 1]}: ${fmtN(petAdvCost(p))} linh thạch · thành công ${Math.round(petAdvRate(p) * 100)}% (thất bại hao nửa tu vi).` : `Cần ${PET_LV[2]} và đầy tu vi (${fmtN(p.xp)} / ${fmtN(need)}) mới tấn giai được.`}</div>
    <button class="pet-btn go" data-pa="adv" ${ok && S.stone >= petAdvCost(p) ? "" : "disabled"}>Tấn giai</button>`;
}
function petArtHtml(p) {
  const list = PET_SKILLS.filter(s => s.from !== "base" && (!s.only || s.only === p.sp) && !p.sk.includes(s.id));
  return `<div class="pet-note">Chiêu thú học từ <b>sách công pháp ngự thú</b>. Mỗi thú giữ tối đa ${petSlots(p)} chiêu (tăng theo giai / huyết mạch). Thú ra đòn tự động sau mỗi lượt của ngươi.</div>
    <h5>Chiêu đã biết</h5>` + p.sk.map(petSkill).filter(Boolean).map(s => `<div class="mrow"><div>${s.name}<small>×${s.mult} · ${s.elem == null ? "theo hệ thú" : elemName(s.elem)} · ${TGT_NAME[s.tgt]}</small></div><div class="mbt">${s.id === "cao-xe" ? "" : `<button data-pforget="${s.id}">Quên</button>`}</div></div>`).join("") +
    `<h5>Sách chiêu có thể học</h5>` + (list.length ? list.map(s => { const no = p.g < s.g ? `cần ${PET_GIAI[s.g]}` : p.sk.length >= petSlots(p) ? "hết chỗ" : S.stone < s.price ? "thiếu linh thạch" : ""; return `<div class="mrow"><div>${s.name}<small>${PET_GIAI[s.g]} · ×${s.mult} · ${s.elem == null ? "theo hệ thú" : elemName(s.elem)} · ${TGT_NAME[s.tgt]} · ${fmtN(s.price)} linh thạch${no ? " · " + no : ""}</small></div><div class="mbt"><button data-plearn="${s.id}" ${no ? "disabled" : ""}>Học</button></div></div>`; }).join("") : `<div class="pet-note">Không còn sách nào phù hợp.</div>`);
}
function petCookHtml() { // tab lớn Ấp · Luyện
  const o = S.petOffer, nx = PET_ART[petArt() + 1];
  const offer = o ? `<div class="pet-offer"><b>${o.name}</b> vừa bại trận, còn sức thuần phục.<br><small>${PET_GIAI[o.g]} · thành công ${Math.round(petTameRate(o.g) * 100)}% · tốn ${fmtN(petTameCost(o.g))} linh thạch</small><button class="pet-btn go" data-pa="tame" ${S.stone < petTameCost(o.g) || S.battle ? "disabled" : ""}>Thuần phục</button></div>` : `<div class="pet-note">Hạ gục yêu thú rồi quay lại đây để thuần phục (chỉ kẻ vừa hạ gần nhất).</div>`;
  const eggs = S.pets.eggs.length ? S.pets.eggs.map((e, i) => { const l = PET_LINH.find(x => x.id === e.sp); return `<div class="mrow"><div>Linh thú đản · ${PET_GIAI[e.g]}<small>${e.on ? `Đang ấp, còn ~${Math.max(0, Math.ceil(e.left))} năm` : `Ấp tốn ${fmtN(200 * (e.g + 1))} linh thạch, ${Math.ceil(e.left)} năm`}${l ? "" : ""}</small></div><div class="mbt"><button data-pegg="${i}" ${e.on || S.stone < 200 * (e.g + 1) ? "disabled" : ""}>${e.on ? "Đang ấp" : "Ấp"}</button></div></div>`; }).join("") : `<div class="pet-note">Chưa có trứng. Thắng trận có cơ hội nhặt Linh thú đản (nở ra Thanh Long, Huyền Vũ, Chu Tước...).</div>`;
  return `<h5>Thuần phục</h5>${offer}<h5>Ấp trứng <small>nở theo năm tháng trôi qua</small></h5>${eggs}
    <h5>Công pháp ngự thú</h5><div class="mrow"><div>${PET_ART[petArt()].n}<small>Ngự lực +${PET_ART_ARM * petArt()} · thuần phục +${Math.round(PET_ART_TAME * petArt() * 100)}% · công thú +${Math.round(PET_ART_DMG * petArt() * 100)}%</small></div><div class="mbt">${nx ? `<button data-pa="art" ${S.stone < nx.cost || S.realm < nx.realm ? "disabled" : ""}>Luyện<small>${fmtN(nx.cost)}</small></button>` : ""}</div></div>
    ${nx ? `<div class="pet-note">Cấp kế: ${nx.n} · cần ${REALMS[nx.realm].name} · ${fmtN(nx.cost)} linh thạch.</div>` : ""}`;
}
function floatPet() {
  ensurePets(); const P = S.pets, carry = P.list.filter(p => p.carry), all = P.list, list = PETUI.top === "carry" ? carry : all;
  if (PETUI.top !== "cook" && !list.find(p => p.id === PETUI.sel)) PETUI.sel = list[0] ? list[0].id : null;
  const p = petOf(PETUI.sel), tabs = [["carry", `Tùy thân <em>${carry.length}</em>`], ["all", `Tất cả <em>${all.length}</em>`], ["cook", "Ấp · Luyện"]];
  const tabHtml = `<div class="fl-tabs pet-top">${tabs.map(([k, n]) => `<button data-ptop="${k}" class="${PETUI.top === k ? "on" : ""}">${n}</button>`).join("")}</div>`;
  let body;
  if (PETUI.top === "cook") body = petCookHtml();
  else {
    const head = `<div class="pet-head"><div class="pet-nl"><small>NGỰ LỰC</small><b>${petUsed()}/${petCap()}</b></div><div class="pet-chips">${list.length ? list.map(petChip).join("") : `<span class="pet-note">Chưa có thú${PETUI.top === "carry" ? " tùy thân" : ""}.</span>`}</div></div>`;
    const subs = p ? `<div class="fl-tabs pet-sub">${PET_SUB.map(([k, n]) => `<button data-psub="${k}" class="${PETUI.sub === k ? "on" : ""}">${n}</button>`).join("")}</div>` : "";
    const inner = p ? { info: petInfoHtml, feed: petFeedHtml, adv: petAdvHtml, art: petArtHtml }[PETUI.sub](p) : "";
    const foot = p ? `<div class="pet-foot"><button data-pa="act" ${p.carry ? "" : "disabled"}>${P.active === p.id ? "Nghỉ chiến" : "Xuất chiến"}</button><button data-pa="carry">${p.carry ? "Thu về" : "Mang theo"}</button><button data-pa="release" class="warn">Thả</button></div>` : "";
    body = head + subs + `<div class="pet-main">${inner}</div>` + foot;
  }
  const html = `<div class="pet">${body}</div>`;
  return { title: "Ngự linh", tabs: tabHtml, html, bind: el => {
    const re = () => renderFloat();
    el.querySelectorAll("[data-ptop]").forEach(b => b.onclick = () => { PETUI.top = b.dataset.ptop; PETUI.sel = null; re(); });
    el.querySelectorAll("[data-psel]").forEach(b => b.onclick = () => { PETUI.sel = +b.dataset.psel; re(); });
    el.querySelectorAll("[data-psub]").forEach(b => b.onclick = () => { PETUI.sub = b.dataset.psub; re(); });
    el.querySelectorAll("[data-pfuse]").forEach(b => b.onclick = () => petFuse(PETUI.sel, +b.dataset.pfuse));
    el.querySelectorAll("[data-pforget]").forEach(b => b.onclick = () => petForget(PETUI.sel, b.dataset.pforget));
    el.querySelectorAll("[data-plearn]").forEach(b => b.onclick = () => petLearn(PETUI.sel, b.dataset.plearn));
    el.querySelectorAll("[data-pegg]").forEach(b => b.onclick = () => petIncubate(+b.dataset.pegg));
    el.querySelectorAll("[data-pa]").forEach(b => b.onclick = () => {
      const a = b.dataset.pa, id = PETUI.sel;
      if (a === "tame") return petTame(); if (a === "art") return petArtUp();
      if (a === "feed") return petFeed(id); if (a === "adv") return petAdvance(id); if (a === "blood") return petBloodUp(id);
      if (a === "act") return petSetActive(id); if (a === "carry") { const q = petOf(id); return petSetCarry(id, !q.carry); }
      if (a === "release") { const q = petOf(id); if (q && confirm(`Thả ${q.name}? Không thể lấy lại.`)) petRelease(id); }
    });
  } };
}
