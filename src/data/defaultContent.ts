import type {RouteSiteContent} from '../utils/contentSchema';
import {
  PHOTO_STORIES,
  RESPONSIBLE_ORGANIZATIONS,
  ROUTE_IMAGES,
  ROUTE_PILLARS,
  ROUTE_SPECIFICATIONS,
} from './routeData';
import {ROUTE_WAYPOINTS} from './routeMapData';

export const DEFAULT_SITE_CONTENT: RouteSiteContent = {
  siteTitle: 'Dân vận số – Tuyến đường xanh Nguyễn Thị Lầu',
  ribbonItems: [
    'Mô hình Dân vận khéo chuyển đổi số',
    'Tuyến đường Nguyễn Thị Lầu',
    'Truy cập di động qua mã QR miễn phí',
  ],
  leadParagraph:
    'Trang thông tin điện tử “Dân vận số – Tuyến đường xanh Nguyễn Thị Lầu” là cầu nối số hóa giữa chính quyền, các đoàn thể và từng hộ dân sinh sống trên tuyến đường. Chỉ cần quét mã QR tại bảng tin đầu tuyến, mọi người dân đều có thể tra cứu quy ước văn minh đô thị, theo dõi hình ảnh thực tế và gửi ý kiến đóng góp trực tiếp trên điện thoại mà không cần tên miền riêng hay cài đặt ứng dụng phức tạp.',
  goalHeading: 'Mục tiêu trọng tâm',
  goalSummary:
    'Xây dựng tuyến đường kiểu mẫu hài hòa giữa cảnh quan xanh bền vững, nếp sống văn minh và công nghệ dân vận gần dân.',
  goalFooterNote: 'Cập nhật minh bạch · Phản hồi kịp thời',
  heroImage: ROUTE_IMAGES.hero,
  heroCaption:
    'Ảnh 01 — Cảnh quan hàng cây xanh, thảm hoa và vỉa hè thông thoáng dọc tuyến đường Nguyễn Thị Lầu vào buổi sáng.',
  kioskImage: ROUTE_IMAGES.kiosk,
  kioskCaption:
    'Bảng thông tin công cộng tích hợp mã QR đặt tại điểm sinh hoạt đầu tuyến đường Nguyễn Thị Lầu.',
  pullQuote:
    '“Mỗi mét vỉa hè xanh sạch là kết quả của sự tự giác, đồng lòng giữa từng hộ gia đình và các tổ chức đoàn thể trên tuyến đường Nguyễn Thị Lầu.”',
  specifications: ROUTE_SPECIFICATIONS,
  pillars: ROUTE_PILLARS,
  photoStories: PHOTO_STORIES,
  organizations: RESPONSIBLE_ORGANIZATIONS,
  waypoints: ROUTE_WAYPOINTS,
  contactEmail: 'nhuttaodtn01072025@gmail.com',
};
