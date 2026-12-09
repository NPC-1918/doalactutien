// Tạo tên NPC: lấy từ kho (data/names.js) hoặc ghép ngẫu nhiên
const oneOf = a => a[rnd(0, a.length - 1)];
const genName = () => `${oneOf(NAME_PARTS.ho)} ${Math.random() < 0.6 ? oneOf(NAME_PARTS.dem) + " " : ""}${oneOf(NAME_PARTS.ten)}`; // Họ [Đệm] Tên
const genTitle = () => `${oneOf(NAME_PARTS.dem)} ${oneOf(NAME_PARTS.dem)} ${oneOf(NAME_PARTS.hau)}`; // Đạo hiệu theo hậu tố cảnh giới
// group: chinhNam | chinhNu | daoHieu | ma | phat | luyen | thuong | pham. 70% lấy từ kho, 30% ghép mới (nhóm tên đạo hiệu/ma ghép theo hậu tố)
const NPC_GRP = {}; // tên NPC vừa tạo → nhóm (để biết giới tính / tộc khi vẽ ảnh giao chiến)
function npcName(group) {
  const n = Math.random() < 0.7 ? oneOf(NPC_NAMES[group]) : (group === "daoHieu" || group === "ma" || group === "phat" ? genTitle() : genName());
  NPC_GRP[n] = group; return n;
}
