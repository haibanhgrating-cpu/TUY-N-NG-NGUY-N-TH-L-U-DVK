import React, {useEffect} from 'react';
import {Download, Printer, X} from 'lucide-react';
import QRCode from 'qrcode';
import {QrCodeBox} from './QrCodeBox';

interface PrintPosterModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  shareUrl: string;
}

export const PrintPosterModal: React.FC<PrintPosterModalProps> = ({
  open,
  onClose,
  title,
  subtitle,
  shareUrl,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadPoster = async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 1200;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#F7F9FC';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#0B4EA2';
    ctx.lineWidth = 5;
    ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);

    ctx.fillStyle = '#0B4EA2';
    ctx.font = '600 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MÔ HÌNH DÂN VẬN KHÉO CHUYỂN ĐỔI SỐ', canvas.width / 2, 128);

    ctx.fillStyle = '#1C1917';
    ctx.font = '700 38px serif';
    ctx.fillText(title.slice(0, 44), canvas.width / 2, 195);

    if (subtitle) {
      ctx.fillStyle = '#57534E';
      ctx.font = '400 22px sans-serif';
      ctx.fillText(subtitle.slice(0, 56), canvas.width / 2, 245);
    }

    const qrCanvas = document.createElement('canvas');
    await QRCode.toCanvas(qrCanvas, shareUrl, {
      width: 520,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {dark: '#1C1917', light: '#FFFFFF'},
    });

    ctx.drawImage(qrCanvas, (canvas.width - 520) / 2, 305);

    ctx.fillStyle = '#1C1917';
    ctx.font = '600 24px sans-serif';
    ctx.fillText('Mở Camera điện thoại và hướng vào mã QR để truy cập', canvas.width / 2, 905);

    ctx.fillStyle = '#57534E';
    ctx.font = '400 18px monospace';
    ctx.fillText(shareUrl.slice(0, 58), canvas.width / 2, 965);

    ctx.fillStyle = '#0B4EA2';
    ctx.font = '600 22px sans-serif';
    ctx.fillText('Sáng – Xanh – Sạch – Đẹp · Vì cộng đồng văn minh', canvas.width / 2, 1080);

    const pngUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = pngUrl;
    a.download = 'bang-qr-dan-van-so-nguyen-thi-lau.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="poster-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-[#DCE4EF] bg-white p-6 shadow-xl">
        <div className="no-print flex items-center justify-between border-b border-[#DCE4EF] pb-4">
          <h2 id="poster-modal-title" className="font-editorial text-lg font-bold text-[#1C1917]">
            Bảng mã QR gắn tuyến đường
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại bảng in mã QR"
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#57534E] hover:bg-[#EDF2F9] hover:text-[#1C1917]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 flex flex-col items-center rounded-xl border border-[#0B4EA2]/30 bg-[#F7F9FC] p-6 text-center">
          <p className="text-xs font-semibold tracking-wider text-[#0B4EA2]">
            MÔ HÌNH DÂN VẬN KHÉO CHUYỂN ĐỔI SỐ
          </p>
          <p className="mt-2 font-editorial text-xl font-bold text-[#1C1917]">
            {title}
          </p>
          {subtitle ? <p className="mt-1 text-xs text-[#57534E]">{subtitle}</p> : null}

          <div className="mt-5">
            <QrCodeBox value={shareUrl} size={220} title="Mã QR bản in gắn tuyến đường" />
          </div>

          <p className="mt-4 text-xs text-[#57534E]">
            Hướng camera điện thoại (iOS / Android) vào mã để xem thông tin tuyến đường
          </p>
        </div>

        <div className="no-print mt-5 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleDownloadPoster}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#C7D3E4] bg-white px-4 py-2 text-sm font-medium text-[#1C1917] hover:bg-[#F7F9FC] whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Tải ảnh bảng QR</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B4EA2] px-4 py-2 text-sm font-semibold text-white hover:bg-[#093F86] whitespace-nowrap shrink-0"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>In bảng QR</span>
          </button>
        </div>
      </div>
    </div>
  );
};
