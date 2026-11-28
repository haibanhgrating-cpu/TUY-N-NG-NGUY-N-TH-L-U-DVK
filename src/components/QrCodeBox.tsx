import React, {useEffect, useRef, useState} from 'react';
import QRCode from 'qrcode';

interface QrCodeBoxProps {
  value: string;
  size?: number;
  title?: string;
}

export const QrCodeBox: React.FC<QrCodeBoxProps> = ({value, size = 220, title = 'Mã QR truy cập trang web'}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [renderError, setRenderError] = useState(false);

  useEffect(() => {
    let active = true;
    const canvas = canvasRef.current;
    if (!canvas || !value) return;

    QRCode.toCanvas(
      canvas,
      value,
      {
        width: size,
        margin: 2,
        errorCorrectionLevel: 'M',
        color: {
          dark: '#111827',
          light: '#FFFFFF',
        },
      },
      (err) => {
        if (!active) return;
        setRenderError(Boolean(err));
      },
    );

    return () => {
      active = false;
    };
  }, [value, size]);

  if (!value || renderError) {
    return (
      <div
        className="flex items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-center text-xs text-neutral-500"
        style={{width: size, height: size}}
      >
        Không thể tạo mã QR cho liên kết hiện tại.
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      aria-label={title}
      data-testid="qr-code-canvas"
      className="rounded-xl border border-neutral-200 bg-white"
    />
  );
};
