import React, {useState} from 'react';
import {
  ArrowUpRight,
  Building2,
  Contact,
  Edit3,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import type {ActionLinkKind, MicroPageData} from '../types/page';
import {buildVCard, formatActionHref} from '../utils/pageCodec';
import {PAGE_THEMES} from '../utils/presets';

interface MobilePageViewProps {
  page: MicroPageData;
  embedded?: boolean;
  onEditInStudio?: () => void;
  onCreateNew?: () => void;
}

function getLinkIcon(kind: ActionLinkKind) {
  switch (kind) {
    case 'phone':
      return Phone;
    case 'zalo':
      return MessageCircle;
    case 'email':
      return Mail;
    case 'map':
      return MapPin;
    case 'facebook':
    case 'web':
    default:
      return Globe;
  }
}

export const MobilePageView: React.FC<MobilePageViewProps> = ({
  page,
  embedded = false,
  onEditInStudio,
  onCreateNew,
}) => {
  const theme = PAGE_THEMES[page.theme] || PAGE_THEMES.paper;
  const [imgFailed, setImgFailed] = useState(false);

  const handleSaveContact = () => {
    const vcf = buildVCard(page);
    const blob = new Blob([vcf], {type: 'text/vcard;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const safeFileName = (page.title || 'lien-he')
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '-')
      .replace(/^-|-$/g, '');
    a.download = `${safeFileName || 'lien-he'}.vcf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const validLinks = page.links.filter((link) => {
    const href = formatActionHref(link.kind, link.value);
    return Boolean(link.label.trim() && href);
  });

  const validItems = page.items.filter((item) => item.title.trim());

  const hasContactDetails = Boolean(page.phone.trim() || page.email.trim() || page.title.trim());

  const containerClasses = embedded
    ? `min-h-full w-full ${theme.pageBg} ${theme.textPrimary}`
    : `min-h-screen w-full ${theme.pageBg} ${theme.textPrimary}`;

  return (
    <div className={containerClasses} data-testid="mobile-page-view">
      <div className={embedded ? 'mx-auto w-full px-4 py-5' : 'mx-auto max-w-md px-5 py-7 pb-14'}>
        <article className={`overflow-hidden rounded-2xl border ${theme.border} ${theme.cardBg}`}>
          {page.coverImage && !imgFailed ? (
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-200">
              <img
                src={page.coverImage}
                alt={page.title || 'Ảnh đại diện trang'}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <div className={`flex items-center justify-between border-b px-5 py-4 ${theme.border} ${theme.accentBg}`}>
              <div className="flex items-center gap-2.5">
                <Building2 className={`h-4 w-4 ${theme.accentText}`} aria-hidden="true" />
                <span className={`text-xs font-semibold ${theme.accentText}`}>
                  {page.template === 'menu'
                    ? 'Thực đơn trực tuyến'
                    : page.template === 'event'
                      ? 'Thông tin sự kiện'
                      : page.template === 'service'
                        ? 'Dịch vụ & Bảng giá'
                        : 'Danh thiếp điện tử'}
                </span>
              </div>
            </div>
          )}

          <div className="p-5 sm:p-6">
            <h1
              className="font-display text-2xl font-bold tracking-tight"
              style={{textWrap: 'balance'}}
            >
              {page.title.trim() || 'Chưa đặt tên trang'}
            </h1>

            {page.subtitle.trim() ? (
              <p className={`mt-1.5 text-sm font-medium ${theme.textMuted}`}>{page.subtitle}</p>
            ) : null}

            {page.location.trim() || page.phone.trim() ? (
              <div className={`mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs ${theme.textMuted}`}>
                {page.location.trim() ? <span>{page.location}</span> : null}
                {page.location.trim() && page.phone.trim() ? (
                  <span aria-hidden="true">·</span>
                ) : null}
                {page.phone.trim() ? (
                  <span className="font-mono tabular-nums">{page.phone}</span>
                ) : null}
              </div>
            ) : null}

            {page.description.trim() ? (
              <p className={`mt-4 border-t pt-4 text-sm leading-relaxed ${theme.border} ${theme.textMuted}`}>
                {page.description}
              </p>
            ) : null}

            {validLinks.length > 0 ? (
              <div className="mt-5 flex flex-col gap-2.5">
                {validLinks.map((link, index) => {
                  const href = formatActionHref(link.kind, link.value) || '#';
                  const Icon = getLinkIcon(link.kind);
                  const isExternal = href.startsWith('http');
                  const buttonClass = index === 0 ? theme.buttonPrimary : theme.buttonSecondary;

                  return (
                    <a
                      key={link.id}
                      href={href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      onClick={(e) => {
                        if (embedded) e.preventDefault();
                      }}
                      className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${buttonClass}`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="truncate">{link.label}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 opacity-75" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            ) : null}

            {hasContactDetails && (page.phone.trim() || page.email.trim()) ? (
              <button
                type="button"
                onClick={embedded ? undefined : handleSaveContact}
                className={`mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${theme.accentBg} ${theme.accentText} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]`}
              >
                <Contact className="h-4 w-4" aria-hidden="true" />
                <span>Lưu vào danh bạ điện thoại (.vcf)</span>
              </button>
            ) : null}
          </div>
        </article>

        {validItems.length > 0 ? (
          <section
            aria-label="Danh mục nổi bật"
            className={`mt-4 rounded-2xl border p-5 ${theme.border} ${theme.cardBg}`}
          >
            <h2 className="font-display text-base font-semibold tracking-tight">
              {page.template === 'menu'
                ? 'Thực đơn nổi bật'
                : page.template === 'event'
                  ? 'Lịch trình chương trình'
                  : 'Dịch vụ & Thông tin'}
            </h2>

            <ul className={`mt-3 divide-y ${theme.border}`}>
              {validItems.map((item) => (
                <li key={item.id} className="flex items-start justify-between gap-4 py-3 first:pt-1 last:pb-1">
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{item.title}</p>
                    {item.note ? (
                      <p className={`mt-0.5 text-xs ${theme.textMuted}`}>{item.note}</p>
                    ) : null}
                  </div>
                  {item.detail ? (
                    <span className="shrink-0 font-mono text-sm font-semibold tabular-nums">
                      {item.detail}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {!embedded ? (
          <footer className={`mt-6 flex flex-col items-center gap-3 text-center text-xs ${theme.textMuted}`}>
            <p>Trang di động mở qua mã QR · Không cần tên miền riêng</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {onEditInStudio ? (
                <button
                  type="button"
                  onClick={onEditInStudio}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium ${theme.buttonSecondary}`}
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Chỉnh sửa trang này</span>
                </button>
              ) : null}
              {onCreateNew ? (
                <button
                  type="button"
                  onClick={onCreateNew}
                  className={`inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-xs font-medium ${theme.buttonPrimary}`}
                >
                  Tạo trang QR mới
                </button>
              ) : null}
            </div>
          </footer>
        ) : null}
      </div>
    </div>
  );
};
