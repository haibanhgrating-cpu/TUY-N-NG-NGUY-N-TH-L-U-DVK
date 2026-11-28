import React from 'react';
import {ExternalLink, Navigation} from 'lucide-react';
import {directionsToStartUrl, openInMapsUrl, ROUTE_POINTS, satelliteEmbedUrl} from '../data/routeGeo';
import {SectionHeading} from './SectionHeading';

const LETTERS = 'ABCDEFGHIJ';
const KIND_LABEL = {start: 'Điểm đầu tuyến', via: 'Điểm mốc', end: 'Điểm cuối tuyến'} as const;
const KIND_COLOR = {start: 'bg-[#0B4EA2]', via: 'bg-[#B7791F]', end: 'bg-[#D32F2F]'} as const;

export const SatelliteMapSection: React.FC = () => {
  const hasRoute = ROUTE_POINTS.length >= 2;

  return (
    <section id="ban-do-lo-trinh" className="scroll-mt-28 bg-[#EDF2F9]">
      <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-6 lg:py-20">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            title="Bản đồ vệ tinh"
            subtitle={
              hasRoute
                ? 'Tuyến đường Nguyễn Thị Lầu (3,9 km) trên ảnh vệ tinh Google Maps, đi qua lần lượt các điểm mốc bên dưới.'
                : 'Ảnh vệ tinh Google Maps khu vực xã Nhựt Tảo, nơi có tuyến đường Nguyễn Thị Lầu (3,9 km).'
            }
          />
          <div className="flex flex-wrap gap-3">
            <a
              href={directionsToStartUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0B4EA2] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#093F86]"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Chỉ đường tới tuyến
            </a>
            <a
              href={openInMapsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#0B4EA2] bg-white px-5 text-sm font-semibold text-[#0B4EA2] transition-colors hover:bg-[#EEF5FF]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Mở Google Maps
            </a>
          </div>
        </div>

        {hasRoute ? (
          <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {ROUTE_POINTS.map((p, i) => (
              <li key={`${p.lat},${p.lng}`} className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${KIND_COLOR[p.kind]}`}
                >
                  {LETTERS[i]}
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#B7791F]">
                    {KIND_LABEL[p.kind]}
                  </span>
                  <span className="block font-semibold leading-snug text-[#1C1917]">{p.label}</span>
                </span>
              </li>
            ))}
          </ol>
        ) : null}

        <div className="mt-6 overflow-hidden rounded-2xl border border-[#C7D3E4] bg-[#E4EAF3] shadow-[0_12px_32px_rgba(11,78,162,0.12)]">
          <iframe
            title="Bản đồ vệ tinh tuyến đường Nguyễn Thị Lầu"
            src={satelliteEmbedUrl()}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-[460px] w-full border-0 sm:h-[560px]"
          />
        </div>
      </div>
    </section>
  );
};
