import type {MicroPageData, PageTemplateId, PageThemeId} from '../types/page';

export interface PresetOption {
  id: PageTemplateId;
  label: string;
  summary: string;
  data: MicroPageData;
}

export interface ThemeDefinition {
  id: PageThemeId;
  label: string;
  pageBg: string;
  cardBg: string;
  textPrimary: string;
  textMuted: string;
  border: string;
  accentBg: string;
  accentText: string;
  buttonPrimary: string;
  buttonSecondary: string;
}

export const HERO_SCAN_IMAGE = '/src/assets/images/hero_qr_mobile_scan_1795827929290.jpg';
export const CAFE_COVER_IMAGE = '/src/assets/images/preset_cafe_cover_1795827929893.jpg';
export const STUDIO_AVATAR_IMAGE = '/src/assets/images/preset_studio_avatar_1795827929612.jpg';

export const PAGE_THEMES: Record<PageThemeId, ThemeDefinition> = {
  paper: {
    id: 'paper',
    label: 'Sáng tối giản',
    pageBg: 'bg-[#FAFAFA]',
    cardBg: 'bg-white',
    textPrimary: 'text-[#111827]',
    textMuted: 'text-[#4B5563]',
    border: 'border-[#E5E7EB]',
    accentBg: 'bg-[#EFF6FF]',
    accentText: 'text-[#1D4ED8]',
    buttonPrimary: 'bg-[#111827] text-white hover:bg-[#1F2937]',
    buttonSecondary: 'bg-white text-[#111827] border border-[#E5E7EB] hover:bg-[#F9FAFB]',
  },
  cobalt: {
    id: 'cobalt',
    label: 'Xanh dương',
    pageBg: 'bg-[#F4F7FB]',
    cardBg: 'bg-white',
    textPrimary: 'text-[#0F172A]',
    textMuted: 'text-[#475569]',
    border: 'border-[#DCE6F5]',
    accentBg: 'bg-[#DBEAFE]',
    accentText: 'text-[#1E40AF]',
    buttonPrimary: 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]',
    buttonSecondary: 'bg-white text-[#0F172A] border border-[#DCE6F5] hover:bg-[#F8FAFC]',
  },
  emerald: {
    id: 'emerald',
    label: 'Xanh lá',
    pageBg: 'bg-[#F5F8F6]',
    cardBg: 'bg-white',
    textPrimary: 'text-[#14261C]',
    textMuted: 'text-[#4A5D52]',
    border: 'border-[#DCE5DF]',
    accentBg: 'bg-[#DCFCE7]',
    accentText: 'text-[#166534]',
    buttonPrimary: 'bg-[#166534] text-white hover:bg-[#14532D]',
    buttonSecondary: 'bg-white text-[#14261C] border border-[#DCE5DF] hover:bg-[#F0FDF4]',
  },
  obsidian: {
    id: 'obsidian',
    label: 'Than chì',
    pageBg: 'bg-[#0F1115]',
    cardBg: 'bg-[#171A21]',
    textPrimary: 'text-[#F9FAFB]',
    textMuted: 'text-[#9CA3AF]',
    border: 'border-[#272B36]',
    accentBg: 'bg-[#1F2937]',
    accentText: 'text-[#93C5FD]',
    buttonPrimary: 'bg-[#F9FAFB] text-[#111827] hover:bg-[#E5E7EB]',
    buttonSecondary: 'bg-[#171A21] text-[#F9FAFB] border border-[#2D323F] hover:bg-[#1F242E]',
  },
};

export const PAGE_PRESETS: PresetOption[] = [
  {
    id: 'card',
    label: 'Danh thiếp số',
    summary: 'Trang cá nhân, liên hệ nhanh & lưu danh bạ',
    data: {
      template: 'card',
      theme: 'cobalt',
      title: 'Nguyễn Minh Anh',
      subtitle: 'Kiến trúc sư nội thất · Studio Kiến An',
      description:
        'Tư vấn thiết kế nhà phố, căn hộ tối giản và thi công trọn gói tại TP.HCM & các tỉnh lân cận.',
      location: 'Quận 1, TP. Hồ Chí Minh',
      phone: '0908 456 789',
      email: 'minhanh@kienan.studio',
      coverImage: STUDIO_AVATAR_IMAGE,
      links: [
        {id: 'c1', kind: 'phone', label: 'Gọi trực tiếp', value: '0908 456 789'},
        {id: 'c2', kind: 'zalo', label: 'Nhắn tin Zalo', value: '0908456789'},
        {id: 'c3', kind: 'email', label: 'Gửi Email báo giá', value: 'minhanh@kienan.studio'},
        {id: 'c4', kind: 'map', label: 'Địa chỉ văn phòng', value: '28 Lý Tự Trọng, Quận 1, TP.HCM'},
      ],
      items: [
        {id: 'ci1', title: 'Thiết kế nội thất căn hộ', detail: 'Từ 250.000đ/m²', note: 'Bản vẽ 3D chi tiết'},
        {id: 'ci2', title: 'Cải tạo nhà phố trọn gói', detail: 'Miễn phí khảo sát', note: 'Bảo hành 24 tháng'},
      ],
    },
  },
  {
    id: 'menu',
    label: 'Menu quán ăn / Cà phê',
    summary: 'Bảng món tại bàn, quét QR xem giá & đặt món',
    data: {
      template: 'menu',
      theme: 'emerald',
      title: 'Tiệm Cà Phê Mây',
      subtitle: 'Cà phê đặc sản & Bánh ngọt · 07:00 – 22:00',
      description:
        'Rang mộc mỗi tuần từ hạt Arabica Cầu Đất. Quét mã tại bàn để xem thực đơn và gọi món nhanh.',
      location: '42 Trần Cao Vân, Quận 3, TP.HCM',
      phone: '0909 222 333',
      email: 'hello@caphemay.vn',
      coverImage: CAFE_COVER_IMAGE,
      links: [
        {id: 'm1', kind: 'zalo', label: 'Đặt nước qua Zalo', value: '0909222333'},
        {id: 'm2', kind: 'phone', label: 'Gọi giữ bàn', value: '0909 222 333'},
        {id: 'm3', kind: 'map', label: 'Chỉ đường tới quán', value: '42 Trần Cao Vân, Quận 3, TP.HCM'},
      ],
      items: [
        {id: 'mi1', title: 'Bạc xỉu kem muối', detail: '45.000đ', note: 'Món bán chạy nhất'},
        {id: 'mi2', title: 'Matcha Latte Uji', detail: '55.000đ', note: 'Sữa yến mạch tùy chọn'},
        {id: 'mi3', title: 'Cà phê sữa đá truyền thống', detail: '35.000đ'},
        {id: 'mi4', title: 'Bánh sừng bò bơ Pháp', detail: '38.000đ', note: 'Nướng mới lúc 8h sáng'},
      ],
    },
  },
  {
    id: 'event',
    label: 'Thiệp mời & Sự kiện',
    summary: 'Khai trương, hội thảo, tiệc cưới hoặc lịch trình',
    data: {
      template: 'event',
      theme: 'obsidian',
      title: 'Triển Lãm Thiết Kế Mùa Thu',
      subtitle: 'Thứ Bảy, 19/12 · 09:00 – 17:30',
      description:
        'Trưng bày 24 tác phẩm gốm thủ công và đồ họa bản địa. Vào cửa tự do cho khách có mã QR.',
      location: 'Không gian Nghệ Thuật 14, Thảo Điền, TP. Thủ Đức',
      phone: '0912 888 666',
      email: 'sukien@khonggian14.vn',
      coverImage: '',
      links: [
        {id: 'e1', kind: 'zalo', label: 'Xác nhận tham dự qua Zalo', value: '0912888666'},
        {id: 'e2', kind: 'map', label: 'Mở bản đồ địa điểm', value: 'Thảo Điền, TP. Thủ Đức'},
      ],
      items: [
        {id: 'ei1', title: '09:00 — Đón khách & Cà phê sáng', detail: 'Sảnh chính'},
        {id: 'ei2', title: '10:30 — Tọa đàm chất liệu bản địa', detail: 'Tầng 2'},
        {id: 'ei3', title: '14:00 — Workshop làm gốm mini', detail: 'Miễn phí 20 suất'},
      ],
    },
  },
  {
    id: 'service',
    label: 'Trang cửa hàng / Dịch vụ',
    summary: 'Giới thiệu dịch vụ, bảng giá & thông tin đặt lịch',
    data: {
      template: 'service',
      theme: 'paper',
      title: 'Tiệm Sửa Laptop & Điện Thoại 24h',
      subtitle: 'Kiểm tra lỗi miễn phí · Lấy liền trong ngày',
      description:
        'Nhận vệ sinh máy, nâng cấp SSD/RAM và thay linh kiện chính hãng, bảo hành rõ ràng bằng hóa đơn điện tử.',
      location: '115 Nguyễn Văn Cừ, Quận 5, TP.HCM',
      phone: '0933 777 555',
      email: 'hotro@suamay24h.vn',
      coverImage: '',
      links: [
        {id: 's1', kind: 'phone', label: 'Gọi tư vấn kỹ thuật', value: '0933 777 555'},
        {id: 's2', kind: 'zalo', label: 'Gửi ảnh lỗi qua Zalo', value: '0933777555'},
        {id: 's3', kind: 'map', label: 'Tìm cửa hàng trên Maps', value: '115 Nguyễn Văn Cừ, Quận 5'},
      ],
      items: [
        {id: 'si1', title: 'Vệ sinh & tra keo tản nhiệt', detail: '150.000đ', note: 'Làm trực tiếp 30 phút'},
        {id: 'si2', title: 'Cài đặt hệ điều hành & phần mềm', detail: '120.000đ'},
        {id: 'si3', title: 'Kiểm tra phần cứng tổng quát', detail: 'Miễn phí'},
      ],
    },
  },
];
