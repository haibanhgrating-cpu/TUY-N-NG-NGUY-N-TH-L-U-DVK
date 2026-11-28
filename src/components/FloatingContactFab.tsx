import React, {useEffect, useMemo, useState} from 'react';
import {CheckCircle2, Mail, MessageSquarePlus, Send, X} from 'lucide-react';
import {
  buildFeedbackMailtoHref,
  FEEDBACK_CATEGORY_LABELS,
  formatFeedbackWithCategory,
  hasFeedbackErrors,
  validateCitizenFeedback,
  type CitizenFeedbackRecord,
  type FeedbackCategory,
} from '../utils/feedbackValidation';

interface FloatingContactFabProps {
  recipientEmail: string;
  onFeedbackCreated: (item: CitizenFeedbackRecord) => void;
}

type ContactTab = 'form' | 'email';

export const FloatingContactFab: React.FC<FloatingContactFabProps> = ({
  recipientEmail,
  onFeedbackCreated,
}) => {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ContactTab>('form');
  const [category, setCategory] = useState<FeedbackCategory>('gop-y');
  const [author, setAuthor] = useState('');
  const [phoneOrUnit, setPhoneOrUnit] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{author?: string; message?: string}>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitNotice, setSubmitNotice] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const mailtoHref = useMemo(
    () =>
      buildFeedbackMailtoHref({
        recipient: recipientEmail,
        category,
        author,
        phoneOrUnit,
        message,
      }),
    [recipientEmail, category, author, phoneOrUnit, message],
  );

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitNotice(null);
    setSubmitError(null);

    const validation = validateCitizenFeedback({author, phoneOrUnit, message});
    setErrors(validation);
    if (hasFeedbackErrors(validation)) {
      return;
    }

    setSubmitting(true);
    try {
      const formattedMessage = formatFeedbackWithCategory(category, message);
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          author,
          phoneOrUnit,
          message: formattedMessage,
        }),
      });
      const result = (await res.json()) as {item?: CitizenFeedbackRecord; error?: string};
      if (!res.ok || !result.item) {
        setSubmitError(result.error || 'Chưa gửi được phản ánh, vui lòng thử lại.');
        return;
      }

      onFeedbackCreated(result.item);
      setAuthor('');
      setPhoneOrUnit('');
      setMessage('');
      setErrors({});
      setSubmitNotice('Cảm ơn bà con! Góp ý đã được chuyển tới Ban ấp và Đoàn Thanh niên xã.');
    } catch {
      setSubmitError('Không thể kết nối máy chủ. Bạn có thể chuyển sang tab Gửi qua Email.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="no-print fixed right-5 bottom-5 z-40">
        <button
          type="button"
          onClick={() => {
            setSubmitNotice(null);
            setSubmitError(null);
            setOpen(true);
          }}
          aria-label="Mở hộp thoại gửi góp ý hoặc báo cáo vấn đề tuyến đường"
          data-testid="floating-contact-fab"
          className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#0B4EA2] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0B4EA2]/25 transition-transform duration-150 hover:scale-[1.02] hover:bg-[#093F86] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4EA2]"
        >
          <MessageSquarePlus className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Góp ý / Báo cáo</span>
        </button>
      </div>

      {/* Quick Contact & Report Modal */}
      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="fab-dialog-title"
          className="no-print fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
        >
          <div className="w-full max-w-lg rounded-t-2xl border border-[#DCE4EF] bg-white p-6 shadow-xl sm:rounded-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#DCE4EF] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0B4EA2]">
                  Tiếp nhận thông tin nhanh
                </p>
                <h2 id="fab-dialog-title" className="mt-1 font-editorial text-xl font-semibold text-[#1C1917]">
                  Góp ý &amp; Báo cáo tuyến đường Nguyễn Thị Lầu
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Đóng hộp thoại góp ý nhanh"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#57534E] hover:bg-[#EDF2F9] hover:text-[#1C1917]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Channel Tabs: Form vs Email */}
            <div
              role="tablist"
              aria-label="Chọn hình thức gửi liên hệ"
              className="mt-4 grid grid-cols-2 gap-1 rounded-xl bg-[#EDF2F9] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'form'}
                onClick={() => setActiveTab('form')}
                className={`min-h-[40px] rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeTab === 'form'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Gửi qua Form trực tuyến
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'email'}
                onClick={() => setActiveTab('email')}
                className={`min-h-[40px] rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeTab === 'email'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Gửi qua Email trực tiếp
              </button>
            </div>

            {/* Category Picker */}
            <div className="mt-4">
              <label htmlFor="fab-category" className="block text-xs font-semibold text-[#1C1917]">
                Chủ đề phản ánh / đóng góp
              </label>
              <select
                id="fab-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as FeedbackCategory)}
                className="mt-1.5 w-full rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
              >
                {(Object.keys(FEEDBACK_CATEGORY_LABELS) as FeedbackCategory[]).map((cat) => (
                  <option key={cat} value={cat}>
                    {FEEDBACK_CATEGORY_LABELS[cat]}
                  </option>
                ))}
              </select>
            </div>

            {activeTab === 'form' ? (
              <form onSubmit={handleSubmitForm} noValidate className="mt-4 space-y-3.5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fab-author" className="block text-xs font-semibold text-[#1C1917]">
                      Họ và tên <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="fab-author"
                      type="text"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="Nguyễn Văn An"
                      className="mt-1 w-full rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3 py-2 text-sm text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
                    />
                    {errors.author ? (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                        {errors.author}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <label htmlFor="fab-unit" className="block text-xs font-semibold text-[#1C1917]">
                      Số điện thoại / Số nhà
                    </label>
                    <input
                      id="fab-unit"
                      type="text"
                      value={phoneOrUnit}
                      onChange={(e) => setPhoneOrUnit(e.target.value)}
                      placeholder="Số nhà 18 · 0909..."
                      className="mt-1 w-full rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3 py-2 text-sm text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="fab-message" className="block text-xs font-semibold text-[#1C1917]">
                    Nội dung chi tiết <span className="text-red-700">*</span>
                  </label>
                  <textarea
                    id="fab-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Mô tả ý kiến đóng góp hoặc vị trí vấn đề cần hỗ trợ trên tuyến đường..."
                    className="mt-1 w-full rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3 py-2 text-sm text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
                  />
                  {errors.message ? (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                {submitError ? (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {submitError}
                  </p>
                ) : null}

                {submitNotice ? (
                  <div
                    role="status"
                    className="flex items-center gap-2 rounded-lg border border-[#BFD7FB] bg-[#EEF5FF] px-3 py-2 text-xs font-medium text-[#0B4EA2]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{submitNotice}</span>
                  </div>
                ) : null}

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="min-h-[44px] rounded-lg border border-[#C7D3E4] bg-white px-4 py-2 text-sm font-medium text-[#1C1917] hover:bg-[#F7F9FC]"
                  >
                    Đóng
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B4EA2] px-5 py-2 text-sm font-semibold text-white hover:bg-[#093F86] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? 'Đang gửi...' : 'Gửi phản ánh'}</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="mt-4 space-y-3.5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fab-email-author" className="block text-xs font-semibold text-[#1C1917]">
                      Họ và tên người gửi
                    </label>
                    <input
                      id="fab-email-author"
                      type="text"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="Nguyễn Văn An"
                      className="mt-1 w-full rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3 py-2 text-sm text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="fab-email-unit" className="block text-xs font-semibold text-[#1C1917]">
                      Số điện thoại / Số nhà
                    </label>
                    <input
                      id="fab-email-unit"
                      type="text"
                      value={phoneOrUnit}
                      onChange={(e) => setPhoneOrUnit(e.target.value)}
                      placeholder="Số nhà 18"
                      className="mt-1 w-full rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3 py-2 text-sm text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="fab-email-message" className="block text-xs font-semibold text-[#1C1917]">
                    Nội dung thư gửi ban phụ trách
                  </label>
                  <textarea
                    id="fab-email-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Nội dung sẽ được điền sẵn vào ứng dụng Email của bạn..."
                    className="mt-1 w-full rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3 py-2 text-sm text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="rounded-lg bg-[#F7F9FC] px-3 py-2 text-xs text-[#57534E]">
                  Địa chỉ nhận: <span className="font-mono font-medium text-[#1C1917]">{recipientEmail}</span>
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="min-h-[44px] rounded-lg border border-[#C7D3E4] bg-white px-4 py-2 text-sm font-medium text-[#1C1917] hover:bg-[#F7F9FC]"
                  >
                    Đóng
                  </button>
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B4EA2] px-5 py-2 text-sm font-semibold text-white hover:bg-[#093F86]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Mở ứng dụng Email</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
};
