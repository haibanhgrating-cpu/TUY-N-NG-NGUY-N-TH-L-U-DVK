import React from 'react';

export const GuideSection: React.FC = () => {
  return (
    <section id="guide" className="no-print scroll-mt-24 border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-[1360px] px-6 py-16">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
            Cách truy cập điện thoại bằng mã QR mà không cần mua tên miền
          </h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-600">
            Thay vì mua tên miền riêng (như .com hay .vn), trang web của bạn chạy trực tiếp trên địa chỉ đám mây có sẵn HTTPS và được mã hóa thành mã QR.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-neutral-200 pt-10 md:grid-cols-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-neutral-950">
              01. Soạn nội dung trang web
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Chọn mẫu danh thiếp, menu quán hoặc thiệp mời. Nhập số điện thoại, link Zalo, bản đồ và bảng giá sản phẩm ngay trên trình duyệt.
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-neutral-950">
              02. Tạo link hoặc dùng mã QR tức thì
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Mã QR mặc định tự đóng gói toàn bộ nội dung vào đường dẫn web miễn phí. Bạn cũng có thể bấm Lưu link để tạo đường dẫn ngắn gọn hơn.
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-neutral-950">
              03. Quét trực tiếp bằng camera
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Người dùng iPhone mở Camera mặc định, người dùng Android mở Camera hoặc Zalo để quét mã và truy cập ngay trang di động mượt mà.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-neutral-200 pt-10 md:grid-cols-2">
          <div>
            <h3 className="font-display text-base font-semibold text-neutral-950">
              Mã QR tức thì khác gì với link ngắn lưu trên máy chủ?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Mã QR tức thì chứa dữ liệu trực tiếp trong đường dẫn <span className="font-mono text-xs">?p=...</span> nên không phụ thuộc bộ nhớ máy chủ. Link ngắn <span className="font-mono text-xs">/p/ten-cua-ban</span> giúp hình mã QR đơn giản hơn, dễ quét khi in ở kích thước nhỏ.
            </p>
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-neutral-950">
              Lưu ý khi chia sẻ link từ môi trường thử nghiệm
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Nếu bạn muốn người khác quét mã trên điện thoại bất kỳ mà không cần đăng nhập tài khoản, hãy dùng liên kết chia sẻ công khai của ứng dụng và dán vào mục Tùy chỉnh địa chỉ gốc ở cột Mã QR.
            </p>
          </div>
        </div>
      </div>

      <footer className="border-t border-neutral-200 bg-[#FAFAFA]">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-6 py-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <span className="font-display text-sm font-semibold text-neutral-900">QuétMở</span>
          <span>Trang web di động &amp; mã QR tức thì · Không cần tên miền riêng</span>
        </div>
      </footer>
    </section>
  );
};
