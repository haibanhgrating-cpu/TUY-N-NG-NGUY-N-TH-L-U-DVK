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
  siteTitle: 'Tuyến đường Nguyễn Thị Lầu – Sáng, Xanh, Sạch, Đẹp',
  ribbonItems: [
    'Số hóa tuyến đường Sáng – Xanh – Sạch – Đẹp',
    'Đoàn Thanh niên xã Nhựt Tảo',
    'Tuyến đường Nguyễn Thị Lầu · 3,9 km',
  ],
  leadParagraph:
    'Ngày 11/10/2026, Đoàn Thanh niên xã Nhựt Tảo triển khai ra mắt mô hình “Số hóa tuyến đường Sáng – Xanh – Sạch – Đẹp” trên tuyến đường Nguyễn Thị Lầu, với chiều dài 3,9 km. Mô hình tập trung thu thập, số hóa dữ liệu từ năm 2022 đến nay, tái hiện hành trình đổi thay của tuyến đường Nguyễn Thị Lầu: từ quá trình vận động Nhân dân hiến đất, đóng góp kinh phí mở rộng đường giao thông nông thôn theo Nghị quyết số 22 của Huyện ủy Tân Trụ, đến các hoạt động trồng, chăm sóc cây xanh, xây dựng cảnh quan môi trường.',
  goalHeading: 'Mục tiêu trọng tâm',
  goalSummary:
    'Xây dựng tuyến đường kiểu mẫu hài hòa giữa cảnh quan xanh bền vững, nếp sống văn minh và công nghệ dân vận gần dân.',
  goalFooterNote: 'Cập nhật minh bạch · Phản hồi kịp thời',
  heroImage: ROUTE_IMAGES.hero,
  heroCaption:
    'Ảnh 01 — Tuyến đường Nguyễn Thị Lầu (dài 3,9 km), nơi Đoàn Thanh niên xã Nhựt Tảo ra mắt mô hình “Số hóa tuyến đường Sáng – Xanh – Sạch – Đẹp” ngày 11/10/2026.',
  kioskImage: ROUTE_IMAGES.kiosk,
  kioskCaption:
    'Bảng thông tin công cộng tích hợp mã QR đặt tại điểm sinh hoạt đầu tuyến đường Nguyễn Thị Lầu.',
  pullQuote:
    '“Mỗi mét đường được mở rộng, mỗi hàng cây xanh là kết quả của sự đồng lòng giữa từng hộ dân và các tổ chức đoàn thể trên tuyến đường Nguyễn Thị Lầu.”',
  specifications: ROUTE_SPECIFICATIONS,
  pillars: ROUTE_PILLARS,
  photoStories: PHOTO_STORIES,
  organizations: RESPONSIBLE_ORGANIZATIONS,
  waypoints: ROUTE_WAYPOINTS,
  contactEmail: 'nhuttaodtn01072025@gmail.com',
};
