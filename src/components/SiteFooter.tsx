import React from 'react';
import {Mail, MapPin, MessageSquareText, Phone, QrCode, Route} from 'lucide-react';
import {CONTACT_PEOPLE, NAV_ITEMS, ORGANIZATION_AREA, ORGANIZATION_NAME} from '../data/siteExtras';
import type {RouteSiteContent} from '../utils/contentSchema';
import {DoanLogo} from './DoanLogo';

interface SiteFooterProps {
  content: RouteSiteContent;
  onFocusQr: () => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({content, onFocusQr}) => (
  <footer id="chan-trang" className="no-print scroll-mt-28 bg-[#0B4EA2] text-white">
    <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-5 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-white p-1">
            <DoanLogo size={52} />
          </span>
          <div>
            <p className="text-lg font-extrabold uppercase tracking-wide text-[#FFD54A]">{ORGANIZATION_NAME}</p>
            <p className="mt-0.5 text-sm font-semibold">{content.ribbonItems[0]}</p>
          </div>
        </div>
        <ul className="mt-5 space-y-3 text-sm text-white/90">
          <li className="flex gap-2.5">
            <Route className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD54A]" aria-hidden="true" />
            <span>{content.ribbonItems[2]}</span>
          </li>
          <li className="flex gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD54A]" aria-hidden="true" />
            <span>{ORGANIZATION_AREA}</span>
          </li>
          {CONTACT_PEOPLE.map((p) => (
            <li key={p.phone} className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD54A]" aria-hidden="true" />
              <span>
                {p.title} ({p.name.replace(/^Ông\s+/, '')}):{' '}
                <a href={`tel:${p.phone}`} className="font-semibold hover:underline">
                  {p.phoneDisplay}
                </a>
              </span>
            </li>
          ))}
          {content.contactEmail ? (
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD54A]" aria-hidden="true" />
              <a href={`mailto:${content.contactEmail}`} className="break-all hover:underline">
                {content.contactEmail}
              </a>
            </li>
          ) : null}
        </ul>
      </div>

      <nav aria-label="Liên kết chân trang" className="lg:col-span-3">
        <p className="text-sm font-bold uppercase tracking-wider text-[#FFD54A]">Danh mục</p>
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-white/90 lg:grid-cols-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="hover:text-white hover:underline">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sm:col-span-2 lg:col-span-4">
        <p className="text-sm font-bold uppercase tracking-wider text-[#FFD54A]">Góp ý – Phản ánh</p>
        <p className="mt-4 text-sm leading-relaxed text-white/90">
          Người dân có thể gửi góp ý xây dựng, phản ánh về vệ sinh, cây xanh, chiếu sáng trên tuyến đường. Ý kiến được
          chuyển tới ban phụ trách.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="#to-chuc-phu-trach"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FFC107] px-5 py-2.5 text-sm font-bold text-[#0A2E5C] transition-colors hover:bg-[#FFB300]"
          >
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
            Gửi góp ý
          </a>
          <button
            type="button"
            onClick={onFocusQr}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/60 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <QrCode className="h-4 w-4" aria-hidden="true" />
            Mã QR trang
          </button>
        </div>
      </div>
    </div>
    <div className="border-t border-white/15">
      <p className="mx-auto max-w-[1320px] px-5 py-4 text-xs text-white/70 sm:px-6">
        © {new Date().getFullYear()} {ORGANIZATION_NAME} · {content.siteTitle}
      </p>
    </div>
  </footer>
);
