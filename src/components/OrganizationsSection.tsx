import React, {useState} from 'react';
import {CheckCircle2, Send} from 'lucide-react';
import type {ResponsibleOrganization} from '../data/routeData';
import {
  hasFeedbackErrors,
  validateCitizenFeedback,
  type CitizenFeedbackRecord,
} from '../utils/feedbackValidation';
import {RevealSection} from './RevealSection';

interface OrganizationsSectionProps {
  organizations: ResponsibleOrganization[];
  feedbackList: CitizenFeedbackRecord[];
  loadingFeedback: boolean;
  onFeedbackCreated: (item: CitizenFeedbackRecord) => void;
}

export const OrganizationsSection: React.FC<OrganizationsSectionProps> = ({
  organizations,
  feedbackList,
  loadingFeedback,
  onFeedbackCreated,
}) => {
  const [selectedOrgId, setSelectedOrgId] = useState<string>('all');

  const [author, setAuthor] = useState('');
  const [phoneOrUnit, setPhoneOrUnit] = useState('');
  const [message, setMessage] = useState('');
  const [formErrors, setFormErrors] = useState<{author?: string; message?: string}>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitNotice, setSubmitNotice] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const effectiveSelectedId =
    selectedOrgId === 'all' || organizations.some((org) => org.id === selectedOrgId)
      ? selectedOrgId
      : 'all';

  const visibleOrgs =
    effectiveSelectedId === 'all'
      ? organizations
      : organizations.filter((org) => org.id === effectiveSelectedId);

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitNotice(null);
    setSubmitError(null);

    const validation = validateCitizenFeedback({author, phoneOrUnit, message});
    setFormErrors(validation);
    if (hasFeedbackErrors(validation)) {
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({author, phoneOrUnit, message}),
      });
      const result = (await res.json()) as {item?: CitizenFeedbackRecord; error?: string};
      if (!res.ok || !result.item) {
        setSubmitError(result.error || 'Chưa gửi được góp ý, vui lòng thử lại.');
        return;
      }

      onFeedbackCreated(result.item);
      setAuthor('');
      setPhoneOrUnit('');
      setMessage('');
      setFormErrors({});
      setSubmitNotice('Đã ghi nhận ý kiến của bạn gửi tới Tổ chức phụ trách tuyến đường.');
    } catch {
      setSubmitError('Không thể kết nối máy chủ để gửi góp ý.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="to-chuc-phu-trach"
      className="no-print scroll-mt-28 border-b border-[#DCE4EF] bg-white"
    >
      <div className="mx-auto max-w-[1320px] px-6 py-14 lg:py-20">
        <RevealSection>
          <div className="flex flex-col gap-5 border-b border-[#DCE4EF] pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B4EA2]">
                Phần III · Tổ chức phụ trách
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
                Các đơn vị phối hợp quản lý &amp; vận động tuyến đường
              </h2>
            </div>

            <div
              role="group"
              aria-label="Lọc đơn vị phụ trách"
              className="flex flex-wrap items-center gap-1 rounded-xl bg-[#EDF2F9] p-1"
            >
              <button
                type="button"
                onClick={() => setSelectedOrgId('all')}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  effectiveSelectedId === 'all'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Tất cả ({organizations.length})
              </button>
              {organizations.map((org) => (
                <button
                  key={org.id}
                  type="button"
                  onClick={() => setSelectedOrgId(org.id)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    effectiveSelectedId === org.id
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Đơn vị {org.order}
                </button>
              ))}
            </div>
          </div>

          {/* Organizations Structured List */}
          <div className="mt-8 divide-y divide-[#DCE4EF] border-b border-[#DCE4EF]">
            {visibleOrgs.map((org) => (
              <div
                key={org.id}
                className="grid grid-cols-1 gap-5 py-7 lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#B7791F]">
                      {org.order}
                    </span>
                    <h3 className="font-editorial text-xl font-semibold text-[#1C1917]">
                      {org.name}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#0B4EA2]">
                    {org.role}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-sm leading-relaxed text-[#44403C]">{org.scope}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#57534E]">
                    <span>{org.schedule}</span>
                    <span aria-hidden="true">·</span>
                    <span>{org.contactLabel}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Citizen Interaction & Feedback Desk */}
          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="font-editorial text-2xl font-semibold text-[#1C1917]">
                Gửi góp ý trực tiếp đến Tổ chức phụ trách
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                Cư dân và khách tham quan có thể gửi đề xuất chăm sóc cây xanh, phản ánh vệ sinh môi trường hoặc đóng góp sáng kiến cho tuyến đường Nguyễn Thị Lầu.
              </p>

              <form onSubmit={handleSubmitFeedback} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fb-author" className="block text-xs font-semibold text-[#1C1917]">
                      Họ và tên <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="fb-author"
                      type="text"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="Ví dụ: Nguyễn Văn An"
                      className="mt-1.5 w-full rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#0B4EA2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4EA2]/15"
                    />
                    {formErrors.author ? (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                        {formErrors.author}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="fb-unit" className="block text-xs font-semibold text-[#1C1917]">
                      Số điện thoại hoặc Tổ / Số nhà
                    </label>
                    <input
                      id="fb-unit"
                      type="text"
                      value={phoneOrUnit}
                      onChange={(e) => setPhoneOrUnit(e.target.value)}
                      placeholder="Ví dụ: Số nhà 24 · 0909..."
                      className="mt-1.5 w-full rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#0B4EA2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4EA2]/15"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="fb-message" className="block text-xs font-semibold text-[#1C1917]">
                    Nội dung góp ý / phản ánh <span className="text-red-700">*</span>
                  </label>
                  <textarea
                    id="fb-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Nhập ý kiến đóng góp xây dựng tuyến đường xanh Nguyễn Thị Lầu..."
                    className="mt-1.5 w-full rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#0B4EA2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4EA2]/15"
                  />
                  {formErrors.message ? (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                      {formErrors.message}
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
                    className="flex items-center gap-2 rounded-lg border border-[#BFD7FB] bg-[#EEF5FF] px-3.5 py-2.5 text-xs font-medium text-[#0B4EA2]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{submitNotice}</span>
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B4EA2] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#093F86] disabled:opacity-60 whitespace-nowrap"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Đang gửi góp ý...' : 'Gửi góp ý tuyến đường'}</span>
                </button>
              </form>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#DCE4EF] bg-[#F7F9FC] p-6">
                <div className="flex items-center justify-between border-b border-[#DCE4EF] pb-3">
                  <h4 className="font-editorial text-lg font-semibold text-[#1C1917]">
                    Ý kiến đóng góp gần đây
                  </h4>
                  <span className="font-mono text-xs tabular-nums text-[#57534E]">
                    {feedbackList.length} ghi nhận
                  </span>
                </div>

                {loadingFeedback ? (
                  <p className="py-6 text-sm text-[#57534E]">Đang tải danh sách góp ý...</p>
                ) : feedbackList.length === 0 ? (
                  <p className="py-6 text-sm text-[#57534E]">
                    Chưa có ý kiến đóng góp nào. Hãy gửi phản hồi đầu tiên cho tuyến đường.
                  </p>
                ) : (
                  <ul className="mt-2 divide-y divide-[#DCE4EF]" data-testid="feedback-list">
                    {feedbackList.slice(0, 5).map((item) => (
                      <li key={item.id} className="py-4 first:pt-2 last:pb-1">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#57534E]">
                          <span className="font-semibold text-[#1C1917]">{item.author}</span>
                          {item.phoneOrUnit ? (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{item.phoneOrUnit}</span>
                            </>
                          ) : null}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#292524]">
                          {item.message}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};
