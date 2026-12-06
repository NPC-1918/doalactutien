// ====== TÔNG MÔN ======
// Chức vụ: need = tổng cống hiến đã kiếm được · realm = cảnh giới tối thiểu · stipend = bổng lộc mỗi năm (linh thạch, nhân (cảnh giới+1)²)
const SECT_RANKS = [
  { name: "Ký danh đệ tử", need: 0, realm: 0, stipend: 5 },
  { name: "Ngoại môn đệ tử", need: 60, realm: 1, stipend: 12 },
  { name: "Nội môn đệ tử", need: 400, realm: 2, stipend: 30 },
  { name: "Chân truyền đệ tử", need: 2500, realm: 3, stipend: 80 },
  { name: "Trưởng lão", need: 15000, realm: 5, stipend: 200 },
  { name: "Thái thượng trưởng lão", need: 80000, realm: 7, stipend: 500 },
];
// Các ô chức năng trong tab Tông môn
const SECT_TILES = [
  { id: "mission", ico: "令", name: "Nhiệm vụ tông môn", desc: "Nhận nhiệm vụ, đi theo tọa độ trên bản đồ" },
  { id: "rank", ico: "階", name: "Chức vụ & thăng cấp", desc: "Cống hiến, địa vị trong tông" },
  { id: "stipend", ico: "祿", name: "Lĩnh bổng lộc", desc: "Mỗi năm một lần theo chức vụ" },
  { id: "store", ico: "庫", name: "Kho cống hiến", desc: "Đổi cống hiến lấy linh thạch, đan dược, thảo dược" },
  { id: "mates", ico: "友", name: "Đồng môn", desc: "Trưởng lão, sư huynh đệ trong tông" },
  { id: "train", ico: "脈", name: "Linh Mạch tu luyện", desc: "Tu luyện gấp ba tại linh mạch tông môn" },
  { id: "leave", ico: "離", name: "Rời tông môn", desc: "Mất toàn bộ cống hiến" },
];
// Mẫu nhiệm vụ. Mỗi cặp (mẫu, địa điểm) chỉ xuất hiện MỘT lần trong một kiếp (S.msDone), nên nhiệm vụ không lặp lại.
// where: loại địa điểm đến · type: fight | gather | deliver | investigate · mul: độ mạnh địch · g/s: hệ số cống hiến / linh thạch · minRealm
const MISSION_TPLS = [
  { id: "tramyeu", name: "Trảm yêu", where: ["sonMach", "yeu"], type: "fight", mul: 1.2, g: 1, s: 1, text: p => `Yêu thú hoành hành quanh ${p}. Hãy tới đó trảm yêu trừ hại.` },
  { id: "haithuoc", name: "Hái linh dược", where: ["sonMach", "biCanh"], type: "gather", mul: 1.3, g: 0.8, s: 0.8, text: p => `Tông môn cần linh dược mọc ở ${p}. Có thể có yêu thú canh giữ.` },
  { id: "guithu", name: "Đưa mật thư", where: ["lang", "thanh", "chinh", "trungLap"], type: "deliver", g: 0.7, s: 0.7, text: (p, n) => `Đưa mật thư của tông môn đến ${n || "người nhận"} ở ${p}.` },
  { id: "hotong", name: "Hộ tống thương đội", where: ["lang", "thanh", "phuong"], type: "fight", mul: 1.3, g: 1.1, s: 1.4, text: p => `Hộ tống thương đội đến ${p}. Dọc đường có thể gặp cướp.` },
  { id: "diet_ma", name: "Diệt ma tu", where: ["ma", "sonMach", "biCanh"], type: "fight", mul: 1.6, g: 1.7, s: 1.5, minRealm: 1, text: p => `Ma tu ẩn náu ở ${p}, gây họa cho dân chúng. Tiêu diệt chúng.` },
  { id: "dieutra", name: "Điều tra dị tượng", where: ["biCanh", "sonMach", "yeu"], type: "investigate", mul: 1.4, g: 1.2, s: 1.1, text: p => `Có dị tượng linh khí tại ${p}. Hãy đến điều tra.` },
  { id: "thamdich", name: "Do thám địch tông", where: ["ma", "chinh"], type: "investigate", mul: 1.5, g: 1.3, s: 1.2, minRealm: 1, text: p => `Do thám động tĩnh của ${p}, tránh để bị phát hiện.` },
  { id: "cuunguoi", name: "Cứu đồng môn", where: ["sonMach", "biCanh", "lang"], type: "fight", mul: 1.3, g: 1.4, s: 1, text: p => `Đồng môn bị vây hãm gần ${p}. Mau đến cứu viện.` },
  { id: "giaodich", name: "Giao dịch bí mật", where: ["phuong", "thanh"], type: "deliver", g: 0.9, s: 1.6, text: p => `Mang vật phẩm của tông môn đến ${p} giao dịch với thương nhân.` },
  { id: "tuanra", name: "Tuần tra biên giới", where: ["lang", "sonMach", "yeu"], type: "investigate", mul: 1.1, g: 0.9, s: 0.9, text: p => `Tuần tra khu vực ${p} để đảm bảo bình yên.` },
];
