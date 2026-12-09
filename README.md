# Tu Tiên Lộ

Game tu tiên dạng text, thuần HTML/CSS/JS, không cần build. Mở `index.html` là chơi.

## Chạy / đăng GitHub Pages
Đẩy repo lên GitHub, vào Settings → Pages → chọn nhánh `main`, thư mục root.
**Tất cả file nằm ngay thư mục gốc, không có thư mục con** (upload từ điện thoại được). Ảnh cũng để thẳng ở gốc: `img_<nhóm>_<tên>.png` (xem `assets_NAMES.md`).

## Cấu trúc (tiền tố = lớp)
- `data_*.js` — nội dung: `realms` (10 cảnh giới + phẩm cấp), `monsters`, `events`, `encounters` (đánh nhau / kỳ ngộ không lặp), `items`, `origins`, `roots`, `physiques`, `pills`, `herbs`, `recipes`, `fires`, `skills`, `equip`, `names`, `places`, `world` (loại địa điểm, số lượng), `shops`, `sect` (chức vụ, ô chức năng, mẫu nhiệm vụ)
- `js_core_*.js` — tiện ích, nạp ảnh
- `js_models_*.js` — tra cứu/tính toán: `state`, `stats`, `skills`, `world` (bản đồ theo seed), `npcs` (NPC + quan hệ), `shops` (tiệm từng nơi) …
- `js_systems_*.js` — luật chơi: `time` (lịch Ngày/Tháng/Năm), `combat` (theo lượt), `sect`, `missions`, `encounters`, `relations`, `retreat` (bế quan), `reincarnate` (luân hồi), `shop` …
- `js_views_*.js` — giao diện: `tabs` (7 tab lớn), `subnav`, `float` (cửa sổ nổi Túi đồ / Tiệm / Bế quan), `sectPanel`, `libraryPanel` (Tàng Kinh Các), `coordsPanel`, `relationsPanel`, `settingsPanel`, `battlePanel`, `explore`, `mapPanel` …
- `css_*.css` — giao diện (`css_v2.css` nạp sau cùng) · `js_main.js` — khởi động
Thứ tự `<script>` trong `index.html` quan trọng: data → core → models → systems → views → main.

## Bản V2 — những gì đã đổi
- **Tab lớn (nhỏ gọn, 7 ô)**: Tu hành · Nhân vật · Lịch luyện · Bách nghệ · Tông môn · Tàng Kinh · Cài đặt. Cài đặt có thanh tab nhỏ: Nhật kí · Tọa độ · Quan hệ · Cài đặt.
- **Thời gian**: lịch Ngày/Tháng/Năm (1 năm = 12 tháng × 30 ngày), bắt đầu **Năm 500**, hiện trên thanh trạng thái.
- **Luân hồi** (Cài đặt, hoặc khi tọa hóa): random lại Linh căn, Thể chất, Xuất thân, giới tính, chỉ số, **bản đồ, địa danh, tên NPC** (đổi `S.seed`); mỗi lần +1% chỉ số/hiệu quả vĩnh viễn (`S.lh`).
- **Tông môn**: tab riêng; chưa gia nhập thì báo; đã gia nhập có các ô chức năng (nhiệm vụ, chức vụ, bổng lộc, kho cống hiến, đồng môn, linh mạch, rời tông). Nhiệm vụ ngẫu nhiên **không lặp lại**, gắn **tọa độ** bản đồ (tab Tọa độ có thể đi theo tọa độ). Xin nhập môn ở thẻ vị trí của tông môn trên bản đồ.
- **Tàng Kinh Các** là tab độc lập (học công pháp, nghiên cứu điển tịch). Công pháp/vũ khí chưa sở hữu bị ẩn khỏi tab Công pháp/Trang bị; Tàng Kinh Các chỉ hiện công pháp hợp cảnh giới.
- **Cảnh giới mới**: Luyện Hư, Hợp Thể, Đại Thừa, Độ Kiếp. Pháp bảo (63 món, 10 phẩm cấp), công pháp (~88, mỗi bộ có `realm` và phẩm giai), đan, thảo dược, yêu thú đều có bậc theo cảnh giới.
- **Bế quan**: nút 閉 trên thanh trạng thái mở cửa sổ chọn số năm. **Túi đồ** là cửa sổ nổi mở từ mọi nơi, không đổi tab.
- **Cửa tiệm theo địa điểm**: mỗi Thôn/Trấn/Thành/Phường thị có bộ tiệm, hàng, giá riêng (mở bằng nút "Vào phố" trên bản đồ).
- **Lịch luyện**: ~97 địa điểm; chiến đấu **theo lượt** ngay trong Lịch luyện → Khám phá (Ra đòn, Thủ thế, chiêu thức, Uống đan, Đào tẩu, Tự động; địch tụ lực mỗi 4 lượt); 41 sự kiện đánh nhau / kỳ ngộ mỗi cái chỉ gặp một lần mỗi kiếp.

## Bản V3 — thay đổi
- **Bỏ bản đồ**: tab Lịch luyện giờ có 3 tab con **Khám phá · Tọa độ · Sự kiện**. Di chuyển bằng tọa độ (x, y) hoặc chọn/tìm địa điểm trong danh sách.
- **222 tọa độ** (thế giới 2400×1560) và 7 loại thám hiểm mới: Hang động, Đảo hoang, Dược viên, Linh thạch mỏ, Cổ mộ, Di tích cổ, Cấm địa — mỗi loại có thưởng riêng (`siteBonus` trong `js_systems_actions.js`) và cảnh giới tối thiểu (`minRealm` trong `data_world.js`). Save cũ giữ thế giới cũ 97 địa điểm; nhân vật mới / Luân hồi dùng thế giới mới.
- **Lịch luyện** mất ngẫu nhiên 7 ngày – 6 tháng mỗi lần (`EXPLORE_MIN_DAYS` / `EXPLORE_MAX_DAYS`).
- **Túi đồ / Trang bị** dạng lưới ô nhỏ 7 cột (`js_views_grid.js`, `css_bag.css`).
- **Icon đan dược** mới: gộp trong 1 file `data_pillicons.js` (26 loại đan), xếp theo cảnh giới.

## Bản V4 — Trùng Đồng / Chí Tôn Cốt / Thần Hồn
- Thêm 2 ô trang bị **Trùng Đồng** và **Chí Tôn Cốt** (`data_equip.js`); thể chất **Trùng Đồng Vô Địch** và **Chí Tôn Cốt** tự nhận miễn phí món tương ứng. Có thể móc / đào từ kẻ địch vừa hạ, người quen (tab Quan hệ), thiên tài vừa sinh (sự kiện thế cục). Luật: `js_systems_organs.js`.
- Có 1 món: kẻ địch +10%. Đủ 2 món: mở thể chất **Song Tuyệt Chí Tôn Thể** (cộng dồn) + có thể nhận Căn Cốt; mỗi kiếp Luân hồi NPC mạnh thêm 10% (`S.nb`).
- Chỉ số mới **Thần Hồn** (`S.thanHon`): +1% mỗi lần Luân hồi. **Đã bỏ** cơ chế +1% toàn bộ chỉ số khi Luân hồi (`lhMul()` luôn = 1).

## Thêm nội dung
- Yêu thú, sự kiện, vật phẩm...: thêm dòng vào `data_*.js`. Cảnh giới mới: thêm ở cuối `REALMS` (+ yêu thú, trang bị).
- Công pháp: `data_skills.js` (có `realm`, `src`). Sự kiện đánh nhau/kỳ ngộ: `data_encounters.js`. Mẫu nhiệm vụ: `data_sect.js`.
- Đổi cấu trúc save: nâng cấp trong `upgradeV2()` (`js_systems_travel.js`) — save V1 tự được nâng cấp (vị trí được đặt lại vì bản đồ mới).

## Giấy phép
MIT

- **Video đột phá**: khai báo trong `data_videos.js` (cảnh giới đạt được → tên file .mp4 ở thư mục gốc: `vid_dotpha_trucco.mp4`, `vid_dotpha_kimdan.mp4`). Video phát toàn màn hình trước (chạm để bỏ qua), xong mới hiện màn "Đột phá" như cũ. Thêm video mới = thêm file + 1 dòng. Thiếu file thì bỏ qua.

- **Cân bằng v5.2** (`js_models_stats.js`): `STONE_MUL` (thu linh thạch), `TRAIN_RATE` (linh khí tu luyện), `GEAR_SHOP_MUL` (giá trang bị tiệm), `COD_STAT_P` (xác suất Cơ duyên tặng điểm chỉ số). Trang bị bậc Kim Đan+ chỉ bán ở Đại hội đấu giá (`auction` trong `js_systems_shop.js`). **Mỗi lần cập nhật: thêm mục vào ĐẦU `UPDATES` trong `data_updates.js`** — game tự hiện thông báo và ghi vào Nhật kí.

- **Công pháp v5.3**: `data_skills2.js` (sinh 10 hệ × 3 loại × 5 bậc + đặc biệt + Thần Thức). Icon dùng chung 1 ảnh `img_skills_sheet.jpg` (lưới 10×16, ô 128px; `k.ico` = hàng×10+cột). Nhân vật luôn random hoàn toàn, không chọn / trắc lại (`renderCreate` trong `js_views_create.js`).

- **Icon trang bị v5.4**: gộp trong `img_equips_sheet.jpg` (lưới 8 cột × 5 hàng, ô 128px). `e.ico` = hàng×8+cột, `e.fx` = bộ lọc màu CSS (xoay màu cho icon dùng lại). Bảng gán ở cuối `data_equip.js` (`W_ICO`, `ART_ICO`); trang bị mới thêm vào `NEW_GEAR`. Muốn dùng ảnh riêng cho một món: để file `img_equips_<id>.png` và không đặt `ico` (vd `thanh-ngoc-phi-kiem`).

- **v5.5 Quần / Giày / Aura**: `SLOTS` thêm `quan`, `giay`. Sheet icon giáp-quần-giày: `img_equips_sheet2.jpg` (8×8, ô 96px, `e.sh = 2`). Giày có `thanB` (cộng Thân Pháp, xem `thanNow`). Aura icon tối: bảng `EQ_AURA` (`"sheet:ô": màu`). Trần giảm sát thương trang bị: 70% (`gearDef`).

- **v5.6 Phi chu**: `SLOTS` thêm `phichu`; 10 phi chu trong `BOATS` (`data_equip.js`, sheet icon 3 = `img_equips_sheet3.jpg`, 5×2). `speed` nhân tốc độ di chuyển (`travelSpeed`), `skill` là kỹ năng chiến đấu riêng (`boatSkills()` nối vào `battleInit`; `SK()` tra được theo id `pc-<id phi chu>`).

## Khung giao diện mới (khung hệ thống mảnh)
- `css_frame.css` (nạp sau cùng) thay toàn bộ khung giấy đỏ cũ bằng khung vàng đồng + ngọc lục bảo, **giữa rỗng nhìn xuyên ra nền**: thanh trạng thái, khung nội dung, cửa sổ nổi, hộp thoại, màn tạo nhân vật.
- Ảnh: `img_ui_frame.png` (atlas 9 mảnh) + `img_ui_gem_{top,bottom,left,right}.png`. Chỉnh độ mảnh bằng `--fw`, độ trong bằng `--fill` (0 = trong hẳn) trong `css_frame.css`.
- Đã xóa ngôi sao Gemini ở góc ảnh `img_equips_sheet.jpg`.

- **v6.1 Giao chiến hội đồng**: `js_systems_combat.js` (luật: nhiều địch, Hiệp, thẻ chiêu, Kết lượt, Tự), `js_views_battlePanel.js` + `css_battle.css` (màn hình giao chiến `#battle`), `data_battle.js` (cấu hình). Cân bằng ở `BT_CFG` (số địch tối đa, hồi linh lực `MP_REGEN`, sức kẻ đi theo, hệ số đánh diện rộng `AOE`). Chiêu tấn công có `tgt`: `one` / `two` / `all`. Sự kiện có đồng bọn: `crew: ["tên", số lượng]` trong `data_encounters.js`.
- **Thay ảnh cảnh chiến đấu** (đè file cùng tên ở thư mục gốc, hoặc sửa `BATTLE_ART` trong `data_battle.js`): nền `bg_chientruong.jpg` (hoặc `bg_chientruong_<loại nơi>.jpg`); người chơi `img_battle_player_nam.png` / `_nu.png` (hoặc `img_battle_player_nam_luyen-khi.png` theo cảnh giới); kẻ địch `img_monsters_<tên>.png` như cũ, kẻ lạ dùng ảnh chung `img_battle_foe.png`. Thiếu ảnh thì hiện chữ Hán mờ.

- **v6.2 Nhân mạch**: `js_views_relationsPanel.js` (danh sách + hồ sơ NPC), `js_models_npcs.js` (`npcProfile`, `npcAvatar`, `npcQuote`), `data_relations.js` (`NPC_ART` ảnh avatar, `TALK_PER_YEAR`, `NPC_QUOTES`). Avatar nữ (nhân tộc, từ v6.6): `img_npc_nhan_nu.jpg` (lưới 6×5, ô vuông 192px, hàng = cảnh giới × số hàng / 10); còn giữ Long tộc `img_npc_long.jpg` (5×6), Lộc tộc `img_npc_loc.jpg` (6×5) và hồ tộc `img_npc_nuho.jpg` (7×5). Thêm avatar nam: tạo ảnh lưới rồi điền `NPC_ART.male`. Lượt trò chuyện lưu ở `S.rel[id].talk = { y: năm, n: số lần }`.

- **v7.0 Chủng tộc**: `data_races.js` (`RACES`, `RACE()`, `raceAvatar`, `playerAvatar`). Hệ số tộc nhân vào `maxHp / maxLife / atk / qiMul / stoneCost / price` (js_models_stats.js), `than/van` khởi điểm ở `createPlayer`. `S.race`, `S.avCol` lưu trong save (save cũ = Nhân tộc). NPC: `npcRace(id)` trong js_models_npcs.js. Thêm tộc mới: thêm 1 dòng vào `RACES`.

- **v8.0 Giao diện gọn + Công + Ngự linh**: `css_compact.css` (nạp sau cùng; chỉnh `--fw`, `--tb`, `--nb`; tab cuộn ngang). Công = (thuần công gốc + `e.atkF`) × (1 + `atkPct()`), hằng số `ATK_DIV`, `ATK_FLAT_K`, `ATK_PCT_SHARE`, `ATK_PCT_CAP` ở `js_models_arts.js`; độ trâu quái theo cảnh giới `MON_HP_REALM` ở `js_models_stats.js`. Ngự linh: `data_pets.js` (linh thú `PET_LINH`, chiêu `PET_SKILLS`, huyết mạch, `PET_ART`), `js_models_pets.js`, `js_systems_pets.js` (móc vào `js_systems_combat.js`, `tick()`), `js_views_petPanel.js` (thêm tab: sửa `PET_SUB` hoặc mảng `tabs` trong `floatPet()`). Save: `S.pets`.
