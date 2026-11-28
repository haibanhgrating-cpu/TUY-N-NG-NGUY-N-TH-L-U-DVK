import React, {useEffect, useState} from 'react';
import {Mail, MapPin, Menu, QrCode, X} from 'lucide-react';
import {NAV_ITEMS, ORGANIZATION_AREA, ORGANIZATION_NAME} from '../data/siteExtras';
import {DoanLogo} from './DoanLogo';

interface SiteHeaderProps {
  onFocusQr: () => void;
  contactEmail?: string;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({onFocusQr, contactEmail}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#top');

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.href.slice(1)).filter((id) => id !== 'top');
    const onScroll = () => {
      let current = '#top';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = `#${id}`;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = NAV_ITEMS[NAV_ITEMS.length - 1].href;
      setActiveHref(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="no-print sticky top-0 z-30 shadow-[0_2px_12px_rgba(11,78,162,0.08)]">
      {/* Thin info strip */}
      <div className="hidden bg-[#0B4EA2] text-white sm:block">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-6 px-6 py-1.5 text-xs">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {ORGANIZATION_AREA}
          </span>
          {contactEmail ? (
            <a href={`mailto:${contactEmail}`} className="flex items-center gap-1.5 hover:underline">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {contactEmail}
            </a>
          ) : null}
        </div>
      </div>

      {/* Main navigation */}
      <div className="bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            className="flex min-w-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B4EA2]"
          >
            <DoanLogo size={48} />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[11px] font-semibold uppercase tracking-wider text-[#B7791F]">
                {ORGANIZATION_NAME}
              </span>
              <span className="block truncate text-sm font-bold text-[#0B4EA2] sm:text-base xl:text-sm">
                Tuyến đường Sáng – Xanh – Sạch – Đẹp
              </span>
            </span>
          </a>

          <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 xl:flex">
            {NAV_ITEMS.map((item) => {
              const active = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'true' : undefined}
                  className={`whitespace-nowrap rounded-md px-2 py-2 text-[13px] font-semibold uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4EA2] ${
                    active ? 'text-[#0B4EA2]' : 'text-[#44403C] hover:text-[#0B4EA2]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`mx-auto mt-0.5 block h-0.5 rounded-full bg-[#FFC107] transition-all ${active ? 'w-6' : 'w-0'}`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onFocusQr}
              className="hidden min-h-[42px] items-center gap-2 rounded-full bg-[#0B4EA2] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#093F86] sm:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4EA2]"
            >
              <QrCode className="h-4 w-4" aria-hidden="true" />
              Mã QR
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#C7D3E4] text-[#0B4EA2] xl:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav id="mobile-nav" aria-label="Điều hướng di động" className="border-t border-[#DCE4EF] bg-white xl:hidden">
            <ul className="mx-auto max-w-[1320px] px-4 py-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wide ${
                      activeHref === item.href ? 'bg-[#EEF5FF] text-[#0B4EA2]' : 'text-[#44403C]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onFocusQr();
                  }}
                  className="mt-1 flex w-full items-center gap-2 rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wide text-[#0B4EA2]"
                >
                  <QrCode className="h-4 w-4" aria-hidden="true" />
                  Mã QR truy cập
                </button>
              </li>
            </ul>
          </nav>
        ) : null}
      </div>
    </header>
  );
};
