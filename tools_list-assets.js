// Chạy: node tools_list-assets.js  → tạo assets_NAMES.md (danh sách tên file ảnh cần có). Ảnh đặt ngay thư mục gốc, KHÔNG thư mục con.
const fs = require("fs"), vm = require("vm");
const files = ["realms", "monsters", "items", "origins", "roots", "physiques", "pills", "herbs", "skills", "equip", "assets"].map(f => `data_${f}.js`).concat("js_core_assets.js");
const ctx = vm.createContext({});
const code = files.map(f => fs.readFileSync(f, "utf8")).join("\n") + "\nthis.D = { REALMS, MONSTERS, ITEMS, PILLS, HERBS, SKILLS, EQUIPS, ORIGINS, ROOTS, PHYSIQUES, slug, ASSET_PREFIX, ASSET_EXT };";
vm.runInContext(code, ctx);
const { D } = ctx, ext = D.ASSET_EXT, P = D.ASSET_PREFIX;
const groups = [["origins", D.ORIGINS.map(x => x.name)], ["roots", D.ROOTS.map(x => x.name)], ["physiques", D.PHYSIQUES.map(x => x.name)],
  ["realms", D.REALMS.map(x => x.name)], ["monsters", D.MONSTERS.map(x => x.name).concat("Sát Thủ Truy Sát", "Kiếm Tu Khiêu Chiến")], ["items", D.ITEMS.map(x => x.id)], ["pills", D.PILLS.map(x => x.id)], ["herbs", D.HERBS.map(x => x.id)], ["skills", D.SKILLS.map(x => x.id)], ["equips", D.EQUIPS.map(x => x.id)]];
let out = `# Danh sách ảnh cần có\n\nTạo tự động bằng \`node tools_list-assets.js\`. Tất cả ảnh để cùng thư mục với index.html, tên dạng \`${P}<nhóm>_<tên>.${ext}\`. Thiếu ảnh nào game tự bỏ qua ảnh đó.\n\n## ui\n- ${P}ui_banner.${ext} (đầu trang)\n- bg_hangdong.jpg, bg_chientruong.jpg, bg_luyendan.jpg, bg_tongmon.jpg (nền theo hoạt động) · img_dotpha.jpg (đột phá)\n- cảnh chiến đấu: bg_chientruong.jpg (nền), bg_chientruong_<loại nơi>.jpg (tùy chọn), img_battle_player_nam.png, img_battle_player_nu.png, img_battle_foe.png (ảnh địch chung) · char_nam.jpg, char_nu.jpg\n- ô Bách nghệ: ${P}slots_dan-lua.${ext}, ${P}slots_dan-nguyen-lieu.${ext}, ${P}slots_dan-phap-khi.${ext}, ${P}slots_dan-cong-phap.${ext}, ${P}slots_phu-*.${ext}, ${P}slots_tran-*.${ext}\n`;
for (const [g, names] of groups) { out += `\n## ${g}\n`; for (const n of names) out += `- ${P}${g}_${D.slug(n)}.${ext} — ${n}\n`; }
fs.writeFileSync("assets_NAMES.md", out); console.log("Đã tạo assets_NAMES.md");
