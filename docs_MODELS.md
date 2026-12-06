# Mô hình dữ liệu

## Lớp dữ liệu (`data_*.js`) — nội dung tĩnh, chỉ sửa số liệu
| File | Mô hình | Trường chính |
|---|---|---|
| realms | Cảnh giới | name, layers, need, life, hp |
| monsters | Yêu thú | name, minRealm, atk, hp, loot |
| events | Sự kiện | text, qi, stone, hurt? |
| items | Vật phẩm | id, name, desc, price, only? |
| origins | Xuất thân | name, desc, stone, gong, cờ (cp, tuy, hunted, weapon, hide, market, sect, than, van, life) |
| roots | Linh căn | name, w, speed, dmg, brk, pill, hidden? |
| pills | Đan dược | id, name, group, fx, val, realm, price, only?, at? |
| herbs | Thảo dược | id, name, type (main/aux), price, realm |
| recipes | Đan phương | pill, main, aux, base, learn |
| fires | Hỏa chủng | name, price, q (tỉ lệ phẩm chất) |
| skills | Công pháp | id, name, kind (main/aux), src (common/sect/rare/demonic), elem (0 Kim…4 Hỏa), main: qi/hp/thuc/realm/ngo · aux: sub/mult/mp/cd/val/dur/hpCost/fx · học: price/gong/clan/ngo/ma |
| physiques | Thể chất | name, w, qi, hp, dmg, def, stone, tam + hệ số/cờ mở rộng (xem đầu file) |

## Lớp model (`js_models_*.js`) — không vẽ giao diện, không ghi log
- `storage.js` lưu/tải save (`SAVE_KEY`)
- `state.js` giữ `S` (người chơi) và `P` (lựa chọn tạo nhân vật)
- `catalog.js` tra cứu: `R()` cảnh giới, `O()` xuất thân, `RT()` linh căn, `PH()` thể chất, `px(k)`, `pick()`, `shopItems()`
- `stats.js` chỉ số suy ra: `maxHp`, `atk`, `qiMul`, `need`, `price`...
- `alchemy.js` phẩm chất đan (`QUAL`), tỉ lệ luyện đan, Đan Độc
- `skills.js` tra cứu công pháp: `mainSk()`, `mast()`, `mainQi()` (có phạt lệch hệ), `thuc()`, `thanNow()`, `maxMp()`, `learnInfo()`, `skillInit()`
- `player.js` `createPlayer()` dựng đối tượng người chơi

### Người chơi `S`
`started, origin, root, phys` (chỉ số mục trong data) · `realm, layer, qi, age, hp, life` · `stone, gong` · `can, than, thuc, van` (căn cốt, thân pháp, thần thức, khí vận) · `bonus, awake, dead` · `toxin` (Đan Độc 0-100), `bag` (đan trong túi, khóa `id:phẩm`), `herbs`, `recipes`, `furnace`, `fire`, `buff`, `tuyUsed`, `lifeUsed`, `nhan` · `hpBonus, ma, suppress, corpse` · công pháp: `elem` (-1 = Tạp Linh Căn), `main`, `aux[]`, `skills{id:{lv,xp}}`, `chinh` (Chính Khí), `scrolls[]` (tàn quyển đã nhặt)

## Luồng
`views` đọc `models`, gọi `systems` khi bấm nút → `systems` đổi `S`, gọi `save()` và `render()`.

## Công pháp & thần thông (`data/skills.js`, `js/systems/skills.js`)
- **Tâm pháp chủ tu** (1 bộ): nhân tốc độ tu luyện, cộng khí huyết/Thần Thức theo tầng, quyết định hệ linh lực. Lệch hệ với Linh Căn → tu luyện ×0.5 (Tạp Linh Căn miễn).
- **Chiêu thức** (4 chỗ, +1 ở Kim Đan, +1 ở Hóa Thần): công kích, phòng ngự, thân pháp (nội tại), bí thuật. Tự động dùng trong chiến đấu, tiêu hao linh lực mỗi trận (`maxMp()`) và có hồi chiêu.
- **Thông thạo** 4 cấp (`MAST`): hiệu quả ×1/1.2/1.5/2; Đại Thành mở Choáng/Thiêu đốt; Viên Mãn giảm hồi chiêu 1 hiệp và mở Ý Cảnh (15% chí mạng ×1.5). Lên cấp bằng dùng trận hoặc tốn linh khí ở bảng Công pháp.
- **Nguồn học**: phổ thông (linh thạch) · tông môn/gia tộc (cống hiến hoặc xuất thân Thế Gia) · bí kíp hiếm (Ngộ Tính + linh thạch, hoặc tàn quyển Kỳ Ngộ miễn phí) · ma công (tăng Ma Khí, giảm Chính Khí).
- **Tẩu Hỏa Nhập Ma**: tâm pháp vượt cảnh giới/Ngộ Tính (`unfit`) → mỗi lần tu luyện có nguy cơ, mất 30% khí huyết và 1 tầng.
- **Tán Công Trùng Tu**: đổi tâm pháp (trừ khi đang tu `Dẫn Khí Nhập Môn`) → mất tâm pháp cũ và 1 tầng; giữ Căn Cốt, Ngộ Tính.
- **Ngũ hành**: Kim→Mộc→Thổ→Thủy→Hỏa→Kim, khắc hệ +25% sát thương (yêu thú có `elem`).

## Tên NPC (`data/names.js`, `js/models/names.js`)
`npcName(group)` trả về tên từ kho (nhóm `chinhNam`, `chinhNu`, `daoHieu`, `ma`, `phat`, `luyen`, `thuong`, `pham`) hoặc ghép ngẫu nhiên từ `NAME_PARTS`. Hiện dùng đặt tên Sát Thủ Truy Sát (nhóm `ma`) và Kiếm Tu Khiêu Chiến (nhóm `chinhNam`/`chinhNu`).

## Địa danh (`data/places.js`, `js/models/places.js`)
`placeName(group)` (nhóm `lang`, `thanh`, `phuong`, `chinh`, `ma`, `trungLap`, `yeu`, `sonMach`, `biCanh`) lấy tên từ kho hoặc ghép `[Tính từ][Địa hình][Hậu tố]`. `exploreSpot()` chọn nơi lịch luyện theo cảnh giới. Nhân vật mới có `S.home` (quê) và `S.sectName` (tông môn ký danh, nếu có).


## Bổ sung V2 (tất cả file nằm phẳng ở thư mục gốc)
| File | Nội dung |
|---|---|
| data_shops | SHOP_TYPES, SHOP_BY_KIND — loại tiệm theo Thôn/Trấn/Thành/Phường |
| data_sect | SECT_RANKS, SECT_TILES, MISSION_TPLS (mẫu nhiệm vụ) |
| data_encounters | ENCOUNTERS — sự kiện đánh nhau / kỳ ngộ, không lặp (`S.seenEv`) |
| js_models_world | `buildWorld(seed)` — bản đồ, địa danh, NPC, tiệm theo seed (`S.seed`) |
| js_models_npcs / shops | NPC + quan hệ; tiệm & giá theo nơi |
| js_systems_time | lịch Ngày/Tháng/Năm từ `S.clock` (bắt đầu Năm 500) |
| js_systems_combat | chiến đấu theo lượt (`S.battle`) |
| js_systems_missions | nhiệm vụ tông môn không lặp (`S.msDone`) gắn tọa độ |
| js_systems_reincarnate | Luân hồi: `S.lh`+1, random lại nhân vật & seed bản đồ |
| js_views_float | cửa sổ nổi Túi đồ / Tiệm / Bế quan |
