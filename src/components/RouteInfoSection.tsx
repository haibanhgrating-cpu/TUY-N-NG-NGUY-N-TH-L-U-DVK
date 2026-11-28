import React, {useEffect, useRef, useState} from 'react';
import {
  Building2,
  CalendarCheck,
  Handshake,
  House,
  Info,
  Leaf,
  MapPin,
  QrCode,
  Quote,
  Route,
  Smartphone,
  Sparkles,
  Sun,
  TreePine,
  type LucideIcon,
} from 'lucide-react';
import type {RouteSiteContent} from '../utils/contentSchema';
import {ROUTE_KEY_FIGURES, type KeyFigure, type KeyFigureIcon} from '../data/routeData';
import {RevealSection} from './RevealSection';
import {SectionHeading} from './SectionHeading';

interface RouteInfoSectionProps {
  content: RouteSiteContent;
}

const FIGURE_ICONS: Record<KeyFigureIcon, LucideIcon> = {
  route: Route,
  home: House,
  handshake: Handshake,
  tree: TreePine,
};

/** Chọn biểu tượng cho từng dòng thông tin theo nhãn. */
function specIcon(label: string): LucideIcon {
  const l = label.toLowerCase();
  if (l.includes('công trình')) return Sparkles;
  if (l.includes('đơn vị')) return Building2;
  if (l.includes('chiều dài')) return Route;
  if (l.includes('hiến')) return Handshake;
  if (l.includes('hộ')) return House;
  if (l.includes('cây')) return TreePine;
  if (l.includes('tương tác') || l.includes('qr')) return Smartphone;
  if (l.includes('thời gian')) return CalendarCheck;
  return Info;
}

const PILLAR_STYLES: {icon: LucideIcon; bg: string; fg: string}[] = [
  {icon: Leaf, bg: 'bg-[#E8F5E9]', fg: 'text-[#2E7D32]'},
  {icon: Sparkles, bg: 'bg-[#E3F2FD]', fg: 'text-[#0B4EA2]'},
  {icon: Sun, bg: 'bg-[#FFF8E1]', fg: 'text-[#B7791F]'},
  {icon: QrCode, bg: 'bg-[#F3E5F5]', fg: 'text-[#7B1FA2]'},
];

const formatVi = (n: number, decimals = 0) =>
  n.toLocaleString('vi-VN', {minimumFractionDigits: decimals, maximumFractionDigits: decimals});

/** Đếm số từ 0 lên giá trị thật khi phần tử xuất hiện trên màn hình. */
function useCountUp(target: number, decimals = 0, duration = 1400) {
  const ref = useRef<HTMLElement | null>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const node = ref.current;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!node || reduced || typeof IntersectionObserver === 'undefined') {
      setValue(target);
      return;
    }
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          const factor = Math.pow(10, decimals);
          setValue(Math.round(target * eased * factor) / factor);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      {threshold: 0.4},
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, decimals, duration]);

  return {ref, value};
}

const FigureCard: React.FC<{fig: KeyFigure}> = ({fig}) => {
  const Icon = FIGURE_ICONS[fig.icon];
  const {ref, value} = useCountUp(fig.amount, fig.decimals ?? 0);
  return (
    <div className="group relative flex items-center gap-5 overflow-hidden rounded-2xl border border-[#DCE4EF] bg-white p-5 shadow-[0_4px_18px_rgba(11,78,162,0.06)] transition-shadow hover:shadow-[0_12px_28px_rgba(11,78,162,0.14)] sm:gap-6 sm:p-7">
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#0B4EA2] to-[#FFC107]" />
      <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#EEF5FF] text-[#0B4EA2] sm:h-20 sm:w-20">
        <Icon className="h-8 w-8 sm:h-10 sm:w-10" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="flex flex-wrap items-baseline gap-x-1.5">
          {fig.prefix ? <span className="text-lg font-bold text-[#0B4EA2] sm:text-xl">{fig.prefix}</span> : null}
          <span
            ref={ref as React.RefObject<HTMLSpanElement>}
            className="text-4xl font-extrabold tabular-nums tracking-tight text-[#0B4EA2] sm:text-5xl"
          >
            {formatVi(value, fig.decimals ?? 0)}
          </span>
          {fig.unit ? <span className="text-base font-bold text-[#B7791F] sm:text-lg">{fig.unit}</span> : null}
        </p>
        <p className="mt-1 text-sm font-bold uppercase tracking-wide text-[#1C1917]">{fig.label}</p>
        <p className="mt-0.5 text-sm leading-snug text-[#57534E]">{fig.note}</p>
      </div>
    </div>
  );
};

export const RouteInfoSection: React.FC<RouteInfoSectionProps> = ({content}) => {
  const [kioskImgFailed, setKioskImgFailed] = useState(false);
  useEffect(() => setKioskImgFailed(false), [content.kioskImage]);

  return (
    <section id="thong-tin-tuyen-duong" className="no-print scroll-mt-28 bg-[#F7F9FC]">
      <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-6 lg:py-20">
        <RevealSection>
          <SectionHeading
            title="Tuyến đường trong những con số"
            subtitle="Quy mô, tiêu chí và kết quả nổi bật của mô hình trên tuyến đường Nguyễn Thị Lầu."
          />
        </RevealSection>

        {/* Key figures */}
        <RevealSection delay={0.04}>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {ROUTE_KEY_FIGURES.map((fig) => (
              <FigureCard key={fig.label} fig={fig} />
            ))}
          </div>
        </RevealSection>

        {/* Info table + kiosk photo */}
        <RevealSection delay={0.08}>
          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#DCE4EF] bg-white">
                <p className="border-b border-[#DCE4EF] bg-[#EEF5FF] px-5 py-3 text-sm font-extrabold uppercase tracking-wider text-[#0B4EA2]">
                  Bảng thông tin tuyến đường
                </p>
                <dl className="divide-y divide-[#EDF2F9]">
                  {content.specifications.map((spec) => {
                    const Icon = specIcon(spec.label);
                    return (
                      <div key={spec.label} className="flex gap-4 px-5 py-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF5FF] text-[#0B4EA2]">
                          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <dt className="text-xs font-bold uppercase tracking-wider text-[#B7791F]">{spec.label}</dt>
                          <dd className="mt-0.5 font-medium leading-relaxed text-[#1C1917]">{spec.value}</dd>
                        </div>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <figure className="overflow-hidden rounded-2xl border border-[#DCE4EF] bg-white">
                <div className="relative aspect-[4/3] w-full bg-[#EDF2F9]">
                  {!kioskImgFailed ? (
                    <img
                      src={content.kioskImage}
                      alt={content.kioskCaption || 'Bảng thông tin mã QR tuyến đường'}
                      referrerPolicy="no-referrer"
                      onError={() => setKioskImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-2 p-6 text-center">
                      <MapPin className="h-8 w-8 text-[#0B4EA2]" aria-hidden="true" />
                      <p className="text-sm font-medium text-[#1C1917]">Bảng tin mã QR ngoài trời</p>
                    </div>
                  )}
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#0B4EA2] px-3 py-1 text-xs font-bold text-white">
                    <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                    Bảng tin mã QR
                  </span>
                </div>
                <figcaption className="px-4 py-3 text-sm text-[#57534E]">{content.kioskCaption}</figcaption>
              </figure>

              <blockquote className="relative rounded-2xl border-l-4 border-[#FFC107] bg-white p-6 shadow-[0_4px_18px_rgba(11,78,162,0.06)]">
                <Quote className="absolute right-4 top-4 h-8 w-8 text-[#EEF5FF]" aria-hidden="true" />
                <p className="relative text-lg font-semibold leading-relaxed text-[#0B4EA2]">{content.pullQuote}</p>
              </blockquote>
            </div>
          </div>
        </RevealSection>

        {/* 4 pillars */}
        <RevealSection delay={0.1}>
          <div className="mt-14">
            <h3 className="text-lg font-extrabold uppercase tracking-wide text-[#1C1917]">
              Bốn nội dung Sáng – Xanh – Sạch – Đẹp
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {content.pillars.map((pillar, i) => {
                const style = PILLAR_STYLES[i % PILLAR_STYLES.length];
                const Icon = style.icon;
                return (
                  <div
                    key={pillar.index}
                    className="flex flex-col rounded-2xl border border-[#DCE4EF] bg-white p-5 transition-shadow hover:shadow-[0_12px_28px_rgba(11,78,162,0.12)]"
                  >
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${style.bg} ${style.fg}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h4 className="mt-4 font-bold leading-snug text-[#1C1917]">{pillar.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{pillar.summary}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};
