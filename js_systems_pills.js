// Dùng đan dược
function usePill(key) {
  if (S.dead || !S.bag[key]) return;
  const [id, qs] = key.split(":"), p = pillOf(id), Q = QUAL[+qs];
  if (S.toxin >= 100) return log("Đan Độc đã đầy, không thể dùng thêm đan! Hãy Điều tức hoặc ngâm Linh Tuyền.", "bad");
  const v = p.val * Q.eff * toxinEff() * RT().pill * lhMul();
  switch (p.fx) {
    case "qi": { const g = Math.floor(need() * v); gain(g); log(`Dùng ${p.name} ${Q.name}: +${g} linh khí.`, "good"); break; }
    case "hp":
      if (PH().noPill) { log(`Kinh mạch đứt đoạn, ${p.name} không có tác dụng.`, "bad"); break; }
      S.hp = Math.min(maxHp(), S.hp + Math.floor(maxHp() * v)); log(`Dùng ${p.name} ${Q.name}: hồi khí huyết.`, "good"); break;
    case "brk": S.buff.brk = { at: p.at, v: +(v).toFixed(2) }; log(`Dùng ${p.name}: lần đột phá ${REALMS[p.at + 1].name} +${Math.round(v * 100)}%.`, "good"); break;
    case "kiep": S.buff.kiep = Math.min(0.9, v); log(`Dùng ${p.name}: Tâm Ma khi đột phá đại cảnh giới giảm mạnh.`, "good"); break;
    case "soul": { const g = Math.max(1, Math.round(v)); S.thanHon = (S.thanHon || 0) + g; log(`Dùng ${p.name} ${Q.name}: Thần Hồn +${g}.`, "gold"); break; }
    case "bao": S.buff.bao = 3; log(`Dùng ${p.name}: công +50% trong 3 trận, sau đó phản phệ.`, "gold"); break;
    case "thanh": S.buff.thanh = Math.round(v); log(`Dùng ${p.name}: miễn Vong Hồn Nguyền Rủa ${S.buff.thanh} lần.`, "good"); break;
    case "can":
      if (S.tuyUsed >= 3) return log("Cơ thể đã kháng Tẩy Tủy Đan (tối đa 3 viên).", "bad");
      S.tuyUsed++; S.can += Math.round(v); log(`Dùng ${p.name}: Căn Cốt +${Math.round(v)}.`, "gold"); break;
    case "cold": S.suppress += Math.round(v); log(`Dùng ${p.name}: áp chế hàn độc ${Math.round(v)} năm.`, "good"); break;
    case "nhan": if (S.nhan) return log("Đã dùng Trú Nhan Đan rồi.", "bad"); S.nhan = true; log("Dung nhan bất lão, người đời ưu ái (giá -10%).", "gold"); break;
    case "life":
      if (S.lifeUsed.includes(S.realm)) return log("Mỗi cảnh giới chỉ hấp thu được một viên Tăng Thọ Đan.", "bad");
      S.lifeUsed.push(S.realm); S.life += Math.round(v); log(`Dùng ${p.name}: thọ nguyên +${Math.round(v)}.`, "gold"); break;
  }
  S.toxin = Math.min(100, S.toxin + Math.round(Q.tox * px("toxMul")));
  if (--S.bag[key] <= 0) delete S.bag[key];
  save(); render();
}
