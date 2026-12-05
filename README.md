# Tu Tiên Lộ

Game tu tiên dạng text, thuần HTML/CSS/JS, không cần build. Mở `index.html` là chơi.

## Chạy / đăng GitHub Pages
Đẩy repo lên GitHub, vào Settings → Pages → chọn nhánh `main`, thư mục root.

## Cấu trúc
Tất cả file nằm ngay thư mục gốc (tên phẳng, dễ upload từ điện thoại). Tiền tố cho biết lớp:
- `data_*.js` — nội dung game: `realms`, `monsters`, `events`, `items`, `origins`, `roots`, `physiques`, `pills`, `herbs`, `recipes`, `fires`, `skills`, `names`, `places`, `assets`
- `js_core_*.js` — `util`, `assets` (tiện ích, nạp ảnh)
- `js_models_*.js` — `storage`, `state`, `catalog`, `stats`, `alchemy`, `skills`, `names`, `places`, `player` (xem `docs_MODELS.md`)
- `js_systems_*.js` — `time`, `events`, `combat`, `shop`, `pills`, `alchemy`, `skills`, `actions`, `newgame` (luật chơi)
- `js_views_*.js` — `create`, `header` (có hình nhân vật ngồi tu luyện), `statsPanel`, `actionsPanel`, `shopPanel`, `bagPanel`, `alchemyPanel`, `skillsPanel`, `render`
- `js_main.js` — khởi động · `css_style.css` — giao diện
- `assets/images/` — ảnh tùy chọn (danh sách tên chuẩn trong `assets_NAMES.md`; thiếu ảnh game tự bỏ qua)
- `tools_list-assets.js` — chạy `node tools_list-assets.js` để tạo lại `assets_NAMES.md`

Các file là script thường (không dùng module) nên thứ tự trong `index.html` quan trọng: data → core → models → systems → views → main.

## Thêm nội dung
- Yêu thú, sự kiện, vật phẩm, xuất thân...: thêm một dòng vào file tương ứng trong `data_*.js`.
- Vật phẩm mới: thêm xử lý theo `id` trong `js_systems_shop.js`.
- Hành động mới: thêm vào `ACTIONS` trong `js_systems_actions.js` và một nút trong `js_views_actionsPanel.js`.
- Đổi cấu trúc save thì đổi `SAVE_KEY` trong `js_models_storage.js` (hoặc thêm bước nâng cấp save như cuối `js_models_skills.js`).
- Công pháp mới: thêm một dòng vào `data_skills.js` (xem chú thích đầu file), không cần sửa code.

## Giấy phép
MIT

## Cập nhật hệ thống & giao diện

- **Nhân vật**: bấm Xuất thân / Linh căn / Thể chất / Hệ linh khí để xem bảng hệ số (`js_views_modal.js`). Đã bỏ Chuyển sinh / Luân hồi.
- **Tu hành**: Tu hành · Túi đồ (đan + thảo dược + trang bị, chọn nhiều để vứt, kèm Tiệm) · Công pháp · Trang bị (`data_equip.js`, `js_views_equipPanel.js`).
- **Lịch luyện**: Bản đồ giữ nguyên, thêm tab con Khám phá (`js_views_explore.js`).
- **Bách nghệ**: Luyện đan · Luyện phù · Trận pháp (ô để gắn ảnh `assets/images/slots/<tên>.png`: dan-lua, dan-nguyen-lieu, dan-phap-khi, dan-cong-phap, phu-*, tran-*) · Mastery (thông thạo, Ý cảnh, thu hồn: `js_models_arts.js`, `js_systems_arts.js`).
