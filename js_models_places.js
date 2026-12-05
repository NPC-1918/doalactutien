// Tạo tên địa danh: lấy từ kho (data/places.js) hoặc ghép ngẫu nhiên [Tính từ] [Địa hình] [Hậu tố]
// group: lang | thanh | phuong | chinh | ma | trungLap | yeu | sonMach | biCanh
function placeName(group) {
  if (Math.random() < 0.7) return oneOf(PLACES[group]);
  return `${oneOf(PLACE_PARTS.tt)} ${oneOf(PLACE_PARTS.dh)} ${oneOf(PLACE_SUFFIX[group])}`.trim();
}
// Nơi lịch luyện: sơn mạch/rừng rậm; từ Trúc Cơ trở lên có 40% vào bí cảnh/cổ mộ
const exploreSpot = () => {
  const h = typeof here === "function" && S.pos != null ? here() : null; // đang đứng ở nơi hoang dã trên bản đồ thì lấy luôn tên nơi đó
  return h && WILD_KINDS.includes(h.kind) ? h.name : placeName(S.realm >= 2 && Math.random() < 0.4 ? "biCanh" : "sonMach");
};
