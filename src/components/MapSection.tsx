import React, {useState} from 'react';
import {Compass, ExternalLink, MapPin, Navigation} from 'lucide-react';
import {ROUTE_TOTAL_METERS, ROUTE_WAYPOINTS, type RouteWaypoint} from '../data/routeMapData';
import {calculateRouteProgressPercent, getWaypointById} from '../utils/routeMapHelpers';
import {RevealSection} from './RevealSection';

interface MapSectionProps {
  waypoints?: RouteWaypoint[];
}

export const MapSection: React.FC<MapSectionProps> = ({waypoints = ROUTE_WAYPOINTS}) => {
  const safeWaypoints = waypoints.length > 0 ? waypoints : ROUTE_WAYPOINTS;
  const [selectedId, setSelectedId] = useState<string>(safeWaypoints[0].id);
  const activeWaypoint = getWaypointById(safeWaypoints, selectedId) || safeWaypoints[0];
  const progressPct = calculateRouteProgressPercent(activeWaypoint, ROUTE_TOTAL_METERS);

  const googleMapsSearchUrl =
    'https://www.google.com/maps/search/?api=1&query=%C4%90%C6%B0%E1%BB%9Dng+Nguy%E1%BB%85n+Th%E1%BB%8B+L%E1%BA%A7u';

  return (
    <section
      id="ban-do-lo-trinh"
      className="no-print scroll-mt-20 border-b border-[#E6E1D6] bg-[#FBF9F5]"
    >
      <div className="mx-auto max-w-[1320px] px-6 py-14 lg:py-20">
        <RevealSection>
          {/* Header */}
          <div className="flex flex-col gap-5 border-b border-[#E6E1D6] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#14532D]">
              Bản đồ mô phỏng lộ trình
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
              Sơ đồ tuyến đường xanh Nguyễn Thị Lầu
            </h2>
          </div>

          <a
            href={googleMapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#D6CEBE] bg-white px-4 py-2 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#F5F2EB] whitespace-nowrap shrink-0"
          >
            <Navigation className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
            <span>Mở trên Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#57534E]" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Schematic Map + Waypoint Controls */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: Interactive Cartographic Map Canvas (8 cols) */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-[#E6E1D6] bg-white">
              {/* Map Top Telemetry Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E1D6] bg-[#F5F1E8] px-5 py-3 text-xs text-[#57534E]">
                <div className="flex items-center gap-2 font-medium text-[#1C1917]">
                  <MapPin className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                  <span>Tuyến đường Nguyễn Thị Lầu</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">720 m</span>
                </div>
                <div className="flex items-center gap-2">
                  <Compass className="h-3.5 w-3.5 text-[#854D0E]" aria-hidden="true" />
                  <span>Chọn từng điểm mốc (01–05) để xem chi tiết</span>
                </div>
              </div>

              {/* Cartographic SVG Map */}
              <div className="relative w-full bg-[#F7F4EC] p-3 sm:p-5">
                <svg
                  viewBox="0 0 900 400"
                  role="img"
                  aria-label="Bản đồ mô phỏng lộ trình Tuyến đường xanh Nguyễn Thị Lầu với 5 điểm mốc"
                  data-testid="route-schematic-svg"
                  className="h-auto w-full rounded-xl border border-[#E6E1D6] bg-[#FBF9F4]"
                >
                  {/* Subtle Cartographic Grid */}
                  <defs>
                    <pattern id="map-grid" width="45" height="45" patternUnits="userSpaceOnUse">
                      <path
                        d="M 45 0 L 0 0 0 45"
                        fill="none"
                        stroke="#EAE4D7"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="900" height="400" fill="url(#map-grid)" />

                  {/* Neighborhood Context Blocks */}
                  <rect x="70" y="65" width="160" height="90" rx="8" fill="#F0ECE1" stroke="#E2DBC9" />
                  <rect x="270" y="65" width="175" height="75" rx="8" fill="#F0ECE1" stroke="#E2DBC9" />
                  <rect x="520" y="245" width="180" height="90" rx="8" fill="#F0ECE1" stroke="#E2DBC9" />
                  <rect x="260" y="305" width="200" height="55" rx="8" fill="#F0ECE1" stroke="#E2DBC9" />

                  {/* Cross Streets */}
                  <path d="M 110 30 L 110 375" stroke="#E2DBC9" strokeWidth="14" strokeLinecap="round" />
                  <path d="M 455 30 L 455 375" stroke="#E2DBC9" strokeWidth="12" strokeLinecap="round" />
                  <path d="M 790 30 L 790 375" stroke="#E2DBC9" strokeWidth="14" strokeLinecap="round" />

                  <text x="122" y="55" fill="#78716C" fontSize="12" fontFamily="sans-serif">
                    Đường nối đầu tuyến
                  </text>
                  <text x="468" y="362" fill="#78716C" fontSize="12" fontFamily="sans-serif">
                    Ngã ba khu sinh hoạt
                  </text>
                  <text x="665" y="362" fill="#78716C" fontSize="12" fontFamily="sans-serif">
                    Giao lộ cuối tuyến
                  </text>

                  {/* Green Canopy Corridor Buffer */}
                  <path
                    d="M 110 310 Q 280 250 455 195 T 790 105"
                    fill="none"
                    stroke="#DCFCE7"
                    strokeWidth="44"
                    strokeLinecap="round"
                  />

                  {/* Asphalt Road Base */}
                  <path
                    d="M 110 310 Q 280 250 455 195 T 790 105"
                    fill="none"
                    stroke="#D6D3CD"
                    strokeWidth="20"
                    strokeLinecap="round"
                  />

                  {/* Featured Green Route Line */}
                  <path
                    d="M 110 310 Q 280 250 455 195 T 790 105"
                    fill="none"
                    stroke="#14532D"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />

                  {/* Route Label Along Road */}
                  <text
                    x="325"
                    y="198"
                    transform="rotate(-17 325 198)"
                    fill="#14532D"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="sans-serif"
                  >
                    TUYẾN ĐƯỜNG XANH NGUYỄN THỊ LẦU
                  </text>

                  {/* Waypoint Nodes */}
                  {safeWaypoints.map((wp) => {
                    const isSelected = wp.id === activeWaypoint.id;
                    return (
                      <g key={wp.id}>
                        {isSelected ? (
                          <circle
                            cx={wp.x}
                            cy={wp.y}
                            r="24"
                            fill="#14532D"
                            fillOpacity="0.14"
                          />
                        ) : null}
                        <circle
                          cx={wp.x}
                          cy={wp.y}
                          r={isSelected ? 16 : 13}
                          fill={isSelected ? '#14532D' : '#FFFFFF'}
                          stroke="#14532D"
                          strokeWidth="3"
                        />
                        <text
                          x={wp.x}
                          y={wp.y + 4}
                          textAnchor="middle"
                          fill={isSelected ? '#FFFFFF' : '#14532D'}
                          fontSize="11"
                          fontWeight="700"
                          fontFamily="monospace"
                        >
                          {wp.order}
                        </text>
                      </g>
                    );
                  })}

                  {/* Scale Bar & North Arrow */}
                  <g transform="translate(65, 355)">
                    <line x1="0" y1="0" x2="120" y2="0" stroke="#57534E" strokeWidth="2" />
                    <line x1="0" y1="-4" x2="0" y2="4" stroke="#57534E" strokeWidth="2" />
                    <line x1="60" y1="-3" x2="60" y2="3" stroke="#57534E" strokeWidth="1.5" />
                    <line x1="120" y1="-4" x2="120" y2="4" stroke="#57534E" strokeWidth="2" />
                    <text x="0" y="-8" fill="#57534E" fontSize="10" fontFamily="monospace">
                      0m
                    </text>
                    <text x="50" y="-8" fill="#57534E" fontSize="10" fontFamily="monospace">
                      360m
                    </text>
                    <text x="106" y="-8" fill="#57534E" fontSize="10" fontFamily="monospace">
                      720m
                    </text>
                  </g>

                  <g transform="translate(835, 52)">
                    <circle cx="0" cy="0" r="18" fill="#FFFFFF" stroke="#D6CEBE" />
                    <path d="M 0 -11 L 5 4 L 0 1 L -5 4 Z" fill="#14532D" />
                    <text x="0" y="14" textAnchor="middle" fill="#57534E" fontSize="9" fontWeight="700">
                      BẮC
                    </text>
                  </g>
                </svg>

                {/* Accessible Interactive Waypoint Selector Buttons */}
                <div
                  role="group"
                  aria-label="Chọn điểm mốc trên bản đồ lộ trình"
                  className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5"
                >
                  {safeWaypoints.map((wp) => {
                    const isSelected = wp.id === activeWaypoint.id;
                    return (
                      <button
                        key={wp.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedId(wp.id)}
                        className={`flex min-h-[44px] flex-col items-start justify-center rounded-xl border px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                          isSelected
                            ? 'border-[#14532D] bg-[#14532D] text-white'
                            : 'border-[#E6E1D6] bg-white text-[#1C1917] hover:bg-[#F5F2EB]'
                        }`}
                      >
                        <span
                          className={`font-mono text-[11px] font-semibold tabular-nums ${
                            isSelected ? 'text-[#BBF7D0]' : 'text-[#14532D]'
                          }`}
                        >
                          Mốc {wp.order} · {wp.distanceLabel}
                        </span>
                        <span className="mt-0.5 line-clamp-1 text-xs font-medium">
                          {wp.zone}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Selected Waypoint Inspection Card + Full Route List (4 cols) */}
          <div className="lg:col-span-4">
            <div
              className="rounded-2xl border border-[#E6E1D6] bg-white p-6"
              data-testid="active-waypoint-card"
            >
              <div className="flex items-center justify-between border-b border-[#E6E1D6] pb-3 text-xs text-[#57534E]">
                <span className="font-mono font-semibold tabular-nums text-[#14532D]">
                  ĐIỂM MỐC {activeWaypoint.order} / {String(safeWaypoints.length).padStart(2, '0')}
                </span>
                <span className="font-mono tabular-nums">
                  Vị trí {activeWaypoint.distanceLabel} ({progressPct}%)
                </span>
              </div>

              <h3 className="mt-4 font-editorial text-2xl font-semibold leading-snug text-[#1C1917]">
                {activeWaypoint.title}
              </h3>

              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#854D0E]">
                {activeWaypoint.zone}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                {activeWaypoint.description}
              </p>

              <div className="mt-5 border-t border-[#E6E1D6] pt-4">
                <p className="text-xs font-medium text-[#57534E]">Đơn vị phụ trách tại điểm mốc:</p>
                <p className="mt-1 text-sm font-semibold text-[#1C1917]">
                  {activeWaypoint.coordinator}
                </p>
              </div>

              {/* Route Progress Bar */}
              <div className="mt-5 border-t border-[#E6E1D6] pt-4">
                <div className="flex items-center justify-between text-xs text-[#57534E]">
                  <span>Tiến độ dọc lộ trình</span>
                  <span className="font-mono font-semibold tabular-nums text-[#1C1917]">
                    {activeWaypoint.distanceLabel} / {ROUTE_TOTAL_METERS} m
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EFECE4]">
                  <div
                    className="h-full rounded-full bg-[#14532D] transition-all duration-200"
                    style={{width: `${Math.max(8, progressPct)}%`}}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        </RevealSection>
      </div>
    </section>
  );
};
