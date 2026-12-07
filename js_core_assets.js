// Nạp ảnh: tên file = tên không dấu, chữ thường, nối bằng "-"
const slug = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const imgSrc = (group, name) => `${ASSET_PREFIX}${group}_${slug(name)}.${ASSET_EXT}`; // phẳng: img_<nhóm>_<tên>.png (không dùng thư mục)
const imgTagBase = (group, name, cls = "ico") => `<img class="${cls}" src="${(group === "pills" && typeof PILL_ICONS !== "undefined" && PILL_ICONS[slug(name)]) || (group === "herbs" && typeof HERB_ICONS !== "undefined" && HERB_ICONS[slug(name)]) || (group === "equips" && typeof EQUIP_ICONS !== "undefined" && EQUIP_ICONS[name]) || imgSrc(group, name)}" alt="" onerror="this.remove()">`; // đan dược: icon gộp trong data_pillicons.js

// Icon công pháp / trang bị: dùng chung MỘT ảnh lưới img_skills_sheet.jpg (10 cột × 16 hàng), ô số k.ico (xem data_skills2.js); thiếu ico thì dùng ảnh riêng như cũ
const imgTag = (group, name, cls = "ico") => {
  if (group === "skills" && typeof SK === "function") { const k = SK(name); if (k && k.ico != null) return `<span class="${cls} skico" style="background-position:${((k.ico % 10) * 100 / 9).toFixed(3)}% ${(Math.floor(k.ico / 10) * 100 / 15).toFixed(3)}%"></span>`; }
  if (group === "equips" && typeof gearOf === "function") { const g = gearOf(name); if (g && g.ico != null) { const sh = g.sh || 1, [cols, rows] = EQ_SHEETS[sh], au = !g.fx && typeof EQ_AURA !== "undefined" && EQ_AURA[sh + ":" + g.ico];
    return `<span class="${cls} eqico${sh > 1 ? " s" + sh : ""}${au ? " eqaura" : ""}" style="background-position:${((g.ico % cols) * 100 / (cols - 1)).toFixed(3)}% ${(Math.floor(g.ico / cols) * 100 / (rows - 1)).toFixed(3)}%${g.fx ? ";filter:" + g.fx : ""}${au ? ";--au:" + au : ""}"></span>`; } } // icon trang bị: ô số g.ico trong sheet g.sh (EQ_SHEETS: 1 = img_equips_sheet.jpg, 2 = sheet2, 3 = sheet3); aura cho icon tối màu (EQ_AURA)
  return imgTagBase(group, name, cls);
};
