// ====== KHO TÊN ĐỊA DANH (chia theo nhóm) + bộ phận ghép tên ngẫu nhiên ======
const PLACES = {
  lang: ["Ngưu Gia Thôn", "Thất Huyền Thôn", "Thanh Ngưu Trấn", "Lạc Diệp Thôn", "Đào Hoa Thôn", "Hạnh Hoa Thôn", "Thạch Thôn", "Thảo Miếu Thôn", "Thiết Sơn Thôn", "Bạch Dương Thôn", "Thanh Thủy Trấn", "Lạc Hà Trấn", "Phong Lâm Trấn", "Thái Bình Trấn", "Thanh Khê Thôn", "Vọng Nguyệt Thôn", "Tịch Tĩnh Thôn", "Tiểu Hà Thôn", "Khê Đầu Thôn", "Sơn Cước Thôn"],
  thanh: ["Thiên Nam Thành", "Lạc Dương Thành", "Trường An Thành", "Thanh Vân Thành", "Hoàng Phong Thành", "Thiên Tinh Thành", "Vạn Bảo Thành", "Bạch Đế Thành", "Thiên Thủy Thành", "Cự Kình Thành", "Phong Đô Thành", "Huyết Sát Thành", "Vô Song Thành", "Thần Võ Thành", "Đế Đô Thành"],
  phuong: ["Thái Nam Cốc", "Hắc Phong Phường Thị", "Vạn Bảo Lâu", "Thiên Cơ Các", "Đấu Giá Hội Bách Bảo", "Quỷ Thị (Chợ Ma)", "Ám Ảnh Hắc Thị", "U Minh Phường Thị", "Tụ Bảo Trai", "Kỳ Trân Các"],
  chinh: ["Thanh Vân Môn", "Thục Sơn Kiếm Phái", "Côn Lôn Phái", "Thái Nhất Môn", "Lăng Tiêu Các", "Thiên Kiếm Tông", "Vạn Pháp Môn", "Băng Tâm Cốc", "Dược Vương Cốc", "Thiên Âm Tự", "Lôi Âm Tự", "Tinh Thần Điện", "Huyền Thiên Tông", "Tử Dương Quan", "Ngọc Thanh Cung", "Bích Du Cung", "Cửu Hoa Sơn", "Linh Thú Sơn Trang", "Thần Binh Các", "Đan Đỉnh Phái"],
  ma: ["Huyết Sát Tông", "Quỷ Vương Tông", "Hợp Hoan Phái", "Vạn Độc Môn", "Âm Quỷ Tông", "Thiên Ma Giáo", "Bạch Cốt Quan", "Luyện Thi Phái", "Huyết Hà Giáo", "Ma Hồn Điện", "Cửu U Cung", "Thất Sát Môn", "Hắc Phong Trại", "Tu La Điện", "Phệ Hồn Tông"],
  trungLap: ["Vân Du Tông", "Bồng Lai Tiên Đảo", "Thiên Cơ Môn", "Tàng Kiếm Sơn Trang", "Vô Cực Cung", "Tiêu Dao Phái", "Tinh Hải Các"],
  yeu: ["Vạn Yêu Cốc", "Thiên Yêu Cung", "Bạch Hổ Lĩnh", "Thanh Khâu Hồ Tộc", "Chân Long Đảo", "Phượng Hoàng Ngô Đồng Lâm", "Huyền Vũ Thâm Uyên"],
  sonMach: ["Thập Vạn Đại Sơn", "Ma Thú Sơn Mạch", "Hắc Ám Sâm Lâm", "Vạn Độc Chướng Khí Lâm", "Lạc Nhật Sơn Mạch", "Băng Phong Tuyết Vực", "Hỏa Diệm Sơn Cốc", "Tử Vong Chiểu Trạch"],
  biCanh: ["Huyết Sắc Cấm Địa", "Trụy Ma Cốc", "Vẫn Tiên Cốc", "Thái Cổ Chiến Trường", "Đế Lăng Cổ Mộ", "Vạn Kiếm Trủng", "U Minh Quỷ Vực", "Hư Thiên Điện", "Côn Lôn Khư", "Bất Chu Sơn Phế Tích", "Băng Hỏa Lưỡng Nghi Nhãn", "Tỏa Yêu Tháp", "Vô Tận Hỏa Vực", "Luân Hồi Hải", "Vực Ngoại Thiên Trường"],
  hangDong: ["Hắc Phong Động", "Bích Thủy Động", "Vạn Cốt Động", "Linh Tuyền Động", "Thạch Nhũ Động", "Tử Hà Động", "Ngọc Hồ Động", "Huyền Băng Động", "Xích Viêm Động", "Bạch Ngọc Động", "U Minh Động", "Thiên Cơ Động", "Long Tiềm Động", "Tuyệt Vân Động"],
  daoHoang: ["Vô Danh Đảo", "Hải Yến Đảo", "Quy Linh Đảo", "Bích Ba Đảo", "Huyền Quy Đảo", "Ngọc Trụ Đảo", "Thất Tinh Đảo", "Lạc Hà Đảo", "Phi Vân Đảo", "Kình Ngư Đảo", "Tử Trúc Đảo", "Tuyết Linh Đảo"],
  duocVien: ["Bách Thảo Viên", "Linh Chi Cốc", "Vạn Dược Viên", "Tử Hà Dược Điền", "Thanh Diệp Cốc", "Hạnh Lâm Dược Viên", "Cửu Diệp Linh Viên", "Hồi Xuân Cốc", "Ngọc Lộ Dược Viên", "Thiên Thảo Cốc"],
  moLinh: ["Hắc Thạch Khoáng", "Linh Mạch Khoáng", "Xích Tinh Khoáng", "Bạch Ngọc Khoáng", "Thanh Kim Khoáng", "Huyền Thiết Khoáng", "Tử Tinh Khoáng", "Lạc Thạch Khoáng", "Thiên Ngân Khoáng", "Địa Tâm Khoáng"],
  coMo: ["Vô Danh Cổ Mộ", "Hoàng Tuyền Mộ", "Thiên Tử Mộ", "Bạch Cốt Mộ", "Tướng Quân Mộ", "Cổ Tu Sĩ Mộ", "Vong Linh Mộ", "Huyền Quan Mộ", "Địa Cung Cổ Mộ", "Thạch Quan Trủng", "Hắc Long Mộ", "Tàn Hồn Mộ"],
  diTich: ["Thượng Cổ Tế Đàn", "Tàn Phá Tiên Môn", "Cổ Chiến Địa", "Phế Tích Thiên Cung", "Cổ Truyền Tống Trận", "Thái Cổ Thạch Điện", "Hoang Cổ Tế Đài", "Thiên Kiếm Di Chỉ", "Cổ Đan Phòng", "Vẫn Lạc Tiên Thành", "Tàng Kinh Phế Tháp"],
  camDia: ["Cửu U Cấm Địa", "Vạn Quỷ Uyên", "Thiên Kiếp Chi Địa", "Tuyệt Linh Vực", "Huyết Hà Cấm Khu", "Hư Không Liệt Khích", "Thần Ma Chiến Trường", "Vĩnh Dạ Cấm Địa"],
};
const PLACE_PARTS = {
  tt: ["Thanh", "Huyền", "Tử", "Thiên", "U", "Huyết", "Vạn", "Thái", "Cửu", "Băng", "Hỏa", "Lôi", "Phong", "Vân", "Linh", "Thần", "Ma", "Quỷ", "Tiên", "Cổ", "Lạc", "Vọng", "Tĩnh", "Hắc", "Bạch"],
  dh: ["Vân", "Sơn", "Hà", "Hải", "Cốc", "Lâm", "Đảo", "Vực", "Uyên", "Trạch", "Lĩnh", "Phong", "Đàm", "Động", "Khê", "Nguyên", "Mạc", "Thạch", "Trủng", "Khư"],
  hau: ["Thôn", "Trấn", "Thành", "Môn", "Phái", "Tông", "Các", "Điện", "Cung", "Tự", "Cốc", "Bí Cảnh", "Cấm Địa", "Phường Thị", "Sơn Trang"],
};
// Hậu tố hợp lý cho từng nhóm khi ghép tên mới
const PLACE_SUFFIX = { lang: ["Thôn", "Trấn"], thanh: ["Thành"], phuong: ["Phường Thị", "Các"], chinh: ["Môn", "Phái", "Tông", "Các", "Cung", "Tự"], ma: ["Tông", "Môn", "Điện", "Cung"], trungLap: ["Cung", "Các", "Sơn Trang"], yeu: ["Cốc", "Đảo"], sonMach: [""], biCanh: ["Bí Cảnh", "Cấm Địa", "Cốc"], hangDong: ["Động", "Huyệt"], daoHoang: ["Đảo"], duocVien: ["Dược Viên", "Cốc"], moLinh: ["Khoáng", "Mỏ"], coMo: ["Mộ", "Trủng", "Lăng"], diTich: ["Di Chỉ", "Phế Tích", "Tế Đàn"], camDia: ["Cấm Địa", "Uyên", "Vực"] };
