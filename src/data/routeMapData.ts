export interface RouteWaypoint {
  id: string;
  order: string;
  title: string;
  distanceLabel: string;
  distanceMeters: number;
  zone: string;
  description: string;
  coordinator: string;
  x: number;
  y: number;
}

export const ROUTE_TOTAL_METERS = 720;

export const ROUTE_WAYPOINTS: RouteWaypoint[] = [
  {
    id: 'wp-start',
    order: '01',
    title: 'Điểm đầu tuyến & Bảng tin Dân vận số',
    distanceLabel: '0 m',
    distanceMeters: 0,
    zone: 'Đoạn đầu tuyến',
    description:
      'Vị trí lắp đặt bảng thông tin công cộng tích hợp mã QR, cổng chào tuyến đường xanh và cụm bồn hoa đầu đường.',
    coordinator: 'Đoàn Thanh niên & Ban Nhân dân Khu phố',
    x: 110,
    y: 310,
  },
  {
    id: 'wp-trees',
    order: '02',
    title: 'Đoạn cây xanh hộ gia đình',
    distanceLabel: '180 m',
    distanceMeters: 180,
    zone: 'Khu dân cư A',
    description:
      'Hàng cây bóng mát dọc hai bên vỉa hè kết hợp các chậu hoa giấy do từng hộ gia đình mặt tiền trực tiếp chăm sóc.',
    coordinator: 'Hội Liên hiệp Phụ nữ & Các hộ dân',
    x: 275,
    y: 255,
  },
  {
    id: 'wp-community',
    order: '03',
    title: 'Điểm sinh hoạt cộng đồng & Phân loại rác',
    distanceLabel: '360 m',
    distanceMeters: 360,
    zone: 'Trung tâm tuyến',
    description:
      'Khu vực tập kết điểm sinh hoạt Ngày Chủ nhật xanh, đặt thùng phân loại rác tại nguồn và tiếp nhận ý kiến cư dân.',
    coordinator: 'Ủy ban Mặt trận Tổ quốc & Tổ Tự quản',
    x: 455,
    y: 195,
  },
  {
    id: 'wp-light',
    order: '04',
    title: 'Đoạn chiếu sáng văn minh & An ninh',
    distanceLabel: '540 m',
    distanceMeters: 540,
    zone: 'Khu dân cư B',
    description:
      'Tuyến vỉa hè lát đá thông thoáng với hệ thống đèn LED tiết kiệm điện đồng bộ và cụm camera an ninh khu phố.',
    coordinator: 'Tổ Tự quản tuyến đường Nguyễn Thị Lầu',
    x: 635,
    y: 145,
  },
  {
    id: 'wp-end',
    order: '05',
    title: 'Giao lộ cuối tuyến & Bảng chỉ dẫn QR',
    distanceLabel: '720 m',
    distanceMeters: 720,
    zone: 'Điểm cuối tuyến',
    description:
      'Điểm kết nối giao lộ cuối tuyến đường Nguyễn Thị Lầu, hoàn thiện hành lang xanh và biển chỉ dẫn văn minh đô thị.',
    coordinator: 'Ban Chỉ đạo Dân vận khéo địa phương',
    x: 790,
    y: 105,
  },
];
