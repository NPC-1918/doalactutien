// Giao diện giao chiến hội đồng (v6.1): màn hình toàn màn hình #battle — thanh thứ tự (ta + tối đa 3 địch), thẻ địch, cảnh chiến đấu, thẻ nhân vật, thẻ chiêu, Kết lượt.
// Luật: js_systems_combat.js · ảnh cảnh chiến đấu: bảng BATTLE_ART trong data_battle.js · kiểu dáng: css_battle.css
function focusBattle() { TAB = "map"; SUBI.map = 0; closeFloatQuiet(); }
function closeFloatQuiet() { if (typeof FLOAT !== "undefined" && (FLOAT.kind === "retreat" || FLOAT.kind === "shop")) FLOAT.kind = null; }

// ---- ảnh: thử lần lượt các tên file trong BATTLE_ART; thiếu hết thì vẽ chữ Hán mờ ----
const BT_BAD = new Set(); // file đã báo lỗi (khỏi tải lại mỗi lần vẽ)
const ELEM_COL = ["#9aa3ad", "#5f9a52", "#b08e4e", "#4f86b8", "#cf5a36", "#8f63c9", "#3aa59b", "#7fbfe0", "#d9b53f", "#4b3a63"]; // theo thứ tự ELEMS: Kim Mộc Thổ Thủy Hỏa Lôi Phong Băng Quang Ám
const btUrls = (list, ctx) => list.map(t => { let ok = true; const u = t.replace(/\{(\w+)\}/g, (_, k) => { const v = ctx[k]; if (!v) ok = false; return v || ""; }); return ok ? u : null; }).filter(u => u && !BT_BAD.has(u));
function btArt(list, ctx, cls, glyph) {
  const u = btUrls(list, ctx);
  if (!u.length) return `<span class="bt-glyph ${cls}">${glyph}</span>`;
  return `<img class="${cls}" src="${u[0]}" data-fb="${u.slice(1).join("|")}" data-gl="${glyph}" alt="" draggable="false" onerror="btArtFail(this)">`;
}
function btArtFail(img) {
  BT_BAD.add(img.getAttribute("src"));
  const rest = (img.dataset.fb || "").split("|").filter(Boolean);
  if (rest.length) { img.dataset.fb = rest.slice(1).join("|"); img.src = rest[0]; return; }
  const g = document.createElement("span"); g.className = "bt-glyph " + img.className; g.textContent = img.dataset.gl; img.replaceWith(g);
}
// Kẻ địch là NPC: giới tính + tộc cố định theo tên (nhóm chinhNu = nữ, chinhNam = nam, nhóm ma hay là Ma tộc)
function foeNpcInfo(nm) {
  const grp = NPC_GRP[nm] || Object.keys(NPC_NAMES).find(g => NPC_NAMES[g].includes(nm)) || "pham";
  let h = 7; for (const ch of nm) h = (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0;
  const u = (h % 1000) / 1000, u2 = ((h >>> 10) % 1000) / 1000;
  const female = grp === "chinhNu" ? true : grp === "chinhNam" ? false : u < 0.5;
  let race = grp === "ma" && u2 < 0.6 ? RACE_BY("ma") : null;
  if (!race) { let t = ((h >>> 5) % 1000) / 1000 * RACES.reduce((s, r) => s + r.w, 0); race = RACES.find(r => (t -= r.w) < 0) || RACES[0]; }
  return { g: female ? "nu" : "nam", race };
}
const btFoeCtx = f => { const c = { name: slug(f.m.name), base: f.m.base ? slug(f.m.base) : "" }; if (f.m.npc) { const i = foeNpcInfo(f.m.npc); c.npc = `${i.g}_${i.race.id}`; } return c; };
const btMeCtx = () => ({ g: S.gender === "nu" ? "nu" : "nam", race: RACE().id, gn: RACE().id === "nhan" ? (S.gender === "nu" ? "nu" : "nam") : "", realm: slug(R().name) });
const foeGlyph = f => (f.m.hodao ? "道" : f.m.npc ? foeNpcInfo(f.m.npc).race.glyph : "妖");
const foeType = f => (f.m.hodao ? "Hộ Đạo" : f.m.npc ? "Nhân" : "Yêu");
const foeRank = f => {
  const m = f.m, r = m.hodao ? 9 : m.realm != null ? m.realm : m.minRealm || 0;
  if (m.hodao) return "Độ Kiếp kỳ · tầng 999";
  if (!canSense(r)) return "??? (vượt tầm Thần Thức)";
  return `${r === 0 ? "Vô giai" : REALMS[r].name} ${["sơ kỳ", "trung kỳ", "hậu kỳ"][Math.min(2, Math.floor((S.layer - 1) / Math.max(1, R().layers) * 3))]}`;
};
const elemChip = e => (e == null || e < 0 ? `<span class="el" style="--ec:#b9b2a2"></span>Vô hệ` : `<span class="el" style="--ec:${ELEM_COL[e] || "#999"}"></span>${elemName(e)}`);
const btPct = (a, c) => Math.max(0, Math.min(100, c > 0 ? a / c * 100 : 0));
const btName = () => S.name || (S.gender === "nu" ? "Nữ tu" : "Nam tu");

function btPops(b, who) { // số sát thương nổi (so le nhau 0,28s)
  return b.hits.filter(h => h.who === who).map((h, i) => `<i class="pop ${h.cls}" style="animation-delay:${(i * 0.28).toFixed(2)}s">−${bFmt(h.d)}</i>`).join("");
}
function foeStatus(b, f) {
  return [f.stun > 0 ? "Choáng" : "", f.burn > 0 ? `Thiêu đốt ${f.burn}` : "", f.charge ? "⚠ Đang tụ lực — sắp tung đòn nặng" : ""].filter(Boolean).map(t => `<span class="chip${t[0] === "⚠" ? " warn" : ""}">${t}</span>`).join("");
}
function meStatus(b) {
  const B = b.B;
  return [b.defend ? "Thủ thế" : "", B.shield > 0 ? `Hộ thể ${B.shield}` : "", B.rage > 1 ? "Bí thuật" : "", B.mindLeft > 0 ? `Ngưng thần ${B.mindLeft}` : ""].filter(Boolean).map(t => `<span class="chip good">${t}</span>`).join("");
}

function battleCardHtml(c) {
  const k = c.sk, ic = k && k.ico != null ? imgTag("skills", k.id, "ico") : `<b class="gl">${c.glyph || { atk: "攻", def: "守", mind: "神" }[c.sub] || "技"}</b>`;
  const dmg = c.sub === "atk" ? `<span class="d">${bFmt(c.dmg)} sát thương</span>` : `<span class="d">${c.info || ""}</span>`;
  const mp = c.cost ? ` · <span class="m">${bFmt1(c.cost)} linh lực</span>` : "", tg = c.sub === "atk" && c.tgt && c.tgt !== "one" ? ` · <em class="tg">${TGT_NAME[c.tgt]}</em>` : "";
  const why = !c.ok && c.why ? `<span class="why">${c.why}</span>` : "";
  return `<button class="bt-sk ${c.sub}${c.used ? " used" : ""}${c.ok ? "" : " off"}" data-card="${c.id}" ${c.ok ? "" : "disabled"}><span class="ic">${ic}</span><span class="tx"><b>${c.name}</b><small>${dmg}${mp}${tg}</small>${why}</span></button>`;
}

function battleHtml(b) {
  const foes = b.foes, sel = selFoe(b) || foes[0], B = b.B, mx = maxHp(), mpMax = maxMp(), n = foes.length;
  const meCtx = btMeCtx(), kind = (typeof here === "function" && S.pos != null && here()) ? here().kind : "";
  const bgs = btUrls(BATTLE_ART.bg, { kind }).map(u => `url('${u}')`).concat("var(--fb)").join(",");
  const meArt = btArt(BATTLE_ART.player, meCtx, "bt-art", RACE().glyph);
  const turn = foes.map(f => `<button class="bt-tu foe${f === sel ? " sel" : ""}${f.dead ? " dead" : ""}" data-sel="${f.idx}" ${f.dead ? "disabled" : ""} aria-label="${foeLabel(b, f)}"><span class="n">${f.idx + 1}</span><span class="pt">${btArt(BATTLE_ART.foe, btFoeCtx(f), "bt-art", foeGlyph(f))}</span><span class="ub"><i style="width:${btPct(f.hp, f.hp0)}%"></i></span></button>`).join("");
  const fig = foes.map(f => `<div class="f${f === sel ? " sel" : ""}${f.dead ? " dead" : ""}${b.hits.some(h => h.who === f.idx) ? " hit" : ""}" data-sel="${f.idx}">${btArt(BATTLE_ART.foe, btFoeCtx(f), "bt-art", foeGlyph(f))}${btPops(b, f.idx)}</div>`).join("");
  const pct = Math.ceil(btPct(sel.hp, sel.hp0)), pcol = pct > 50 ? "#2f7a4a" : pct > 25 ? "#8a6420" : "#a32d27";
  const cards = battleCards(b).map(battleCardHtml).join("");
  const last = b.lines.length ? b.lines[b.lines.length - 1] : "";
  return `<div class="bt-panel" style="--blend:${BATTLE_ART.blend || "normal"}">
    <div class="bt-turns"><button class="bt-tu me" data-info="me" aria-label="Bản thân"><span class="n">1</span><span class="pt">${btArt(BATTLE_ART.player, meCtx, "bt-art", RACE().glyph)}</span><span class="ub"><i style="width:${btPct(S.hp, mx)}%"></i></span></button><span class="bt-sep"></span><div class="bt-tfoes">${turn}</div></div>
    <div class="bt-card foe"><div class="bt-ct"><b class="rk">${foeRank(sel)}</b><span class="ty">${foeType(sel)} · ${elemChip(sel.m.elem)}</span><button class="bt-i" data-info="foe" aria-label="Chi tiết kẻ địch">i</button></div>
      <div class="bt-nm">${foeLabel(b, sel).replace(/ (\d)$/, "")}${sel.m.npc ? ` <small>${sel.m.npc}</small>` : ""}</div>
      <div class="bt-row"><label>Khí huyết</label><div class="bt-bar foe"><i style="width:${btPct(sel.hp, sel.hp0)}%"></i></div><b class="v" style="color:${pcol}">${pct}%</b></div>
      <div class="bt-st">${foeStatus(b, sel)}</div></div>
    <div class="bt-scene" style="background-image:${bgs}"><div class="bt-rd">Hiệp ${b.round}</div>
      <div class="bt-fig me${b.hits.some(h => h.who === "me") ? " hit" : ""}">${meArt}${btPops(b, "me")}</div><div class="bt-foes n${n}">${fig}</div>${last ? `<div class="bt-cap">${last}</div>` : ""}</div>
    <div class="bt-card me"><div class="bt-ct"><b class="rk g">${R().name} ${layerTxt()}</b><button class="bt-i" data-info="me" aria-label="Chi tiết bản thân">i</button></div>
      <div class="bt-nm">${btName()}</div>
      <div class="bt-row"><label>Khí huyết</label><div class="bt-bar hp"><i style="width:${btPct(S.hp, mx)}%"></i></div><b class="v g">${bFmt(S.hp)} / ${bFmt(mx)}</b></div>
      <div class="bt-row"><label>Linh lực</label><div class="bt-bar mp"><i style="width:${btPct(B.mp, mpMax)}%"></i></div><b class="v m">${bFmt1(B.mp)} / ${bFmt1(mpMax)} · +${bFmt1(mpMax * BT_CFG.MP_REGEN)}/lượt</b></div>
      ${b.soul0 > 0 ? `<div class="bt-row"><label>Thần Hồn</label><div class="bt-bar soul"><i style="width:${btPct(b.soul, b.soul0)}%"></i></div><b class="v s">${bFmt(b.soul)} / ${bFmt(b.soul0)}</b></div>` : ""}
      <div class="bt-st">${meStatus(b)}</div></div>
    <div class="bt-cards">${cards}</div>
    <div class="bt-acts"><button data-bact="log">Nhật ký</button><button data-bact="bag" class="${hasHpPill() ? "" : "dash"}" ${hasHpPill() ? "" : "disabled"}>Túi</button><button data-bact="blood" class="${canBurn(b) ? "" : "dash"}" ${canBurn(b) ? "" : "disabled"} title="Hy sinh khí huyết để tăng sát thương (cần bí thuật)">Thiêu đốt</button><button data-bact="flee">Thoát thân</button></div>
    <div class="bt-acts2"><button data-bact="auto" class="auto"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="currentColor"/></svg> Tự</button><button data-bact="end" class="end">Kết lượt</button></div></div>`;
}

function battleResultHtml(r) {
  const t = r.win === true ? "Đại thắng" : r.win === false ? "Bại trận" : "Thoát thân";
  return `<div class="bt-panel bt-res"><div class="bt-card ${r.win === true ? "me" : "foe"}"><div class="bt-nm big">${t}</div><div class="mini">${r.names} · ${r.round} hiệp</div>
    <div class="bt-log">${r.lines.map(l => `<p>${l}</p>`).join("")}</div></div><div class="bt-acts2 one"><button data-bact="done" class="end">Tiếp tục</button></div></div>`;
}

function battleInfo(kind) {
  const b = S.battle; if (!b) return;
  if (kind === "foe") {
    const f = selFoe(b), m = f.m, ps = m.psy || 0, weak = m.elem != null && m.elem >= 0 ? elemName(elemHitBy(m.elem)) : "—";
    return showModal(foeLabel(b, f).replace(/ (\d)$/, ""), detailRows([
      ["Cảnh giới", foeRank(f)], ["Loại / hệ", `${foeType(f)} · ${elemName(m.elem)}`], ["Khí huyết", `${bFmt(f.hp)} / ${bFmt(f.hp0)}`],
      ["Công kích", `~${bFmt(f.atk)} mỗi đòn`], ["Đòn tinh thần", ps ? `${pc(ps)}% sát thương (Thần Hồn chắn trước)` : "Không"], ["Khắc chế", m.elem != null && m.elem >= 0 ? `Hệ ${weak} khắc hệ này (+${pc(COUNTER - 1)}% sát thương)` : "Không có"],
      ["Đòn nặng", "Mỗi 4 hiệp tụ lực rồi tung đòn ×2,2 — nên Thủ thế"], ["Trạng thái", foeStatus(b, f).replace(/<[^>]+>/g, " ").trim() || "Bình thường"],
      ["Nơi giao chiến", b.where]]));
  }
  const dodge = Math.round(b.dodge * 100), red = Math.round((1 - gearDef()) * 100), sr = Math.round(psyRes() * 100);
  showModal(`${btName()} · ${R().name} ${layerTxt()}`, detailRows([
    ["Khí huyết", `${bFmt(S.hp)} / ${bFmt(maxHp())}`], ["Linh lực", `${bFmt1(b.B.mp)} / ${bFmt1(maxMp())} (hồi +${bFmt1(maxMp() * BT_CFG.MP_REGEN)} mỗi hiệp)`], ["Công kích", `${bFmt(atk())} (đòn thường)`],
    ["Thân Pháp", `${thanNow()} — né ${dodge}% đòn địch`], ["Giảm sát thương trang bị", `${red}%`], ["Kháng tinh thần", `${sr}%`], ["Giáp Thần Hồn", `${bFmt(b.soul)} / ${bFmt(b.soul0)}`],
    ["Hệ linh khí", elemName(mainSk().elem ?? S.elem)], ["Chiêu đã trang bị", `${(b.B.skills || []).filter(s => s.sub === "atk" || s.sub === "def" || s.sub === "mind" || s.sub === "secret").length}`],
    ["Trạng thái", meStatus(b).replace(/<[^>]+>/g, " ").trim() || "Bình thường"]]));
}

function renderBattle() {
  const el = $("battle"); if (!el) return;
  const showB = S.started && S.battle, showR = S.started && !S.battle && BT_RESULT;
  if (!showB && !showR) { if (!el.hidden) { el.hidden = true; el.innerHTML = ""; } document.body.classList.remove("in-battle"); return; }
  const old = el.querySelector(".bt-cards"), top = old ? old.scrollTop : 0;
  el.innerHTML = showB ? battleHtml(S.battle) : battleResultHtml(BT_RESULT); el.hidden = false; document.body.classList.add("in-battle");
  bindBattle(el); const nc = el.querySelector(".bt-cards"); if (nc) nc.scrollTop = top;
}
function bindBattle(el) {
  el.querySelectorAll("[data-card]").forEach(x => x.onclick = () => battleAct("card", x.dataset.card));
  el.querySelectorAll("[data-sel]").forEach(x => x.onclick = () => battleAct("sel", x.dataset.sel));
  el.querySelectorAll("[data-info]").forEach(x => x.onclick = e => { e.stopPropagation(); battleInfo(x.dataset.info); });
  el.querySelectorAll("[data-bact]").forEach(x => x.onclick = () => {
    const a = x.dataset.bact, b = S.battle;
    if (a === "done") { BT_RESULT = null; return render(); }
    if (a === "log") return showModal("Nhật ký giao chiến", `<div class="bt-log">${b.lines.map(l => `<p>${l}</p>`).join("")}</div>`), $("modal").querySelector(".bt-log").scrollTop = 1e6;
    if (a === "bag") return openFloat("bag");
    battleAct(a === "blood" ? "blood" : a);
  });
}
