import React, {useMemo, useState} from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Plus,
  Printer,
  RefreshCw,
  Settings2,
  Smartphone,
  Trash2,
} from 'lucide-react';
import QRCode from 'qrcode';
import type {
  ActionLinkKind,
  MicroPageData,
  PageActionLink,
  PageHighlightItem,
  PageThemeId,
} from '../types/page';
import {
  buildShareUrl,
  encodePagePayload,
  hasValidationErrors,
  validatePageData,
} from '../utils/pageCodec';
import {PAGE_PRESETS, PAGE_THEMES} from '../utils/presets';
import {MobilePageView} from './MobilePageView';
import {PrintPosterModal} from './PrintPosterModal';
import {QrCodeBox} from './QrCodeBox';

interface StudioWorkspaceProps {
  page: MicroPageData;
  onChange: (next: MicroPageData) => void;
  defaultBaseUrl: string;
  onOpenMobileFullscreen: (shortId?: string | null) => void;
  qrSectionRef: React.RefObject<HTMLDivElement | null>;
}

const LINK_KIND_OPTIONS: Array<{value: ActionLinkKind; label: string; placeholder: string}> = [
  {value: 'phone', label: 'Điện thoại', placeholder: '0909 123 456'},
  {value: 'zalo', label: 'Zalo', placeholder: '0909123456'},
  {value: 'email', label: 'Email', placeholder: 'ten@gmail.com'},
  {value: 'map', label: 'Bản đồ', placeholder: 'Địa chỉ hoặc link Google Maps'},
  {value: 'facebook', label: 'Facebook', placeholder: 'facebook.com/tenpage'},
  {value: 'web', label: 'Liên kết khác', placeholder: 'https://...'},
];

export const StudioWorkspace: React.FC<StudioWorkspaceProps> = ({
  page,
  onChange,
  defaultBaseUrl,
  onOpenMobileFullscreen,
  qrSectionRef,
}) => {
  const [shortId, setShortId] = useState<string | null>(null);
  const [customSlug, setCustomSlug] = useState('');
  const [isSavingShort, setIsSavingShort] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [customBaseUrl, setCustomBaseUrl] = useState('');
  const [showHostSettings, setShowHostSettings] = useState(false);
  const [posterOpen, setPosterOpen] = useState(false);

  const errors = useMemo(() => validatePageData(page), [page]);
  const isValid = !hasValidationErrors(errors);

  const activeBaseUrl = customBaseUrl.trim() || defaultBaseUrl;
  const encodedPayload = useMemo(() => encodePagePayload(page), [page]);

  const shareUrl = useMemo(() => {
    return buildShareUrl(activeBaseUrl, {
      shortId,
      payload: encodedPayload,
    });
  }, [activeBaseUrl, shortId, encodedPayload]);

  const updateField = <K extends keyof MicroPageData>(key: K, value: MicroPageData[K]) => {
    setShortId(null);
    setSaveError(null);
    onChange({...page, [key]: value});
  };

  const handleSelectPreset = (presetId: string) => {
    const found = PAGE_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setShortId(null);
    setSaveError(null);
    onChange(JSON.parse(JSON.stringify(found.data)) as MicroPageData);
  };

  const handleAddLink = () => {
    const newLink: PageActionLink = {
      id: `lnk-${Date.now()}`,
      kind: 'web',
      label: 'Liên kết mới',
      value: '',
    };
    updateField('links', [...page.links, newLink]);
  };

  const handleUpdateLink = (id: string, patch: Partial<PageActionLink>) => {
    updateField(
      'links',
      page.links.map((l) => (l.id === id ? {...l, ...patch} : l)),
    );
  };

  const handleRemoveLink = (id: string) => {
    updateField(
      'links',
      page.links.filter((l) => l.id !== id),
    );
  };

  const handleAddItem = () => {
    const newItem: PageHighlightItem = {
      id: `itm-${Date.now()}`,
      title: '',
      detail: '',
      note: '',
    };
    updateField('items', [...page.items, newItem]);
  };

  const handleUpdateItem = (id: string, patch: Partial<PageHighlightItem>) => {
    updateField(
      'items',
      page.items.map((item) => (item.id === id ? {...item, ...patch} : item)),
    );
  };

  const handleRemoveItem = (id: string) => {
    updateField(
      'items',
      page.items.filter((item) => item.id !== id),
    );
  };

  const handleCreateShortLink = async () => {
    if (!isValid) {
      setSaveError(errors.title || errors.email || 'Vui lòng hoàn thành thông tin hợp lệ trước khi tạo link ngắn.');
      return;
    }

    setIsSavingShort(true);
    setSaveError(null);
    try {
      const response = await fetch('/api/pages', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          page,
          customId: customSlug.trim() || undefined,
        }),
      });
      const result = (await response.json()) as {id?: string; error?: string};
      if (!response.ok || !result.id) {
        setSaveError(result.error || 'Không thể tạo link ngắn lúc này.');
        return;
      }
      setShortId(result.id);
    } catch {
      setSaveError('Mất kết nối máy chủ. Bạn vẫn có thể dùng mã QR tức thì bên trên.');
    } finally {
      setIsSavingShort(false);
    }
  };

  const handleCopyLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setSaveError('Trình duyệt không cho phép tự động sao chép, vui lòng chọn và copy thủ công.');
    }
  };

  const handleDownloadQrPng = async () => {
    if (!shareUrl) return;
    try {
      const dataUrl = await QRCode.toDataURL(shareUrl, {
        width: 720,
        margin: 3,
        errorCorrectionLevel: 'M',
        color: {dark: '#111827', light: '#FFFFFF'},
      });
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `ma-qr-${shortId || 'trang-di-dong'}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch {
      setSaveError('Không thể xuất ảnh QR.');
    }
  };

  return (
    <section id="studio" className="no-print scroll-mt-24 mx-auto max-w-[1360px] px-6 py-12">
      {/* Template selector bar */}
      <div id="templates" className="scroll-mt-24 flex flex-col gap-4 border-b border-neutral-200 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950">
            01. Chọn mẫu và chỉnh sửa nội dung
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            Mọi thay đổi hiển thị ngay trên khung điện thoại và tự cập nhật vào mã QR.
          </p>
        </div>

        <div
          role="group"
          aria-label="Chọn mẫu trang có sẵn"
          className="flex flex-wrap items-center gap-1.5 rounded-xl bg-neutral-100 p-1.5"
        >
          {PAGE_PRESETS.map((preset) => {
            const active = page.template === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.id)}
                className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                  active
                    ? 'bg-white text-neutral-950 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Studio Grid */}
      <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Form Editor (5 cols) */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 lg:col-span-5">
          <div className="space-y-5">
            <div>
              <label htmlFor="page-title" className="block text-sm font-semibold text-neutral-900">
                Tên trang / Thương hiệu <span className="text-red-600">*</span>
              </label>
              <input
                id="page-title"
                type="text"
                value={page.title}
                onChange={(e) => updateField('title', e.target.value)}
                placeholder="Ví dụ: Tiệm Cà Phê Mây hoặc Nguyễn Minh Anh"
                className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
              {errors.title ? (
                <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.title}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="page-subtitle" className="block text-sm font-semibold text-neutral-900">
                Dòng mô tả ngắn
              </label>
              <input
                id="page-subtitle"
                type="text"
                value={page.subtitle}
                onChange={(e) => updateField('subtitle', e.target.value)}
                placeholder="Ví dụ: Cà phê đặc sản · 07:00 – 22:00"
                className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div>
              <label htmlFor="page-description" className="block text-sm font-semibold text-neutral-900">
                Giới thiệu chi tiết
              </label>
              <textarea
                id="page-description"
                rows={3}
                value={page.description}
                onChange={(e) => updateField('description', e.target.value)}
                placeholder="Mô tả ngắn gọn về dịch vụ, thông điệp hoặc hướng dẫn cho khách..."
                className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="page-phone" className="block text-sm font-semibold text-neutral-900">
                  Số điện thoại (tạo danh bạ)
                </label>
                <input
                  id="page-phone"
                  type="tel"
                  value={page.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="0909 123 456"
                  className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
                />
              </div>

              <div>
                <label htmlFor="page-email" className="block text-sm font-semibold text-neutral-900">
                  Email liên hệ
                </label>
                <input
                  id="page-email"
                  type="email"
                  value={page.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="ten@gmail.com"
                  className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
                />
                {errors.email ? (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label htmlFor="page-location" className="block text-sm font-semibold text-neutral-900">
                Địa chỉ / Địa điểm
              </label>
              <input
                id="page-location"
                type="text"
                value={page.location}
                onChange={(e) => updateField('location', e.target.value)}
                placeholder="42 Trần Cao Vân, Quận 3, TP.HCM"
                className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
              />
            </div>

            {/* Theme Selection */}
            <div className="border-t border-neutral-200 pt-5">
              <span className="block text-sm font-semibold text-neutral-900">Bảng màu giao diện</span>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {(Object.keys(PAGE_THEMES) as PageThemeId[]).map((themeId) => {
                  const def = PAGE_THEMES[themeId];
                  const active = page.theme === themeId;
                  return (
                    <button
                      key={themeId}
                      type="button"
                      onClick={() => updateField('theme', themeId)}
                      className={`min-h-[40px] rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                        active
                          ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1E40AF]'
                          : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                      }`}
                    >
                      {def.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Links Editor */}
            <div className="border-t border-neutral-200 pt-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-semibold text-neutral-900">Nút bấm trên điện thoại</span>
                <button
                  type="button"
                  onClick={handleAddLink}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 hover:bg-neutral-50 whitespace-nowrap shrink-0"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Thêm nút</span>
                </button>
              </div>

              <div className="mt-3 space-y-3">
                {page.links.map((link, index) => {
                  const kindConfig = LINK_KIND_OPTIONS.find((k) => k.value === link.kind) || LINK_KIND_OPTIONS[5];
                  const linkError = errors.links?.[link.id];

                  return (
                    <div key={link.id} className="space-y-2 border-b border-neutral-100 pb-3 last:border-b-0 last:pb-0">
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                        <div className="sm:col-span-4">
                          <label htmlFor={`link-kind-${link.id}`} className="sr-only">
                            Loại nút {index + 1}
                          </label>
                          <select
                            id={`link-kind-${link.id}`}
                            value={link.kind}
                            onChange={(e) =>
                              handleUpdateLink(link.id, {kind: e.target.value as ActionLinkKind})
                            }
                            className="w-full rounded-lg border border-neutral-300 bg-white px-2.5 py-2 text-xs font-medium text-neutral-900 focus:border-[#1D4ED8] focus:outline-none"
                          >
                            {LINK_KIND_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="sm:col-span-7">
                          <label htmlFor={`link-label-${link.id}`} className="sr-only">
                            Nhãn hiển thị nút {index + 1}
                          </label>
                          <input
                            id={`link-label-${link.id}`}
                            type="text"
                            value={link.label}
                            onChange={(e) => handleUpdateLink(link.id, {label: e.target.value})}
                            placeholder="Tên nút (VD: Gọi đặt bàn)"
                            className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none"
                          />
                        </div>

                        <div className="flex justify-end sm:col-span-1">
                          <button
                            type="button"
                            onClick={() => handleRemoveLink(link.id)}
                            aria-label={`Xóa nút ${link.label || index + 1}`}
                            className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-neutral-400 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div>
                        <label htmlFor={`link-value-${link.id}`} className="sr-only">
                          Giá trị liên kết nút {index + 1}
                        </label>
                        <input
                          id={`link-value-${link.id}`}
                          type="text"
                          value={link.value}
                          onChange={(e) => handleUpdateLink(link.id, {value: e.target.value})}
                          placeholder={kindConfig.placeholder}
                          className="w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs text-neutral-800 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                        />
                        {linkError ? (
                          <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                            {linkError}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Highlight Items / Menu / Schedule */}
            <div className="border-t border-neutral-200 pt-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-semibold text-neutral-900">
                  Danh sách món / Dịch vụ / Lịch trình
                </span>
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 hover:bg-neutral-50 whitespace-nowrap shrink-0"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Thêm mục</span>
                </button>
              </div>

              <div className="mt-3 space-y-3">
                {page.items.map((item, index) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 gap-2 border-b border-neutral-100 pb-3 last:border-b-0 last:pb-0 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-6">
                      <label htmlFor={`item-title-${item.id}`} className="sr-only">
                        Tên mục {index + 1}
                      </label>
                      <input
                        id={`item-title-${item.id}`}
                        type="text"
                        value={item.title}
                        onChange={(e) => handleUpdateItem(item.id, {title: e.target.value})}
                        placeholder="Tên món / dịch vụ"
                        className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-5">
                      <label htmlFor={`item-detail-${item.id}`} className="sr-only">
                        Giá hoặc thời gian mục {index + 1}
                      </label>
                      <input
                        id={`item-detail-${item.id}`}
                        type="text"
                        value={item.detail}
                        onChange={(e) => handleUpdateItem(item.id, {detail: e.target.value})}
                        placeholder="Giá (VD: 45.000đ)"
                        className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 font-mono text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>
                    <div className="flex justify-end sm:col-span-1">
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        aria-label={`Xóa mục ${item.title || index + 1}`}
                        className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-neutral-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Middle: Live Mobile Preview (4 cols) */}
        <div className="flex flex-col items-center lg:col-span-4">
          <div className="flex w-full max-w-[375px] items-center justify-between pb-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700">
              <Smartphone className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
              <span>Xem trước trên điện thoại (375px)</span>
            </span>
            <button
              type="button"
              onClick={() => onOpenMobileFullscreen(shortId)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Mở toàn màn hình</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="w-full max-w-[375px] overflow-hidden rounded-[28px] border-[6px] border-neutral-900 bg-neutral-900 shadow-sm">
            <div className="flex items-center justify-center bg-neutral-900 py-2">
              <div className="h-1.5 w-16 rounded-full bg-neutral-700" />
            </div>
            <div className="max-h-[640px] overflow-y-auto bg-white">
              <MobilePageView page={page} embedded />
            </div>
          </div>
        </div>

        {/* Right: Live Scannable QR Code Panel (3 cols) */}
        <div
          id="qr-panel"
          ref={qrSectionRef}
          className="scroll-mt-24 rounded-2xl border border-neutral-200 bg-white p-6 lg:sticky lg:top-24 lg:col-span-3"
        >
          <h3 className="font-display text-lg font-bold text-neutral-950">
            Mã QR truy cập ngay
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-neutral-600">
            Mở camera điện thoại và quét mã dưới đây để truy cập trang web mà không cần mua tên miền.
          </p>

          <div className="mt-5 flex flex-col items-center rounded-xl border border-neutral-200 bg-[#FAFAFA] p-4">
            <QrCodeBox value={shareUrl} size={200} />
            <p className="mt-3 text-center text-xs font-medium text-neutral-700">
              {shortId
                ? `Đang dùng link ngắn /p/${shortId}`
                : 'Mã QR tức thì (chứa toàn bộ nội dung)'}
            </p>
          </div>

          {/* Primary QR Actions */}
          <div className="mt-4 space-y-2.5">
            <button
              type="button"
              onClick={handleCopyLink}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#111827] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1F2937] whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Đã sao chép liên kết</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Sao chép liên kết web</span>
                </>
              )}
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleDownloadQrPng}
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-50 whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tải mã QR</span>
              </button>
              <button
                type="button"
                onClick={() => setPosterOpen(true)}
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-50 whitespace-nowrap"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>In bảng QR</span>
              </button>
            </div>
          </div>

          {/* Short Link Persistence Section */}
          <div className="mt-5 border-t border-neutral-200 pt-4">
            <label htmlFor="custom-slug-input" className="block text-xs font-semibold text-neutral-800">
              Tạo đường dẫn ngắn gọn (tùy chọn)
            </label>
            <p className="mt-0.5 text-[11px] text-neutral-500">
              Lưu lên máy chủ để mã QR thưa hơn, dễ quét từ xa.
            </p>
            <div className="mt-2 flex gap-2">
              <input
                id="custom-slug-input"
                type="text"
                value={customSlug}
                onChange={(e) => setCustomSlug(e.target.value)}
                placeholder="vd: cafe-may"
                className="min-w-0 flex-1 rounded-lg border border-neutral-300 bg-white px-2.5 py-2 font-mono text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleCreateShortLink}
                disabled={isSavingShort}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isSavingShort ? 'animate-spin' : ''}`} aria-hidden="true" />
                <span>{isSavingShort ? 'Đang lưu...' : 'Lưu link'}</span>
              </button>
            </div>

            {saveError ? (
              <p role="alert" className="mt-2 text-xs font-medium text-red-600">
                {saveError}
              </p>
            ) : null}

            <div className="mt-3 rounded-lg bg-neutral-50 p-2.5">
              <p className="text-[11px] font-medium text-neutral-500">Địa chỉ trang hiện tại:</p>
              <p
                title={shareUrl}
                className="mt-0.5 line-clamp-2 break-all font-mono text-[11px] text-neutral-800"
                data-testid="share-url-display"
              >
                {shareUrl}
              </p>
            </div>
          </div>

          {/* Optional Base URL override */}
          <div className="mt-4 border-t border-neutral-200 pt-3">
            <button
              type="button"
              onClick={() => setShowHostSettings((prev) => !prev)}
              aria-expanded={showHostSettings}
              className="flex w-full items-center justify-between text-xs font-medium text-neutral-600 hover:text-neutral-950"
            >
              <span className="inline-flex items-center gap-1.5">
                <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tùy chỉnh địa chỉ gốc khi quét</span>
              </span>
              <span>{showHostSettings ? 'Ẩn' : 'Mở'}</span>
            </button>

            {showHostSettings ? (
              <div className="mt-2.5 space-y-1.5">
                <label htmlFor="base-url-input" className="block text-[11px] text-neutral-600">
                  Mặc định dùng địa chỉ máy chủ hiện tại. Nếu bạn dùng link chia sẻ công khai, hãy dán vào đây:
                </label>
                <input
                  id="base-url-input"
                  type="url"
                  value={customBaseUrl}
                  onChange={(e) => setCustomBaseUrl(e.target.value)}
                  placeholder={defaultBaseUrl}
                  className="w-full rounded-lg border border-neutral-300 bg-white px-2.5 py-2 font-mono text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <PrintPosterModal
        open={posterOpen}
        onClose={() => setPosterOpen(false)}
        title={page.title}
        subtitle={page.subtitle}
        shareUrl={shareUrl}
      />
    </section>
  );
};
