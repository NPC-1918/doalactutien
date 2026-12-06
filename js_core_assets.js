// Nạp ảnh: tên file = tên không dấu, chữ thường, nối bằng "-"
const slug = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const imgSrc = (group, name) => `${ASSET_PREFIX}${group}_${slug(name)}.${ASSET_EXT}`; // phẳng: img_<nhóm>_<tên>.png (không dùng thư mục)
const imgTag = (group, name, cls = "ico") => `<img class="${cls}" src="${(group === "pills" && typeof PILL_ICONS !== "undefined" && PILL_ICONS[slug(name)]) || (group === "equips" && typeof EQUIP_ICONS !== "undefined" && EQUIP_ICONS[name]) || imgSrc(group, name)}" alt="" onerror="this.remove()">`; // đan dược: icon gộp trong data_pillicons.js
