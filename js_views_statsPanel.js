// Bảng chỉ số
function renderStats() {
  const pct = (a, b) => Math.min(100, (a / b) * 100);
  const extra = [PH().devour ? `Ma khí ${S.ma}` : "", PH().cold ? (S.suppress > 0 ? `Hàn độc đang bị áp chế (${S.suppress} năm)` : "Hàn độc đang phát tác!") : ""].filter(Boolean).join(" · ");
  const buffs = [S.buff.bao > 0 ? `Bạo Huyết (${S.buff.bao} trận)` : "", S.buff.thanh > 0 ? `Thanh Tâm (${S.buff.thanh})` : "", S.buff.brk ? `Đan đột phá +${Math.round(S.buff.brk.v * 100)}%` : "", S.buff.kiep ? "Độ Kiếp Đan" : ""].filter(Boolean).join(" · ");
  $("stats").innerHTML = `
    <div class="row"><span>Linh khí</span><span>${S.qi} / ${need()}</span></div><div class="bar"><i style="width:${pct(S.qi, need())}%"></i></div>
    <div class="row"><span>Khí huyết</span><span>${S.hp} / ${maxHp()}</span></div><div class="bar hp"><i style="width:${pct(S.hp, maxHp())}%"></i></div>
    <div class="row"><span>Thọ nguyên ${S.age} / ${maxLife()}</span><span>Linh thạch: ${S.stone}${inSect() ? " · Cống hiến: " + S.gong : ""}</span></div>
    <div class="mini">Căn cốt ${S.can} (giới hạn: ${REALMS[realmCap()].name}) · Thân pháp ${thanNow()} · Thần thức ${thuc()} · Khí vận ${S.van}<br>Thần Hồn ${thanHon()} (giáp ảo ${soulMax()}${soulReq() ? `, đột phá cần ${soulReq()}` : ""}) · Kháng Tâm Ma ${(tamRes() * 100).toFixed(1)}% · Kháng tinh thần ${Math.round(psyRes() * 100)}% · Phép tinh thần ×${psyPow().toFixed(2)} · Ô điều khiển +${extraSlotN()} · Quét tới ${REALMS[Math.min(REALMS.length - 1, senseReach())].name}${S.lh ? ` (Đạo Duyên cấp ${S.lh}: Thần Hồn +${S.lh}%)` : ""}${organCount() ? `<br>Sở hữu ${ORGANS.filter(o => ownOrgan(o.id)).map(o => o.name).join(" + ")}: kẻ địch mạnh hơn ${Math.round((enemyMul() - 1) * 100)}%` : ""}${S.phys2 != null ? `<br>Thể chất thứ hai: ${PHYSIQUES[S.phys2].name}` : ""}<br>Đan Độc ${S.toxin}%${S.toxin > 50 ? " (đan yếu một nửa)" : ""}${S.toxin >= 100 ? " — cấm dùng đan!" : ""}${extra ? "<br>" + extra : ""}${buffs ? "<br>" + buffs : ""}</div>`;
}
