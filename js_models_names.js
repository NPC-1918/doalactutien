// Tạo tên NPC: lấy từ kho (data/names.js) hoặc ghép ngẫu nhiên
const oneOf = a => a[rnd(0, a.length - 1)];
const genName = () => `${oneOf(NAME_PARTS.ho)} ${Math.random() < 0.6 ? oneOf(NAME_PARTS.dem) + " " : ""}${oneOf(NAME_PARTS.ten)}`; // Họ [Đệm] Tên
const genTitle = () => `${oneOf(NAME_PARTS.dem)} ${oneOf(NAME_PARTS.dem)} ${oneOf(NAME_PARTS.hau)}`; // Đạo hiệu theo hậu tố cảnh giới
// group: chinhNam | chinhNu | daoHieu | ma | phat | luyen | thuong | pham. 70% lấy từ kho, 30% ghép mới (nhóm tên đạo hiệu/ma ghép theo hậu tố)
function npcName(group) {
  if (Math.random() < 0.7) return oneOf(NPC_NAMES[group]);
  return group === "daoHieu" || group === "ma" || group === "phat" ? genTitle() : genName();
}
