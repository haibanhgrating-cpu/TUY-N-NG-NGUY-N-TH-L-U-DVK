import React, {useState} from 'react';
import {Check, Copy, Download, KeyRound, Printer, Settings2} from 'lucide-react';
import QRCode from 'qrcode';
import {normalizeBaseUrl} from '../utils/pageCodec';
import {PrintPosterModal} from './PrintPosterModal';
import {QrCodeBox} from './QrCodeBox';
import {RevealSection} from './RevealSection';

interface QrShareSectionProps {
  defaultBaseUrl: string;
  siteTitle: string;
  sectionRef: React.RefObject<HTMLElement | null>;
  onOpenAdmin: () => void;
}

export const QrShareSection: React.FC<QrShareSectionProps> = ({
  defaultBaseUrl,
  siteTitle,
  sectionRef,
  onOpenAdmin,
}) => {
  const [customBaseUrl, setCustomBaseUrl] = useState('');
  const [showHostEditor, setShowHostEditor] = useState(false);
  const [copied, setCopied] = useState(false);
  const [posterOpen, setPosterOpen] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const shareUrl = normalizeBaseUrl(customBaseUrl.trim() || defaultBaseUrl);

  const handleCopy = async () => {
    if (!shareUrl) return;
    setActionError(null);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setActionError('Không thể tự động sao chép, vui lòng chọn và sao chép thủ công.');
    }
  };

  const handleDownloadQr = async () => {
    if (!shareUrl) return;
    setActionError(null);
    try {
      const dataUrl = await QRCode.toDataURL(shareUrl, {
        width: 720,
        margin: 3,
        errorCorrectionLevel: 'M',
        color: {dark: '#1C1917', light: '#FFFFFF'},
      });
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'ma-qr-tuyen-duong-xanh-nguyen-thi-lau.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch {
      setActionError('Không thể tải ảnh mã QR.');
    }
  };

  return (
    <section
      id="qr-access"
      ref={sectionRef}
      className="no-print scroll-mt-28 bg-[#F7F9FC]"
    >
      <div className="mx-auto max-w-[1320px] px-6 py-14 lg:py-20">
        <RevealSection>
          <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-[#DCE4EF] bg-white p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0B4EA2]">
              Truy cập di động · Không cần tên miền
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#1C1917]">
              Quét mã QR để mở trang trên điện thoại
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              Trang web chạy trực tiếp trên địa chỉ đám mây bảo mật HTTPS nên không cần mua tên miền riêng. Quý vị chỉ cần tải ảnh mã QR hoặc in bảng gắn tại tuyến đường Nguyễn Thị Lầu để người dân quét bằng camera điện thoại.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B4EA2] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#093F86] whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Đã sao chép địa chỉ web</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Sao chép liên kết</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadQr}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#C7D3E4] bg-white px-4 py-2.5 text-sm font-medium text-[#1C1917] hover:bg-[#F7F9FC] whitespace-nowrap"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Tải mã QR (PNG)</span>
              </button>

              <button
                type="button"
                onClick={() => setPosterOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#C7D3E4] bg-white px-4 py-2.5 text-sm font-medium text-[#1C1917] hover:bg-[#F7F9FC] whitespace-nowrap"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>In bảng QR gắn tuyến đường</span>
              </button>
            </div>

            {actionError ? (
              <p role="alert" className="mt-3 text-xs font-medium text-red-700">
                {actionError}
              </p>
            ) : null}

            <div className="mt-6 border-t border-[#DCE4EF] pt-4">
              <p className="text-xs font-medium text-[#57534E]">Địa chỉ truy cập hiện tại:</p>
              <p
                title={shareUrl}
                className="mt-1 break-all font-mono text-xs text-[#1C1917]"
                data-testid="route-qr-url"
              >
                {shareUrl}
              </p>

              <button
                type="button"
                onClick={() => setShowHostEditor((prev) => !prev)}
                aria-expanded={showHostEditor}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#0B4EA2] hover:underline"
              >
                <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {showHostEditor
                    ? 'Ẩn tùy chỉnh liên kết chia sẻ'
                    : 'Dùng liên kết chia sẻ công khai khác'}
                </span>
              </button>

              {showHostEditor ? (
                <div className="mt-2.5 max-w-lg">
                  <label htmlFor="route-base-url" className="block text-xs text-[#57534E]">
                    Dán liên kết chia sẻ công khai nếu bạn muốn mọi điện thoại quét trực tiếp không cần đăng nhập:
                  </label>
                  <input
                    id="route-base-url"
                    type="url"
                    value={customBaseUrl}
                    onChange={(e) => setCustomBaseUrl(e.target.value)}
                    placeholder={defaultBaseUrl}
                    className="mt-1.5 w-full rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3 py-2 font-mono text-xs text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
                  />
                </div>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <div className="rounded-2xl border border-[#DCE4EF] bg-[#F7F9FC] p-6 text-center">
              <QrCodeBox
                value={shareUrl}
                size={220}
                title={`Mã QR truy cập ${siteTitle}`}
              />
              <p className="mt-3 font-editorial text-sm font-semibold text-[#1C1917]">
                {siteTitle}
              </p>
              <p className="mt-1 text-xs text-[#57534E]">
                Mở Camera trên iPhone hoặc Android để quét
              </p>
            </div>
          </div>
          </div>
        </RevealSection>
      </div>

      <footer className="border-t border-[#DCE4EF] bg-[#F7F9FC] pb-20 sm:pb-12">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-4 px-6 py-6 text-xs text-[#57534E] sm:flex-row sm:items-center sm:pr-48">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
            <span className="font-editorial text-sm font-semibold text-[#1C1917]">
              {siteTitle}
            </span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span>Cổng thông tin cộng đồng · Quét mã QR truy cập trên điện thoại</span>
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#C7D3E4] bg-white px-3.5 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#EDF2F9] whitespace-nowrap shrink-0"
          >
            <KeyRound className="h-3.5 w-3.5 text-[#0B4EA2]" aria-hidden="true" />
            <span>Quản trị nội dung (API)</span>
          </button>
        </div>
      </footer>

      <PrintPosterModal
        open={posterOpen}
        onClose={() => setPosterOpen(false)}
        title={siteTitle}
        subtitle="Quét mã QR để xem thông tin tuyến đường, hình ảnh và góp ý"
        shareUrl={shareUrl}
      />
    </section>
  );
};
