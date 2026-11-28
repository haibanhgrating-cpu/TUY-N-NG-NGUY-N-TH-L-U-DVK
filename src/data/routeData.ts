export const ROUTE_IMAGES = {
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
    value: 'Số hóa tuyến đường Sáng – Xanh – Sạch – Đẹp',
  },
  {
    label: 'Đơn vị triển khai',
    value: 'Đoàn Thanh niên xã Nhựt Tảo · Ra mắt ngày 11/10/2026',
  },
  {
    label: 'Chiều dài tuyến',
    value: '3,9 km · Từ cổng ấp Văn hóa giáp đường Hà Văn Sáu đến cổng ấp Văn hóa giáp Tỉnh lộ 833B',
  },
  {
    label: 'Căn cứ mở rộng đường',
    value: 'Nghị quyết số 22 của Huyện ủy Tân Trụ · Nhân dân hiến đất, đóng góp kinh phí',
  },
  {
    label: 'Thời gian số hóa dữ liệu',
    value: 'Từ năm 2022 đến nay',
  },
  {
    label: 'Hình thức tương tác',
    value: 'Quét mã QR trực tiếp trên điện thoại (không cần cài ứng dụng)',
  },
];

export type KeyFigureIcon = 'route' | 'home' | 'handshake' | 'tree';

export interface KeyFigure {
  /** Số dùng cho hiệu ứng đếm. */
  amount: number;
  /** Số chữ số thập phân khi hiển thị (3,9 → 1). */
  decimals?: number;
  /** Chữ đứng trước con số, ví dụ "Hơn". */
  prefix?: string;
  unit?: string;
  label: string;
  note: string;
  icon: KeyFigureIcon;
}

/** Các con số nổi bật ở phần Thông tin tuyến đường. */
export const ROUTE_KEY_FIGURES: KeyFigure[] = [
  {amount: 3.9, decimals: 1, unit: 'km', label: 'Chiều dài tuyến', note: 'Từ đường Hà Văn Sáu đến Tỉnh lộ 833B', icon: 'route'},
  {amount: 600, prefix: 'Hơn', unit: 'cây', label: 'Cây xanh đã trồng', note: 'Trồng và chăm sóc dọc hai bên tuyến đường', icon: 'tree'},
];

export const ROUTE_PILLARS: RoutePillar[] = [
  {
    index: '01.',
    title: 'Xanh – Trồng và chăm sóc cây xanh hai bên đường',
    summary:
      'Đoàn viên thanh niên cùng bà con trồng, tưới và chăm sóc cây xanh dọc tuyến; các hộ dân giữ gìn hàng cây, đoạn đường hoa trước nhà.',
  },
  {
    index: '02.',
    title: 'Sạch – Giữ gìn lề đường sạch sẽ, cảnh quan nông thôn',
    summary:
      'Vận động bà con bỏ rác đúng nơi quy định, phân loại rác tại nguồn; không lấn chiếm lòng lề đường, giữ mặt tiền nhà sạch đẹp.',
  },
  {
    index: '03.',
    title: 'Sáng – Chiếu sáng và giữ gìn an ninh trật tự trong ấp',
    summary:
      'Duy trì đèn chiếu sáng trên tuyến vào ban đêm, giúp bà con đi lại an toàn và góp phần giữ gìn an ninh trật tự trong ấp.',
  },
  {
    index: '04.',
    title: 'Đẹp – Số hóa hành trình đổi thay bằng mã QR',
    summary:
      'Thu thập, số hóa dữ liệu từ năm 2022 đến nay; gắn bảng mã QR trên tuyến để bà con quét xem hình ảnh trước – sau và gửi góp ý trực tiếp đến tổ chức phụ trách.',
  },
];

export const PHOTO_STORIES: PhotoStoryItem[] = [
  {
    id: 'greenery',
    figureNumber: 'Ảnh 02',
    title: 'Ra quân xây dựng tuyến đường Sáng – Xanh – Sạch – Đẹp',
    subtitle: 'Đoàn viên thanh niên ra quân',
    body: 'Đoàn viên thanh niên xã Nhựt Tảo cùng các ban ngành, đoàn thể ra quân trên tuyến đường Nguyễn Thị Lầu, mở đầu cho các hoạt động trồng cây, chỉnh trang cảnh quan và giữ gìn môi trường dọc tuyến.',
    caption: 'Ảnh 02 — Đoàn viên thanh niên ra quân trên tuyến đường Nguyễn Thị Lầu.',
    image: ROUTE_IMAGES.treelined,
    alt: 'Đoàn viên thanh niên xã Nhựt Tảo ra quân trên tuyến đường Nguyễn Thị Lầu',
  },
  {
    id: 'civilized',
    figureNumber: 'Ảnh 03',
    title: 'Tưới cây, chăm sóc hàng cây xanh dọc tuyến',
    subtitle: 'Chăm sóc hơn 600 cây xanh',
    body: 'Sau khi trồng, đoàn viên thanh niên thường xuyên tưới nước, chăm sóc hàng cây hai bên đường. Hơn 600 cây xanh trên tuyến đường Nguyễn Thị Lầu dần tạo nên cảnh quan nông thôn xanh mát.',
    caption: 'Ảnh 03 — Đoàn viên thanh niên tưới cây, chăm sóc hàng cây xanh bên đường.',
    image: ROUTE_IMAGES.civilized,
    alt: 'Đoàn viên thanh niên tưới nước chăm sóc cây xanh dọc tuyến đường Nguyễn Thị Lầu',
  },
  {
    id: 'community',
    figureNumber: 'Ảnh 04',
    title: 'Chung tay trồng cây trên tuyến đường đã mở rộng',
    subtitle: 'Sức mạnh đồng thuận của Nhân dân',
    body: 'Từ sự đồng thuận của bà con hiến đất mở rộng đường, đoàn viên thanh niên tiếp tục cùng bà con trồng cây, chỉnh trang lề đường. Tinh thần "Dân biết, dân bàn, dân làm, dân kiểm tra, dân thụ hưởng" được thể hiện qua từng việc làm thiết thực.',
    caption: 'Ảnh 04 — Đoàn viên thanh niên trồng cây xanh trên tuyến đường Nguyễn Thị Lầu.',
    image: ROUTE_IMAGES.community,
    alt: 'Đoàn viên thanh niên đào hố, trồng cây xanh bên lề tuyến đường Nguyễn Thị Lầu',
  },
];

export const RESPONSIBLE_ORGANIZATIONS: ResponsibleOrganization[] = [
  {
    id: 'org-1',
    order: '01',
    name: 'Đoàn Thanh niên xã Nhựt Tảo',
    role: 'Đơn vị chủ trì, triển khai mô hình',
    scope: 'Thu thập, số hóa dữ liệu tuyến đường; quản lý trang web và mã QR truy cập.',
    schedule: 'Cập nhật dữ liệu, hình ảnh trên trang web',
    contactLabel: 'Đ/c Nguyễn Thanh Hải – Bí thư Đoàn xã',
  },
  {
    id: 'org-2',
    order: '02',
    name: 'Chi đoàn ấp Quê Mỹ Thạnh',
    role: 'Vận động & giữ gìn môi trường',
    scope:
      'Vận động đoàn viên thanh niên cam kết giữ gìn mặt tiền xanh – sạch – đẹp, phân loại rác tại nguồn và duy trì các đoạn đường hoa tự quản.',
    schedule: 'Sinh hoạt Chủ nhật hằng tháng',
    contactLabel: 'Đoàn viên thanh niên ấp Quê Mỹ Thạnh',
  },
  {
    id: 'org-3',
    order: '03',
    name: 'Ban ấp, Ban Công tác Mặt trận ấp Quê Mỹ Thạnh',
    role: 'Quản lý trực tiếp & tiếp nhận phản ánh của bà con',
    scope:
      'Theo dõi hiện trạng cây xanh, hệ thống chiếu sáng, trật tự lòng lề đường hằng ngày và tiếp nhận ý kiến đóng góp của bà con để xử lý kịp thời.',
    schedule: 'Thường trực tiếp nhận thông tin hằng ngày',
    contactLabel: 'Điểm tiếp nhận phản ánh trực tiếp tại ấp',
  },
];
