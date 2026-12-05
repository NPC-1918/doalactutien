// Chạy: node tools_list-assets.js  → tạo assets_NAMES.md (danh sách tên file ảnh cần có)
const fs = require("fs"), vm = require("vm");
const files = ["realms", "monsters", "items", "origins", "roots", "physiques", "pills", "herbs", "skills", "assets"].map(f => `data_${f}.js`).concat("js_core_assets.js");
const ctx = vm.createContext({});
const code = files.map(f => fs.readFileSync(f, "utf8")).join("\n") + "\nthis.D = { REALMS, MONSTERS, ITEMS, PILLS, HERBS, SKILLS, ORIGINS, ROOTS, PHYSIQUES, slug, ASSET_BASE, ASSET_EXT };";
vm.runInContext(code, ctx);
const { D } = ctx, ext = D.ASSET_EXT;
const groups = [["origins", D.ORIGINS.map(x => x.name)], ["roots", D.ROOTS.map(x => x.name)], ["physiques", D.PHYSIQUES.map(x => x.name)],
  ["realms", D.REALMS.map(x => x.name)], ["monsters", D.MONSTERS.map(x => x.name).concat("Sát Thủ Truy Sát", "Kiếm Tu Khiêu Chiến")], ["items", D.ITEMS.map(x => x.id)], ["pills", D.PILLS.map(x => x.id)], ["herbs", D.HERBS.map(x => x.id)], ["skills", D.SKILLS.map(x => x.id)]];
let out = `# Danh sách ảnh cần có\n\nTạo tự động bằng \`node tools/list-assets.js\`. Thiếu ảnh nào game tự bỏ qua ảnh đó.\n\n## ui\n- ${D.ASSET_BASE}/ui/banner.${ext} (đầu trang)\n- assets/images/ui/bg.jpg (nền trang)\n`;
for (const [g, names] of groups) { out += `\n## ${g}\n`; for (const n of names) out += `- ${D.ASSET_BASE}/${g}/${D.slug(n)}.${ext} — ${n}\n`; }
fs.writeFileSync("assets_NAMES.md", out); console.log("Đã tạo assets_NAMES.md");
