export const mockProducts = [
  {
    id: "p01", title: "Sầu riêng Ri6 Hạt Lép", description: "Sầu riêng cắt rụng, bao ăn bao sượng",
    price: 120000, farmer_id: "f1", farmer_name: "Bác Tư Sầu Riêng",
    image_url: "/images/saurieng.png", ai_badge: "PASS", ai_comment: "Sầu riêng đạt độ chín tốt, gai đều, vỏ xanh ngả vàng chứng tỏ chín tự nhiên.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString()
  },
  {
    id: "p02", title: "Thanh Long Ruột Đỏ Bình Thuận", description: "Chín mọng, ngọt đậm đà, thu hoạch tại vườn",
    price: 35000, farmer_id: "f2", farmer_name: "Tư Long Bình Thuận",
    image_url: "/images/thanhlong.png", ai_badge: "PASS", ai_comment: "Trái bóng đẹp đạt chuẩn loại 1.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString()
  },
  {
    id: "p03", title: "Vải Thiều Lục Ngạn", description: "Cùi dày, hạt nhỏ, vị ngọt thanh mát",
    price: 45000, farmer_id: "f3", farmer_name: "HTX Trái Cây Lục Ngạn",
    image_url: "/images/vaithieu.png", ai_badge: "PASS", ai_comment: "Màu sắc gai nhẵn bóng đặc trưng của Vải Thiều.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString()
  },
  {
    id: "p04", title: "Cà Phê Arabica Chế Biến Ướt", description: "Cà phê Arabica Lâm Đồng, sơ chế ướt, hạt sàn 18",
    price: 180000, farmer_id: "f4", farmer_name: "Nông trại Min",
    image_url: "/images/caphe.png", ai_badge: "PASS", ai_comment: "Tỷ lệ hạt đồng đều trên 95%, không lẫn tạp chất.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
  },
  {
    id: "p05", title: "Chè Shan Tuyết Cổ Thụ Hà Giang", description: "1 búp 1 lá non, thu hái bằng tay từ cây cổ thụ 300 năm",
    price: 550000, farmer_id: "f5", farmer_name: "Mai Sương",
    image_url: "/images/cheshantuyet.png", ai_badge: "PASS", ai_comment: "Lông tuyết lấm tấm trên búp chè chứng nhận giống Shan Tuyết nguyên bản.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString()
  },
  {
    id: "p06", title: "Xoài Cát Hòa Lộc Vĩnh Long", description: "Hàng loại 1 (VIP), size trên 500g/trái, ngọt lịm thơm phức",
    price: 65000, farmer_id: "f6", farmer_name: "Hợp tác xã nông nghiệp Miền Tây",
    image_url: "https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=600&auto=format&fit=crop", ai_badge: "PASS", ai_comment: "Xoài da láng không tỳ vết, chín tự nhiên 100%.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString()
  },
  {
    id: "p07", title: "Bơ Sáp Đắk Lắk", description: "Bơ sáp loại 1",
    price: 35000, farmer_id: "f7", farmer_name: "Bơ Sáp Tây Nguyên",
    image_url: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=600&auto=format&fit=crop", ai_badge: "WARN", ai_comment: "Đặc điểm nhận diện bơ sáp chuẩn, tuy nhiên nên để 2 ngày cho chín mềm.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString()
  },
  {
    id: "p08", title: "Dưa Hấu Long An Không Hạt", description: "Trọng lượng 3-4kg/trái, ngọt nước, mỏng vỏ",
    price: 18000, farmer_id: "f8", farmer_name: "Vựa Dưa Long An",
    image_url: "/images/thanhlong.png", ai_badge: "PASS", ai_comment: "Vỏ đều, có vết cắt cuống còn mới.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString()
  },
  {
    id: "p09", title: "Cà Rốt Đà Lạt Sạch", description: "Trồng hữu cơ sinh học, ngọt bùi",
    price: 22000, farmer_id: "f9", farmer_name: "Farm Sạch Chú Chín",
    image_url: "/images/caphe.png", ai_badge: "PASS", ai_comment: "Rễ cà rốt còn đất bùn đặc trưng của canh tác tự nhiên.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString()
  },
  {
    id: "p10", title: "Chanh Dây Tím Mộc Châu", description: "Vỏ nhăn tự nhiên",
    price: 25000, farmer_id: "f10", farmer_name: "Nông Sản Vùng Cao",
    image_url: "/images/vaithieu.png", ai_badge: "PASS", ai_comment: "Màu nhăn vừa phải báo hiệu chất lượng tốt nhất.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 1).toISOString()
  },
  {
    id: "p11", title: "Măng Cụt Lái Thiêu", description: "Đầu mùa, mỏng vỏ",
    price: 75000, farmer_id: "f11", farmer_name: "Cô Ba Trái Cây",
    image_url: "/images/saurieng.png", ai_badge: "PASS", ai_comment: "Trái măng đẹp.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString()
  },
  {
    id: "p12", title: "Nho Ninh Thuận", description: "Chùm lớn, không hạt",
    price: 35000, farmer_id: "f12", farmer_name: "Vườn Nho Phan Rang",
    image_url: "/images/cheshantuyet.png", ai_badge: "WARN", ai_comment: "Lẫn một vài quả nhỏ ở cuối chùm, tuy nhiên chất lượng và độ ướt đạt chuẩn.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 9).toISOString()
  },
  {
    id: "p13", title: "Khoai Lang Mật Tà Nung", description: "Mật chảy dính tay, siêu ngọt nướng cực đã",
    price: 28000, farmer_id: "f13", farmer_name: "Khoai mật Trại Mát",
    image_url: "/images/thanhlong.png", ai_badge: "PASS", ai_comment: "Đặc trưng vỏ đỏ ruột cam, thon đều.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 11).toISOString()
  },
  {
    id: "p14", title: "Súp Lơ Xanh Hữu Cơ", description: "Nguyên vẹn tươi xanh",
    price: 30000, farmer_id: "f14", farmer_name: "Organic Farm",
    image_url: "/images/caphe.png", ai_badge: "PASS", ai_comment: "Hoa nén chặt mượt mà, chưa có nứt nẻ.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString()
  },
  {
    id: "p15", title: "Cam Sành Bến Tre", description: "Vắt siêu nước, ngọt đậm",
    price: 45000, farmer_id: "f15", farmer_name: "Cam Nhỏ",
    image_url: "https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=600&auto=format&fit=crop", ai_badge: "PASS", ai_comment: "Lớp vỏ bóng đồng đều, múi cực kỳ mọng nước.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 11).toISOString()
  },
  {
    id: "p16", title: "Mít Thái Loại 1", description: "Cắt miếng bọc kín",
    price: 22000, farmer_id: "f16", farmer_name: "Cô Mỹ Trái Cây",
    image_url: "/images/saurieng.png", ai_badge: "PASS", ai_comment: "Dành riêng cho xuất khẩu, hoàn toàn không bị xơ dính.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString()
  },
  {
    id: "p17", title: "Hành Tây Đà Lạt", description: "Size lớn, xuất khẩu",
    price: 15000, farmer_id: "f17", farmer_name: "Nông Nghiệp Cao",
    image_url: "/images/vaithieu.png", ai_badge: "PASS", ai_comment: "Vỏ hành nguyên sơ, hoàn toàn đạt tiêu chuẩn Global G.A.P.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString()
  },
  {
    id: "p18", title: "Chanh Không Hạt Mọng", description: "Chanh bóng mỏng vỏ vắt cực nước",
    price: 15000, farmer_id: "f18", farmer_name: "Chanh Bến Tre",
    image_url: "/images/cheshantuyet.png", ai_badge: "WARN", ai_comment: "Một vài quả có vết rám, dấu vết tự nhiên không sử dụng thuốc.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 40).toISOString()
  },
  {
    id: "p19", title: "Dưa Lưới Taki", description: "Lưới vân nổi 15-16 brix",
    price: 50000, farmer_id: "f19", farmer_name: "Dưa Lưới Cần Thơ",
    image_url: "/images/thanhlong.png", ai_badge: "PASS", ai_comment: "Vân lưới đồng bộ đan kín đặc trưng giống Taki.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 25).toISOString()
  },
  {
    id: "p20", title: "Na Dai Đồng Bành", description: "Ngọt lịm vỡ mắt",
    price: 45000, farmer_id: "f20", farmer_name: "Cô Thơm Na Lạng Sơn",
    image_url: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=600&auto=format&fit=crop", ai_badge: "PASS", ai_comment: "Size đồng đều, không bầm nhũn.",
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString()
  }
];

export const mockTools = [
  { id: "t01", title: "Máy Bơm Nước Chạy Xăng", price: 1550000, farmer_name: "Điện Máy Xanh Nông Nghiệp", image_url: "/images/tool_pump.png", ai_badge: "PASS", ai_comment: "Thiết bị mới nguyên seal.", created_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() },
  { id: "t02", title: "Cuốc Viết Thép Rèn", price: 85000, farmer_name: "Lò Rèn Chú Tư", image_url: "/images/tool_hoe.png", ai_badge: "PASS", ai_comment: "Vật liệu thép Nhíp siêu bền.", created_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString() },
  { id: "t03", title: "Máy Cắt cỏ Đeo Vai Tự Động", price: 2100000, farmer_name: "Đại Lý Nông Cơ Bảy", image_url: "/images/tool_lawnmower.png", ai_badge: "PASS", ai_comment: "Động cơ 4 thì tiết kiệm nhiên liệu.", created_at: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString() },
  { id: "t04", title: "Phân Bón Hữu Cơ Sinh Học", price: 125000, farmer_name: "Công ty Sinh học Xanh", image_url: "/images/tool_fertilizer.png", ai_badge: "PASS", ai_comment: "Đạt chuẩn hữu cơ quốc gia.", created_at: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString() },
  { id: "t05", title: "Kéo Cắt Cành Cộng Lực", price: 350000, farmer_name: "Đồ nghề Nhật Bản", image_url: "/images/tool_scissors.png", ai_badge: "PASS", ai_comment: "Lưỡi kéo sắc bén, trợ lực tốt.", created_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() },
  { id: "t06", title: "Lưới Che Nắng Thái Lan 70%", price: 55000, farmer_name: "Vật tư vườn ươm", image_url: "/images/tool_lawnmower.png", ai_badge: "PASS", ai_comment: "Sợi bền, cắt nắng chính xác 70%.", created_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString() },
  { id: "t07", title: "Bạt Phủ Đất Chống Cỏ", price: 42000, farmer_name: "Nhựa Nông Nghiệp", image_url: "/images/tool_fertilizer.png", ai_badge: "PASS", ai_comment: "Sản phẩm tốt, hạn chế cỏ dại.", created_at: new Date(Date.now() - 1000 * 60 * 60 * 7).toISOString() },
  { id: "t08", title: "Ống Dẫn Nước Nhựa Mềm 27mm", price: 18000, farmer_name: "Cửa hàng vật tư Tư Dũng", image_url: "/images/tool_pump.png", ai_badge: "WARN", ai_comment: "Hàng gia công, lưu ý áp lực nước cao.", created_at: new Date(Date.now() - 1000 * 60 * 60 * 11).toISOString() },
  { id: "t09", title: "Máy Phun Thuốc Chạy Pin", price: 1250000, farmer_name: "Điện Cơ Bình Minh", image_url: "/images/tool_pump.png", ai_badge: "PASS", ai_comment: "Pin sạc xài được 6 tiếng liên tục.", created_at: new Date(Date.now() - 1000 * 60 * 60 * 15).toISOString() },
  { id: "t10", title: "Phân NPK 20-20-15 Lân Cao", price: 320000, farmer_name: "Đại lý phân bón Quý Mùi", image_url: "/images/tool_fertilizer.png", ai_badge: "PASS", ai_comment: "Bao bì gốc, nhãn hiệu uy tín.", created_at: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString() },
  { id: "t11", title: "Khay Ươm Hạt Giống 50 lỗ", price: 12000, farmer_name: "Nhựa Sinh Thái", image_url: "/images/tool_hoe.png", ai_badge: "PASS", ai_comment: "Nhựa PE dày dặn, tải sử dụng tốt.", created_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() },
  { id: "t12", title: "Thuốc Trừ Sâu Sinh Học Neem", price: 155000, farmer_name: "BioFarm", image_url: "/images/tool_fertilizer.png", ai_badge: "PASS", ai_comment: "Sản phẩm an toàn cho con người.", created_at: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString() },
  { id: "t13", title: "Máy Gieo Hạt Cầm Tay", price: 450000, farmer_name: "Nông Cụ Sáng Chế", image_url: "/images/tool_lawnmower.png", ai_badge: "PASS", ai_comment: "Đẩy nhanh tiến độ gieo hạt, rất thông minh.", created_at: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString() },
  { id: "t14", title: "Ủng Cao Su Đi Làm Vườn", price: 65000, farmer_name: "Bảo hộ lao động miền Nam", image_url: "/images/tool_hoe.png", ai_badge: "PASS", ai_comment: "Đế gai chống trơn trượt.", created_at: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString() },
  { id: "t15", title: "Xẻng Inox Chống Gỉ", price: 95000, farmer_name: "Lò Rèn Chú Tư", image_url: "/images/tool_hoe.png", ai_badge: "PASS", ai_comment: "Thép không gỉ, cực kỳ sắc bén.", created_at: new Date(Date.now() - 1000 * 60 * 60 * 9).toISOString() }
];
