# Tu Tiên Lộ

Game tu tiên dạng text, thuần HTML/CSS/JS, không cần build. Mở `index.html` là chơi.

## Chạy / đăng GitHub Pages
Đẩy repo lên GitHub, vào Settings → Pages → chọn nhánh `main`, thư mục root.

## Cấu trúc
- `data/` — nội dung game, mỗi loại một file: `realms`, `monsters`, `events`, `items`, `origins`, `roots`, `physiques`, `pills`, `herbs`, `recipes`, `fires`, `skills` (công pháp & thần thông, ngũ hành), `names` (kho tên NPC), `places` (kho tên địa danh)
- `js/core/` — `util`, `assets` (tiện ích, nạp ảnh)
- `js/models/` — `storage`, `state`, `catalog`, `stats`, `alchemy`, `skills`, `names`, `places`, `player` (dữ liệu & chỉ số, xem `docs/MODELS.md`)
- `js/systems/` — `time`, `events`, `combat`, `shop`, `pills`, `alchemy`, `skills`, `actions`, `newgame` (luật chơi, làm thay đổi trạng thái)
- `js/views/` — `create`, `header`, `statsPanel`, `actionsPanel`, `shopPanel`, `bagPanel`, `alchemyPanel`, `skillsPanel`, `render` (giao diện)
- `js/main.js` — khởi động
- `css/style.css` — giao diện
- `assets/images/` — ảnh (thả đúng tên vào đúng thư mục, xem `assets/images/README.md`)
- `data/assets.js` + `js/core/assets.js` — cấu hình & hàm nạp ảnh
- `tools/list-assets.js` — tạo `assets/NAMES.md` (danh sách tên ảnh chuẩn)

Các file là script thường (không dùng module) nên thứ tự trong `index.html` quan trọng: data → core → models → systems → views → main.

## Thêm nội dung
- Yêu thú, sự kiện, vật phẩm, xuất thân...: thêm một dòng vào file tương ứng trong `data/`.
- Vật phẩm mới: thêm xử lý theo `id` trong `js/systems/shop.js`.
- Hành động mới: thêm vào `ACTIONS` trong `js/systems/actions.js` và một nút trong `js/views/actionsPanel.js`.
- Đổi cấu trúc save thì đổi `SAVE_KEY` trong `js/models/storage.js` (hoặc thêm bước nâng cấp save như cuối `js/models/skills.js`).
- Công pháp mới: thêm một dòng vào `data/skills.js` (xem chú thích đầu file), không cần sửa code.

## Giấy phép
MIT
