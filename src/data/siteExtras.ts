import {ROUTE_IMAGES} from './routeData';

export const ORGANIZATION_NAME = 'Đoàn Thanh niên xã Nhựt Tảo';
export const ORGANIZATION_AREA = 'Xã Nhựt Tảo, tỉnh Tây Ninh';

export interface NavItem {
  href: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  {href: '#top', label: 'Trang chủ'},
  {href: '#gioi-thieu', label: 'Giới thiệu'},
  {href: '#thong-tin-tuyen-duong', label: 'Tuyến đường'},
  {href: '#hanh-trinh', label: 'Hành trình'},
  {href: '#truoc-sau', label: 'Trước – Sau'},
  {href: '#ban-do-lo-trinh', label: 'Bản đồ'},
  {href: '#tin-tuc', label: 'Tin tức'},
  {href: '#lien-he', label: 'Liên hệ'},
];

export interface ContactPerson {
  title: string;
  name: string;
  /** Số điện thoại hiển thị, ví dụ "0828 866 008". */
  phoneDisplay: string;
  /** Số dùng cho liên kết gọi, chỉ gồm chữ số. */
  phone: string;
  /** Tọa độ nhà riêng [vĩ độ, kinh độ]; null = chưa có, ẩn nút Google Maps. */
  home: [number, number] | null;
}

export const CONTACT_PEOPLE: ContactPerson[] = [
  {
    title: 'Trưởng ấp',
    name: 'Ông Huỳnh Văn Chiến',
    phoneDisplay: '0828 866 008',
    phone: '0828866008',
    home: [10.561998, 106.486013],
  },
  {
    title: 'Bí thư Chi bộ ấp',
    name: 'Ông Nguyễn Văn Công',
    phoneDisplay: '0903 128 851',
    phone: '0903128851',
    home: [10.568202, 106.474214],
  },
];

export function contactMapUrl(person: ContactPerson): string | null {
  if (!person.home) return null;
  return `https://www.google.com/maps/dir/?api=1&destination=${person.home[0]},${person.home[1]}`;
}

export interface NewsItem {
  id: string;
  dateLabel: string;
  title: string;
  summary: string;
  image: string;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'ra-mat-mo-hinh',
    dateLabel: '11/10/2026',
    title: 'Ra mắt mô hình “Số hóa tuyến đường Sáng – Xanh – Sạch – Đẹp”',
    summary:
      'Đoàn Thanh niên xã Nhựt Tảo triển khai ra mắt mô hình trên tuyến đường Nguyễn Thị Lầu, với chiều dài 3,9 km.',
    image: ROUTE_IMAGES.hero,
  },
  {
    id: 'hien-dat-mo-duong',
    dateLabel: '2022 – nay',
    title: 'Nhân dân hiến đất, góp kinh phí mở rộng đường giao thông nông thôn',
    summary:
      'Vận động Nhân dân hiến đất, đóng góp kinh phí mở rộng đường theo Nghị quyết số 22 của Huyện ủy Tân Trụ.',
    image: ROUTE_IMAGES.civilized,
  },
  {
    id: 'trong-cay-xanh',
    dateLabel: '2022 – nay',
    title: 'Trồng, chăm sóc cây xanh và xây dựng cảnh quan môi trường',
    summary:
      'Các hoạt động trồng, chăm sóc cây xanh, chỉnh trang cảnh quan dọc tuyến đường Nguyễn Thị Lầu.',
    image: ROUTE_IMAGES.treelined,
  },
  {
    id: 'chung-tay',
    dateLabel: 'Hoạt động định kỳ',
    title: 'Đoàn viên, thanh niên chung tay giữ gìn tuyến đường',
    summary:
      'Đoàn viên thanh niên cùng bà con nhân dân tưới cây, quét dọn, chỉnh trang bồn hoa trên tuyến đường.',
    image: ROUTE_IMAGES.community,
  },
];
