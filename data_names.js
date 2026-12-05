// ====== KHO TÊN NPC (chia theo nhóm) + bộ phận ghép tên ngẫu nhiên ======
const NPC_NAMES = {
  chinhNam: ["Lục Thanh Phong", "Vân Tiêu", "Lăng Tiêu Tử", "Diệp Vô Khuyết", "Cố Trường Sinh", "Mộ Dung Tuyết", "Thẩm Lãng", "Tần Vũ", "Sở Nam", "Hàn Lập", "Lý Trường An", "Bạch Tử Họa", "Trương Tiểu Phàm", "Tiêu Viêm", "Lâm Động", "Trần Bình An", "Ninh Khuyết", "Phương Hàn", "Tống Thư Hàng", "Mạnh Hạo"],
  chinhNu: ["Tô Nhược Tuyết", "Lâm Thanh Nhi", "Diệp Khuynh Thành", "Lãnh Như Sương", "Mộ Dung Yên", "Liễu Như Yên", "Sở Linh Nhi", "Hạ Tử Yên", "Bạch Thiển", "Lục Tuyết Kỳ", "Bích Dao", "Vân Vận", "Nạp Lan Yên Nhiên", "Tiêu Huân Nhi", "Cơ Tử Nguyệt", "An Diệu Y", "Thẩm Băng Tâm", "Tần Mộng Dao", "Hoa Thiên Cốt", "Phượng Cửu"],
  daoHieu: ["Thanh Hư Chân Nhân", "Huyền Cơ Tử", "Tử Dương Đạo Trưởng", "Thái Ất Chân Quân", "Vô Cực Lão Tổ", "Thiên Kiếm Thượng Nhân", "Ngọc Thanh Tiên Tử", "Băng Tâm Tiên Tử", "Tĩnh Thủy Sư Thái", "Linh Hư Đạo Nhân"],
  ma: ["Huyết Lệ", "Lệ Phi Vũ", "Mặc Lão Ma", "Độc Cô Cầu Bại", "Âm Cửu U", "Quỷ Lệ", "U Minh Lão Quái", "Xích Huyết Ma Quân", "Hắc Bạch Vô Thường", "Thiên Sát Ma Tôn", "Vạn Độc Đồng Tử", "Bạch Cốt Phu Nhân", "Mị Ảnh Yêu Nữ", "Huyết Y Lâu Chủ", "Đoạn Hồn Sứ", "Khô Lâu Đạo Nhân", "Ma Tâm Lão Tổ", "Dạ Vô Thường", "Thất Sát Ma Quân", "Phệ Hồn Lão Quái"],
  phat: ["Huyền Từ Đại Sư", "Không Kiến Thần Tăng", "Vô Hoa Thiền Sư", "Huệ Năng Hòa Thượng", "Pháp Hải", "Đường Tăng", "Đạt Ma Lão Tổ", "Tịnh Tâm Tiểu Sa Di", "Giác Viễn Đại Sư", "Minh Ngộ Thiền Sư", "Từ Hàng Đạo Nhân", "Phổ Độ Thiền Sư", "Vô Tướng Thần Tăng", "Bất Không Hòa Thượng", "Diệt Tuyệt Sư Thái"],
  luyen: ["Dược Trần", "Âu Dã Tử", "Mặc Cư Nhân", "Đan Dương Tử", "Hỏa Vân Tà Thần", "Thiên Cơ Lão Nhân", "Bách Hiểu Sinh"],
  thuong: ["Tiền Đa Đa", "Vạn Tam Thiên", "Kim Bất Hoán", "Phú Quý Ông", "Nhã Phi", "Bảo Các Chủ", "Hắc Tâm Lão Bản"],
  pham: ["Vương Nhị Cẩu", "Trương Thiết Ngưu", "Lý Đại Thẩm", "Triệu Lão Hán", "Lưu A Mão", "Tiểu Thúy", "Đại Tráng", "Nhị Nha"],
};
const NAME_PARTS = {
  ho: ["Lý", "Vương", "Trương", "Lưu", "Trần", "Dương", "Triệu", "Hoàng", "Chu", "Ngô", "Tô", "Diệp", "Lâm", "Sở", "Tần", "Hàn", "Mộ Dung", "Âu Dương", "Thượng Quan", "Độc Cô", "Bách Lý", "Tư Mã", "Cố", "Thẩm", "Bạch", "Lục", "Vân", "Tiêu", "Mặc", "Ninh"],
  dem: ["Thanh", "Vô", "Trường", "Tử", "Thiên", "Huyền", "Ngọc", "Minh", "Vân", "Linh", "Tuyết", "Băng", "Huyết", "U", "Dạ", "Tĩnh", "Nhược", "Khuynh", "Mộng", "Phi"],
  ten: ["Phong", "Vũ", "Sinh", "Tâm", "Nhi", "Tuyết", "Thành", "Lãng", "Hàn", "Viêm", "Động", "An", "Khuyết", "Sương", "Yên", "Lệ", "Hồn", "Sát", "Đạo", "Tiên"],
  hau: ["Đạo Nhân", "Chân Nhân", "Thượng Nhân", "Lão Tổ", "Tiên Tử", "Ma Quân", "Yêu Vương", "Đại Sư", "Cư Sĩ", "Tán Nhân"],
};
