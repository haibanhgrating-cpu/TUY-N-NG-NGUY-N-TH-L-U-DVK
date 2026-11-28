// Tọa độ tuyến đường Nguyễn Thị Lầu (vĩ độ, kinh độ), theo thứ tự từ đầu đến cuối tuyến.
// Bản đồ vệ tinh vẽ đường đi qua lần lượt các điểm này.

export interface LatLng {
  lat: number;
  lng: number;
}

export interface RoutePoint extends LatLng {
  label: string;
  kind: 'start' | 'via' | 'end';
}

/** Trung tâm xã Nhựt Tảo (dùng khi chưa có tuyến). */
export const COMMUNE_CENTER: LatLng = {lat: 10.5727546, lng: 106.4759262};

export const ROUTE_POINTS: RoutePoint[] = [
  {kind: 'start', label: 'Cổng ấp Văn hóa giáp đường Hà Văn Sáu', lat: 10.560185, lng: 106.46545},
  {kind: 'via', label: 'Quán cà phê Chín Lang', lat: 10.565555, lng: 106.471579},
  {kind: 'via', label: 'Nhà 5 Hùng', lat: 10.567923, lng: 106.48024},
  {kind: 'via', label: 'Đình Mỹ Đạo', lat: 10.563916, lng: 106.481939},
  {kind: 'end', label: 'Cổng ấp Văn hóa giáp đường Tỉnh lộ 833B', lat: 10.55585, lng: 106.489492},
];

const fmt = (p: LatLng) => `${p.lat},${p.lng}`;
const start = () => ROUTE_POINTS[0];
const rest = () => ROUTE_POINTS.slice(1);

/** Google Maps nhúng, chế độ vệ tinh (t=k), không cần khóa API. */
export function satelliteEmbedUrl(): string {
  if (ROUTE_POINTS.length >= 2) {
    const daddr = rest().map(fmt).join('+to:');
    return `https://maps.google.com/maps?saddr=${fmt(start())}&daddr=${daddr}&dirflg=d&t=k&hl=vi&output=embed`;
  }
  return `https://maps.google.com/maps?q=${fmt(COMMUNE_CENTER)}&t=k&z=14&hl=vi&output=embed`;
}

/** Mở cả tuyến trong ứng dụng Google Maps. */
export function openInMapsUrl(): string {
  if (ROUTE_POINTS.length >= 2) {
    return `https://www.google.com/maps/dir/${ROUTE_POINTS.map(fmt).join('/')}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${fmt(COMMUNE_CENTER)}`;
}

/** Chỉ đường từ vị trí người xem tới điểm đầu tuyến. */
export function directionsToStartUrl(): string {
  const target = ROUTE_POINTS[0] ?? COMMUNE_CENTER;
  return `https://www.google.com/maps/dir/?api=1&destination=${fmt(target)}`;
}
