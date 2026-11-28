export const ROUTE_IMAGES = {
  // Ảnh thực tế từ Google Drive (đã chia sẻ "Bất kỳ ai có đường liên kết").
  hero: 'https://drive.google.com/thumbnail?id=1240rAxXmQiZJVnNnxXJVvdz-y7r0EY5j&sz=w1600',
  treelined: 'https://drive.google.com/thumbnail?id=1ZfnSCxsvwLZvRiq1-hgUhc8TVQ0nZY7D&sz=w1600',
  civilized: 'https://drive.google.com/thumbnail?id=1YLLr2u45DygFyR7LWCgx5DIV2fZarvAQ&sz=w1600',
  community: 'https://drive.google.com/thumbnail?id=1muPMpLmSFyWeD6UpdNoYeIjtdy6FKHHU&sz=w1600',
  kiosk: 'https://drive.google.com/thumbnail?id=1jE6YAUqdlRZQBuT4Asxnlbg5hfzqIn1d&sz=w1600',
};

export interface RouteSpecification {
  label: string;
  value: string;
}

export interface RoutePillar {
  index: string;
  title: string;
  summary: string;
}

export interface PhotoStoryItem {
  id: string;
  figureNumber: string;
  title: string;
  subtitle: string;
  body: string;
  caption: string;
  image: string;
  alt: string;
}

export interface ResponsibleOrganization {
  id: string;
  order: string;
  name: string;
  role: string;
  scope: string;
  schedule: string;
  contactLabel: string;
}

export const ROUTE_SPECIFICATIONS: RouteSpecification[] = [
  {
    label: 'Tên công trình',
    value: 'Mô hình Dân vận số – Tuyến đường xanh Nguyễn Thị Lầu',
  },
  {
    label: 'Địa bàn triển khai',
    value: 'Toàn tuyến đường Nguyễn Thị Lầu & các điểm sinh hoạt cộng đồng dọc tuyến',
  },
  {
    label: 'Tiêu chí xây dựng',
    value: 'Sáng – Xanh – Sạch – Đẹp · An toàn giao thông · Kết nối số',
  },
  {
    label: 'Hình thức tương tác',
    value: 'Quét mã QR trực tiếp trên điện thoại thông minh (không cần cài ứng dụng)',
  },
  {
    label: 'Thời gian trực tiếp nhận',
    value: 'Thứ Hai – Chủ Nhật · Cập nhật thông tin định kỳ hằng tuần',
  },
];

export const ROUTE_PILLARS: RoutePillar[] = [
  {
    index: '01.',
    title: 'Phủ xanh đồng bộ cảnh quan hai bên đường',
    summary:
      'Mỗi hộ gia đình mặt tiền chủ động trồng, chăm sóc tối thiểu một bồn hoa hoặc chậu cây xanh trước nhà, kết hợp cắt tỉa tán cây bóng mát định kỳ để giữ hành lang thông thoáng.',
  },
  {
    index: '02.',
    title: 'Giữ gìn vỉa hè sạch đẹp và trật tự đô thị',
    summary:
      'Vận động người dân bỏ rác đúng giờ, đúng nơi quy định, phân loại rác hữu cơ và tái chế tại nguồn; không lấn chiếm lòng lề đường gây cản trở giao thông.',
  },
  {
    index: '03.',
    title: 'Chiếu sáng văn minh và đảm bảo an ninh khu dân cư',
    summary:
      'Duy trì hệ thống đèn chiếu sáng tiết kiệm điện hoạt động ổn định vào ban đêm, kết hợp tổ tự quản nhân dân tuần tra giữ gìn bình yên khu phố.',
  },
  {
    index: '04.',
    title: 'Số hóa công tác dân vận bằng mã QR công cộng',
    summary:
      'Gắn bảng mã QR ngay trên tuyến đường để bà con và khách qua đường quét xem thông tin mô hình, lịch sinh hoạt xanh và gửi góp ý trực tiếp đến tổ chức phụ trách.',
  },
];

export const PHOTO_STORIES: PhotoStoryItem[] = [
  {
    id: 'greenery',
    figureNumber: 'Ảnh 02',
    title: 'Không gian xanh mát dọc hai bên vỉa hè',
    subtitle: 'Cây bóng mát & bồn hoa hộ gia đình',
    body: 'Nhờ sự đồng thuận và hưởng ứng tích cực của các hộ dân sinh sống trên tuyến đường Nguyễn Thị Lầu, những hàng cây xanh tán rộng cùng các chậu hoa giấy, cây cảnh được sắp đặt gọn gàng đã tạo nên bóng mát dịu mắt suốt cả ngày.',
    caption: 'Fig. 2 — Hàng cây xanh và các chậu hoa kiểng được chăm sóc đồng bộ trước nhà dân.',
    image: ROUTE_IMAGES.treelined,
    alt: 'Hàng cây xanh bóng mát và các chậu hoa sạch đẹp dọc vỉa hè tuyến đường Nguyễn Thị Lầu',
  },
  {
    id: 'civilized',
    figureNumber: 'Ảnh 03',
    title: 'Hạ tầng gọn gàng, vỉa hè thông thoáng và hệ thống chiếu sáng',
    subtitle: 'Trật tự mỹ quan đô thị',
    body: 'Vỉa hè lát đá phẳng phiu, bó vỉa sạch sẽ cùng hệ thống đèn đường đồng bộ giúp người đi bộ di chuyển an toàn vào sáng sớm và buổi tối. Ý thức tự giác không bày bán lấn chiếm lối đi đã trở thành nét đẹp quen thuộc của khu phố.',
    caption: 'Fig. 3 — Góc phố sạch đẹp với trụ đèn chiếu sáng và dải cây xanh cắt tỉa gọn gàng.',
    image: ROUTE_IMAGES.civilized,
    alt: 'Góc tuyến đường văn minh với đèn chiếu sáng và vỉa hè sạch sẽ, cây xanh gọn gàng',
  },
  {
    id: 'community',
    figureNumber: 'Ảnh 04',
    title: 'Chung tay chăm sóc tuyến đường trong Ngày Chủ nhật xanh',
    subtitle: 'Sức mạnh đồng thuận từ cộng đồng',
    body: 'Định kỳ cuối tuần, đoàn viên thanh niên, hội viên phụ nữ và bà con nhân dân cùng nhau tưới cây, quét dọn lá rụng và chỉnh trang các bồn hoa. Tinh thần "Dân biết, dân bàn, dân làm, dân kiểm tra, dân thụ hưởng" được thể hiện sinh động qua từng việc làm thiết thực.',
    caption: 'Fig. 4 — Đoàn viên thanh niên và người dân cùng chăm sóc, tưới cây xanh trên tuyến đường.',
    image: ROUTE_IMAGES.community,
    alt: 'Đoàn viên thanh niên và người dân địa phương cùng tưới cây, chăm sóc bồn hoa trên tuyến đường xanh',
  },
];

export const RESPONSIBLE_ORGANIZATIONS: ResponsibleOrganization[] = [
  {
    id: 'org-1',
    order: '01',
    name: 'Ban Chỉ đạo Phong trào "Dân vận khéo" địa phương',
    role: 'Đơn vị chủ trì & định hướng mô hình',
    scope:
      'Xây dựng kế hoạch triển khai tuyến đường kiểu mẫu, tổng hợp kết quả định kỳ và nhân rộng cách làm hay trong chuyển đổi số công tác dân vận.',
    schedule: 'Kiểm tra & đánh giá định kỳ hằng tháng',
    contactLabel: 'Phụ trách chung tuyến đường Nguyễn Thị Lầu',
  },
  {
    id: 'org-2',
    order: '02',
    name: 'Ủy ban Mặt trận Tổ quốc & Hội Liên hiệp Phụ nữ',
    role: 'Vận động hộ dân & giữ gìn vệ sinh môi trường',
    scope:
      'Tuyên truyền từng hộ gia đình ký cam kết giữ gìn mặt tiền xanh – sạch – đẹp, phân loại rác tại nguồn và duy trì các đoạn đường hoa tự quản.',
    schedule: 'Sinh hoạt tuyến vào sáng Thứ Bảy tuần thứ 2 hằng tháng',
    contactLabel: 'Tổ tuyên truyền & vận động cộng đồng',
  },
  {
    id: 'org-3',
    order: '03',
    name: 'Đoàn Thanh niên Cộng sản Hồ Chí Minh',
    role: 'Triển khai "Dân vận số" & Ngày Chủ nhật xanh',
    scope:
      'Thiết kế bảng thông tin điện tử, quản trị mã QR truy cập nhanh không cần tên miền, hướng dẫn người dân sử dụng và ra quân tổng vệ sinh.',
    schedule: 'Ra quân Ngày Chủ nhật xanh định kỳ hằng tuần',
    contactLabel: 'Đội hình thanh niên tình nguyện chuyển đổi số',
  },
  {
    id: 'org-4',
    order: '04',
    name: 'Ban Nhân dân Khóm / Khu phố & Tổ Tự quản tuyến đường',
    role: 'Quản lý trực tiếp & tiếp nhận phản ánh cư dân',
    scope:
      'Theo dõi hiện trạng cây xanh, hệ thống chiếu sáng, trật tự lòng lề đường hằng ngày và tiếp nhận ý kiến đóng góp của bà con để xử lý kịp thời.',
    schedule: 'Thường trực tiếp nhận thông tin hằng ngày',
    contactLabel: 'Điểm tiếp nhận phản ánh trực tiếp tại khu phố',
  },
];
