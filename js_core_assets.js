// Nạp ảnh: tên file = tên không dấu, chữ thường, nối bằng "-"
const slug = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const imgSrc = (group, name) => `${ASSET_BASE}/${group}/${slug(name)}.${ASSET_EXT}`;
const imgTag = (group, name, cls = "ico") => `<img class="${cls}" src="${imgSrc(group, name)}" alt="" onerror="this.remove()">`;
