// ====== CÔNG PHÁP MỞ RỘNG (v5.3): 10 hệ × (tâm pháp / công kích / phòng thủ) × 5 bậc + công pháp đặc biệt + công pháp Thần Thức ======
// Icon: toàn bộ icon công pháp nằm trong MỘT ảnh duy nhất img_skills_sheet.jpg (lưới 10 cột × 16 hàng, mỗi ô 128px). k.ico = số ô (hàng×10 + cột).
// Thêm công pháp mới: thêm vào bảng bên dưới hoặc push thẳng vào SKILLS, gán k.ico = số ô muốn dùng.
// 10 hệ: 0 Kim · 1 Mộc · 2 Thổ · 3 Thủy · 4 Hỏa (ngũ hành) · 5 Lôi · 6 Phong · 7 Băng · 8 Quang · 9 Ám (dị hệ, thường thuộc Biến Dị Linh Căn)
["Lôi", "Phong", "Băng", "Quang", "Ám"].forEach(n => ELEMS.push(n));
// Khắc nhau của dị hệ: Lôi → Phong → Băng → Lôi · Quang ⇄ Ám (ngũ hành vẫn như cũ)
const elemHit = e => (e < 0 ? -1 : e < 5 ? (e + 1) % 5 : e === 5 ? 6 : e === 6 ? 7 : e === 7 ? 5 : e === 8 ? 9 : 8); // hệ bị e khắc
const elemHitBy = e => (e < 0 ? -1 : e < 5 ? (e + 4) % 5 : e === 5 ? 7 : e === 6 ? 5 : e === 7 ? 6 : e === 8 ? 9 : 8); // hệ khắc e

// Thứ tự hệ trong ảnh: Kim, Mộc, Thủy, Hỏa, Thổ, Lôi, Phong, Băng, Quang, Ám. Mỗi hệ: [tâm pháp ×5, công kích ×5, phòng thủ ×5] theo bậc 1→5 sao
const SHEET = [
  [0, "kim", ["Kim Cương Dưỡng Khí Quyết", "Canh Kim Tụ Thần Pháp", "Bạch Hổ Luyện Kim Kinh", "Thái Bạch Kim Tinh Điển", "Hỗn Nguyên Kim Thân Tiên Kinh"], ["Phá Kim Chỉ", "Liệt Kim Trảm", "Ngự Kiếm Thiên Lý Quyết", "Vạn Kiếm Quy Tông", "Tru Tiên Kiếm Trận"], ["Thiết Bố Sam", "Kim Chung Tráo", "Bất Hoại Kim Thân", "Kim Giáp Thiên Thần Thuật", "Vạn Kiếp Bất Diệt Kim Thân"]],
  [1, "moc", ["Xuân Hồi Dưỡng Khí Quyết", "Thanh Mộc Trường Sinh Công", "Cửu Diệp Linh Chi Kinh", "Thái Ất Mộc Linh Điển", "Tạo Hóa Sinh Cơ Tiên Kinh"], ["Mộc Thích Thuật", "Thanh Đằng Triền Phược", "Vạn Mộc Hóa Long Quyết", "Thiên Địa Cổ Thụ Chú", "Thế Giới Thụ Phần Phạt"], ["Mộc Giáp Thuật", "Hồi Xuân Thuật", "Cổ Thụ Hộ Thể", "Bất Tử Thụ Tâm Pháp", "Sinh Mệnh Chi Thụ Tiên Thể"]],
  [3, "thuy", ["Thanh Tuyền Dẫn Khí Quyết", "Huyền Thủy Tụ Linh Công", "Bích Hải Triều Sinh Kinh", "Thái Âm Thủy Tinh Điển", "Thiên Hà Nhược Thủy Tiên Kinh"], ["Thủy Tiễn Thuật", "Liên Hoàn Thủy Long", "Đảo Hải Phiên Giang", "Cửu Thiên Ngân Hà Quyết", "Nhược Thủy Diệt Thế Ba"], ["Thủy Mạc Hộ Thân", "Lưu Vân Thủy Bộ", "Huyền Quy Thủy Giáp", "Thủy Nguyệt Kính Hoa Thuật", "Vô Hình Đạo Thủy Thể"]],
  [4, "hoa", ["Xích Viêm Dưỡng Khí Quyết", "Liệt Dương Tụ Luyện Công", "Chu Tước Niết Bàn Kinh", "Thái Dương Chân Hỏa Điển", "Tam Muội Thiên Hỏa Tiên Kinh"], ["Hỏa Cầu Thuật", "Phần Thiên Chưởng", "Xích Viêm Phi Long", "Hỗn Độn Nghiệp Hỏa", "Tam Muội Chân Hỏa Diệt Thế"], ["Hỏa Tráo Thuật", "Viêm Dục Độn", "Chu Tước Hộ Thể", "Bất Tử Phượng Hoàng Thân", "Niết Bàn Trùng Sinh Thể"]],
  [2, "tho", ["Hậu Thổ Ngưng Khí Quyết", "Huyền Hoàng Tụ Địa Công", "Thái Sơn Trấn Nhạc Kinh", "Địa Mẫu Nguyên Linh Điển", "Tức Nhưỡng Tạo Hóa Tiên Kinh"], ["Thạch Mâu Thuật", "Địa Liệt Trảm", "Sơn Hà Áp Đỉnh", "Ngũ Hành Sơn Trấn Ma", "Bất Chu Sơn Hủy Thiên Kích"], ["Nham Giáp Thuật", "Thổ Độn Thuật", "Huyền Vũ Trọng Giáp", "Địa Long Bất Động Thân", "Tức Nhưỡng Vạn Nhận Thành"]],
  [5, "loi", ["Dẫn Lôi Nhập Thể Quyết", "Tử Điện Luyện Thần Công", "Cửu Tiêu Lôi Đình Kinh", "Thái Thanh Thần Lôi Điển", "Hỗn Nguyên Lôi Đế Tiên Kinh"], ["Thiên Lôi Chỉ", "Ngũ Lôi Chính Pháp", "Tử Tiêu Thần Lôi", "Cửu Thiên Diệt Thế Lôi Kiếp", "Lôi Đế Chấp Pháp"], ["Lôi Quang Hộ Thể", "Điện Quang Thần Hành", "Lôi Giáp Chiến Thần", "Lôi Linh Bất Hoại Thể", "Lôi Kiếp Dung Thân"]],
  [6, "phong", ["Thanh Phong Dưỡng Khí Quyết", "Phiêu Miểu Tụ Phong Công", "Cửu Thiên Cương Phong Kinh", "Thái Hư Ngự Phong Điển", "Tiêu Dao Thái Vô Tiên Kinh"], ["Phong Nhận Thuật", "Toái Không Phong Trảm", "Long Quyển Phong Bạo", "Thiên Phong Diệt Địa", "Cương Phong Thiên Ngoại Phá"], ["Khinh Thân Thuật", "Phi Vân Bộ", "Phiêu Miểu Huyền Ảnh Bộ", "Súc Địa Thành Thốn", "Tiêu Dao Du Thái Hư"]],
  [7, "bang", ["Hàn Sương Dưỡng Khí Quyết", "Huyền Băng Tĩnh Tâm Công", "Tuyết Sơn Ngưng Hàn Kinh", "Thái Âm Băng Phách Điển", "Cực Hàn Vô Cực Tiên Kinh"], ["Băng Trụy Thuật", "Hàn Băng Chưởng", "Tuyết Phong Thiên Lý", "Cửu U Huyền Băng Phong", "Vĩnh Đông Tuyết Giới"], ["Băng Giáp Thuật", "Hàn Thiên Tráo", "Huyền Băng Ngọc Thể", "Băng Phách Bất Diệt Thân", "Vạn Cổ Băng Tâm Thể"]],
  [8, "quang", ["Huỳnh Quang Dưỡng Khí Quyết", "Thanh Tịnh Linh Quang Công", "Phật Quang Phổ Chiếu Kinh", "Thái Dương Thánh Quang Điển", "Vô Lượng Quang Minh Tiên Kinh"], ["Quang Tiễn Thuật", "Tịch Tà Thần Quang", "Thánh Quang Phán Quyết", "Nhật Luân Thiên Phạt", "Khai Thiên Tích Địa Quang"], ["Quang Tráo Thuật", "Tịnh Hóa Thuật", "Kim Quang Hộ Thể", "Thánh Linh Bất Diệt Thân", "Quang Minh Tiên Thể"]],
  [9, "am", ["U Minh Dưỡng Khí Quyết", "Hắc Ám Ngưng Hồn Công", "Cửu U Luyện Hồn Kinh", "Thái Âm U Tinh Điển", "Vô Gian Hắc Ám Tiên Kinh"], ["Ám Ảnh Thứ", "Phệ Hồn Thuật", "Cửu U Quỷ Trảo", "Hắc Ám Thôn Thiên", "Vĩnh Dạ Diệt Thế"], ["Ẩn Thân Thuật", "Ảnh Độn Thuật", "U Minh Hộ Thể", "Quỷ Thần Bất Diệt Thân", "Vô Hình Hư Vô Thể"]],
];
const SHEET_SPECIAL = ["Thôn Thiên Ma Công", "Đại Diễn Thiên Cơ Thuật", "Luân Hồi Chuyển Sinh Quyết", "Hỗn Đôn Thanh Liên Công", "Bất Diệt Huyền Công", "Thái Thượng Vong Tình Quyết", "Huyết Hải Ma Kinh", "Vạn Cổ Độc Kinh", "Âm Dương Đại Đạo Quyết", "Kiếm Tâm Thông Minh Quyết"]; // hàng cuối (ô 150–159)
const sheetCell = (pos, type, tier) => pos * 15 + type * 5 + tier; // type: 0 tâm pháp · 1 công · 2 thủ
const sheetPosOf = e => SHEET.findIndex(s => s[0] === e);

// ---- Bảng cân bằng theo bậc (0..4 ↔ 1..5 sao ↔ cảnh giới yêu cầu 0,2,4,6,8) ----
const T_MAIN = [{ qi: 1.3, hp: 0.015, thuc: 0.3, ngo: 10, price: 150 }, { qi: 1.7, hp: 0.02, thuc: 0.5, ngo: 20, price: 1500 }, { qi: 2.4, hp: 0.022, thuc: 0.8, ngo: 35, price: 20000 }, { qi: 3.2, hp: 0.025, thuc: 1.2, ngo: 60, price: 250000 }, { qi: 4.2, hp: 0.028, thuc: 1.6, ngo: 100, price: 3000000 }];
const T_ATK = { mult: [1.6, 3.2, 5.2, 7.8, 11.5], mp: [0.18, 0.24, 0.28, 0.31, 0.34], cd: [1, 2, 2, 2, 3], price: [120, 1800, 22000, 260000, 3000000], ngo: [0, 0, 20, 80, 130] };
const T_DEF = { val: [0.35, 0.5, 0.6, 0.7, 0.76], mp: [0.2, 0.25, 0.28, 0.31, 0.34], cd: [4, 4, 4, 5, 5], dur: [3, 3, 3, 4, 4], price: [100, 1500, 20000, 250000, 3000000], ngo: [0, 0, 20, 80, 130] };
// Nét riêng từng hệ (nhân): qi / hp / thuc cho tâm pháp · m: sát thương · val: giảm sát thương · fx: hiệu ứng Đại Thành
const E_FLAVOR = {
  0: { qi: 0.95, hp: 1.25, thuc: 0.9, m: 1.05, val: 0.03, fx: "stun" }, 1: { qi: 1.08, hp: 1.1, thuc: 1, m: 0.95, val: 0 }, 2: { qi: 0.93, hp: 1.3, thuc: 0.9, m: 1, val: 0.04, fx: "stun" },
  3: { qi: 1.05, hp: 0.95, thuc: 1.15, m: 1, val: 0 }, 4: { qi: 1.1, hp: 1, thuc: 0.9, m: 1, val: 0, fx: "burn" }, 5: { qi: 1.05, hp: 1, thuc: 1.1, m: 1.1, val: -0.02, fx: "stun" },
  6: { qi: 1.1, hp: 0.9, thuc: 1.05, m: 0.92, val: -0.06, fast: true }, 7: { qi: 1, hp: 1, thuc: 1.2, m: 1, val: 0, fx: "stun" }, 8: { qi: 1, hp: 1, thuc: 1.3, m: 1.05, val: -0.03 }, 9: { qi: 0.9, hp: 1.1, thuc: 1.3, m: 1, val: -0.03, psy: true },
};
const WT_OF = { "0-1-1": ["dao", "Đao Ý"], "0-1-2": ["kiem", "Kiếm Ý"], "0-1-3": ["kiem", "Kiếm Ý"], "0-1-4": ["kiem", "Kiếm Ý"] }; // công Kim: Liệt Kim Trảm (đao), các Kiếm Quyết (kiếm)
const R2 = n => Math.round(n * 100) / 100;

(function buildSheetSkills() {
  const byName = {}; SKILLS.forEach(k => { byName[k.name] = k; });
  SHEET.forEach(([e, slug, mains, atks, defs], pos) => {
    const F = E_FLAVOR[e];
    [mains, atks, defs].forEach((names, type) => names.forEach((name, t) => {
      const ico = sheetCell(pos, type, t), old = byName[name];
      if (old) { old.ico = ico; return; } // trùng tên với công pháp có sẵn: chỉ gắn icon
      const id = `s-${slug}-${"mad"[type]}${t}`, realm = t * 2, src = t < 2 ? "common" : t === 2 ? "sect" : "rare";
      let k;
      if (type === 0) {
        const T = T_MAIN[t]; k = { id, name, kind: "main", src, elem: e, qi: R2(T.qi * F.qi), hp: Math.round(T.hp * F.hp * 10000) / 10000, thuc: R2(T.thuc * F.thuc), realm, ngo: T.ngo, price: T.price };
      } else if (type === 1) {
        const wt = WT_OF[`${e}-1-${t}`], psy = !!F.psy; // Ám: công kích bằng Thần Thức
        k = { id, name, kind: "aux", sub: "atk", src, elem: e, mult: R2(T_ATK.mult[t] * F.m * (psy ? 0.75 : 1)), mp: R2(T_ATK.mp[t] * (F.fast ? 0.85 : 1)), cd: Math.max(1, T_ATK.cd[t] - (F.fast && t >= 3 ? 1 : 0)), price: T_ATK.price[t], realm, ngo: T_ATK.ngo[t] };
        if (F.fx) k.fx = F.fx; if (psy) k.psy = true; if (wt) { k.wt = wt[0]; k.yi = wt[1]; }
      } else {
        k = { id, name, kind: "aux", sub: "def", src, elem: e, mp: T_DEF.mp[t], cd: Math.max(3, T_DEF.cd[t] - (F.fast ? 1 : 0)), val: R2(T_DEF.val[t] + F.val), dur: T_DEF.dur[t], price: T_DEF.price[t], realm, ngo: T_DEF.ngo[t] };
      }
      if (src === "sect") k.gong = Math.round(k.price / 65);
      if (!k.ngo) delete k.ngo; k.ico = ico; SKILLS.push(k);
    }));
  });
  // ---- Công pháp đặc biệt (hàng cuối ảnh) ----
  const sp = (i, o) => { const name = SHEET_SPECIAL[i], old = byName[name]; if (old) { old.ico = 150 + i; return; } SKILLS.push({ name, ico: 150 + i, ...o }); };
  sp(0, {}); // Thôn Thiên Ma Công (đã có sẵn)
  sp(1, { id: "dai-dien", kind: "aux", sub: "mind", src: "rare", mp: 0.24, cd: 6, val: 0.9, dur: 5, price: 3000000, ngo: 130, realm: 8 }); // Đại Diễn Thiên Cơ Thuật: buff Thần Thức bậc cao nhất
  sp(2, { id: "luan-hoi", kind: "main", src: "rare", elem: null, qi: 4.4, hp: 0.05, thuc: 1.8, realm: 8, ngo: 130, price: 8000000 });
  sp(3, { id: "hon-don-lien", kind: "main", src: "rare", elem: null, qi: 4.6, hp: 0.03, thuc: 2, realm: 8, ngo: 140, price: 10000000 });
  sp(4, { id: "bat-diet-huyen", kind: "main", src: "rare", elem: null, qi: 2.2, hp: 0.045, thuc: 0.5, realm: 4, ngo: 30, price: 40000 });
  sp(5, { id: "vong-tinh", kind: "main", src: "rare", elem: null, qi: 2.7, hp: 0.02, thuc: 2.8, realm: 6, ngo: 90, price: 700000 }); // thiên về Thần Thức
  sp(6, { id: "huyet-hai-ma", kind: "main", src: "demonic", elem: 4, qi: 3.6, hp: 0.07, thuc: 0, realm: 5, ngo: 45, price: 90000, ma: 25 });
  sp(7, { id: "van-co-doc", kind: "main", src: "demonic", elem: null, qi: 2.6, hp: 0.055, thuc: 0, realm: 3, ngo: 25, price: 7000, ma: 20 });
  sp(8, { id: "am-duong-dao", kind: "main", src: "rare", elem: null, qi: 4.8, hp: 0.035, thuc: 2.2, realm: 8, ngo: 150, price: 12000000 });
  sp(9, { id: "kiem-tam", kind: "aux", sub: "atk", psy: true, src: "rare", elem: 0, mult: 6.2, mp: 0.33, cd: 2, price: 800000, ngo: 90, fx: "stun", realm: 6, wt: "kiem", yi: "Kiếm Ý" }); // Kiếm Tâm: kiếm đánh bằng Thần Thức
  // ---- Công pháp Thần Thức: buff sát thương (sub "mind": tốn linh lực, tăng sát thương vài đòn, mạnh theo Thần Thức) ----
  const mind = [
    ["ngung-than", "Ngưng Thần Quyết", 1, 0.2, 3, 0.12, 5, 400, "common", 10, sheetCell(7, 0, 1)],
    ["than-quan", "Thần Niệm Quán Thể", 3, 0.32, 4, 0.16, 5, 9000, "common", 35, sheetCell(9, 0, 1)],
    ["linh-dai", "Linh Đài Minh Kính Thuật", 5, 0.48, 4, 0.2, 6, 120000, "sect", 55, sheetCell(8, 0, 2)],
    ["van-phap-niem", "Vạn Pháp Đồng Niệm Quyết", 7, 0.68, 5, 0.22, 6, 1500000, "rare", 100, sheetCell(8, 0, 3)],
  ];
  mind.forEach(([id, name, realm, val, dur, mp, cd, price, src, ngo, ico]) => { const k = { id, name, kind: "aux", sub: "mind", src, mp, cd, val, dur, price, realm, ngo, ico }; if (src === "sect") k.gong = Math.round(price / 65); SKILLS.push(k); });
  // ---- Công pháp Thần Thức: sát thương Thần Thức bậc cao ----
  SKILLS.push({ id: "than-niem-pha", name: "Thần Niệm Phá Hư", kind: "aux", sub: "atk", psy: true, src: "common", elem: null, mult: 5.4, mp: 0.3, cd: 2, price: 1200000, realm: 7, ngo: 100, fx: "stun", ico: sheetCell(9, 1, 3) });
  SKILLS.push({ id: "thai-hu-niem", name: "Thái Hư Thần Niệm Trảm", kind: "aux", sub: "atk", psy: true, src: "sect", elem: null, mult: 8.2, mp: 0.34, cd: 2, price: 9000000, gong: 25000, realm: 9, ngo: 130, fx: "stun", ico: sheetCell(9, 1, 4) });
  // ---- Gán icon cho công pháp cũ chưa có ico (theo hệ · loại · bậc; chiêu thân pháp/bí thuật dùng icon Phong/Hỏa…) ----
  SKILLS.forEach(k => {
    if (k.ico != null) return;
    const t = Math.min(4, Math.floor((k.realm || 0) / 2)), e = k.elem != null && k.elem >= 0 ? k.elem : (k.id === "ngu-hanh" ? 4 : null);
    const pickPos = e != null ? sheetPosOf(e) : sheetPosOf(k.psy ? 9 : 8);
    if (k.kind === "main") k.ico = sheetCell(e != null ? pickPos : sheetPosOf(8), 0, t);
    else if (k.sub === "atk") k.ico = sheetCell(e != null ? pickPos : sheetPosOf(k.psy ? 9 : 0), 1, t);
    else if (k.sub === "def") k.ico = sheetCell(e != null ? pickPos : sheetPosOf(0), 2, t);
    else if (k.sub === "move") k.ico = sheetCell(sheetPosOf(6), 2, t);
    else if (k.sub === "secret") k.ico = sheetCell(sheetPosOf(4), 2, t);
  });
  SKILLS.forEach(k => { if (!k.grade) { const r = k.realm || 0; k.grade = `${SK_TIERS[r]} ${r % 2 ? "thượng phẩm" : "hạ phẩm"}`; } });
})();
