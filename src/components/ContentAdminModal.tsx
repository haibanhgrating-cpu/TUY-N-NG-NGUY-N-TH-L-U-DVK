import React, {useEffect, useState} from 'react';
import {Check, Copy, Eye, EyeOff, KeyRound, Lock, RotateCcw, Save, ShieldCheck, X} from 'lucide-react';
import type {PhotoStoryItem} from '../data/routeData';
import type {RouteSiteContent} from '../utils/contentSchema';

interface ContentAdminModalProps {
  open: boolean;
  onClose: () => void;
  content: RouteSiteContent;
  apiBaseUrl: string;
  onContentUpdated: (nextContent: RouteSiteContent) => void;
}

interface AuthStatusResponse {
  configured: boolean;
  source: 'env' | 'claimed' | 'unset';
}

export const ContentAdminModal: React.FC<ContentAdminModalProps> = ({
  open,
  onClose,
  content,
  apiBaseUrl,
  onContentUpdated,
}) => {
  const [activeTab, setActiveTab] = useState<'edit' | 'api'>('edit');
  const [authStatus, setAuthStatus] = useState<AuthStatusResponse | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(false);

  // Kept strictly in component memory (never saved in localStorage/sessionStorage)
  const [adminKey, setAdminKey] = useState('');
  const [showKey, setShowKey] = useState(false);

  // First-run setup key
  const [setupKey, setSetupKey] = useState('');
  const [settingUpKey, setSettingUpKey] = useState(false);

  // Editable draft fields
  const [siteTitle, setSiteTitle] = useState(content.siteTitle);
  const [leadParagraph, setLeadParagraph] = useState(content.leadParagraph);
  const [heroImage, setHeroImage] = useState(content.heroImage);
  const [heroCaption, setHeroCaption] = useState(content.heroCaption);
  const [kioskImage, setKioskImage] = useState(content.kioskImage);
  const [kioskCaption, setKioskCaption] = useState(content.kioskCaption);
  const [photoStories, setPhotoStories] = useState<PhotoStoryItem[]>(content.photoStories);

  const [saving, setSaving] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedCurl, setCopiedCurl] = useState(false);

  useEffect(() => {
    if (!open) return;
    setSiteTitle(content.siteTitle);
    setLeadParagraph(content.leadParagraph);
    setHeroImage(content.heroImage);
    setHeroCaption(content.heroCaption);
    setKioskImage(content.kioskImage);
    setKioskCaption(content.kioskCaption);
    setPhotoStories(content.photoStories);
    setStatusMessage(null);
    setErrorMessage(null);
    setConfirmReset(false);
  }, [open, content]);

  useEffect(() => {
    if (!open) return;
    let active = true;
    setLoadingAuth(true);
    fetch('/api/content/auth-status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: AuthStatusResponse | null) => {
        if (active && data) {
          setAuthStatus(data);
        }
      })
      .catch(() => {
        // Ignore transient network errors
      })
      .finally(() => {
        if (active) setLoadingAuth(false);
      });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      active = false;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const effectiveOrigin =
    apiBaseUrl || (typeof window !== 'undefined' ? window.location.origin : '');

  const curlExample = `curl -X PATCH "${effectiveOrigin}/api/content" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer <KHÓA_BÍ_MẬT_CỦA_BẠN>" \\
  -d '{
    "siteTitle": "Dân vận số – Tuyến đường xanh Nguyễn Thị Lầu",
    "heroImage": "https://drive.google.com/file/d/<ID_ANH_DRIVE>/view?usp=sharing"
  }'`;

  const handleSetupKey = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);
    setSettingUpKey(true);
    try {
      const res = await fetch('/api/content/setup-key', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({secretKey: setupKey}),
      });
      const data = (await res.json()) as {configured?: boolean; source?: 'claimed'; error?: string};
      if (!res.ok) {
        setErrorMessage(data.error || 'Chưa thể thiết lập khóa bí mật.');
        return;
      }
      setAuthStatus({configured: true, source: 'claimed'});
      setAdminKey(setupKey.trim());
      setSetupKey('');
      setStatusMessage(
        'Đã thiết lập khóa bí mật thành công. Bạn có thể lưu nội dung ngay hoặc chia sẻ khóa riêng cho cộng tác viên.',
      );
    } catch {
      setErrorMessage('Không thể kết nối máy chủ để thiết lập khóa.');
    } finally {
      setSettingUpKey(false);
    }
  };

  const handleSaveContent = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    if (!adminKey.trim()) {
      setErrorMessage('Vui lòng nhập khóa bí mật quản trị để xác thực thay đổi.');
      return;
    }

    setSaving(true);
    try {
      const res = await fetch('/api/content', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminKey.trim()}`,
        },
        body: JSON.stringify({
          siteTitle,
          leadParagraph,
          heroImage,
          heroCaption,
          kioskImage,
          kioskCaption,
          photoStories,
        }),
      });
      const data = (await res.json()) as {content?: RouteSiteContent; error?: string};
      if (!res.ok || !data.content) {
        setErrorMessage(data.error || 'Không thể lưu nội dung. Vui lòng kiểm tra khóa bí mật.');
        return;
      }
      onContentUpdated(data.content);
      setStatusMessage('Đã cập nhật nội dung trang web và lưu trên máy chủ.');
    } catch {
      setErrorMessage('Không thể kết nối máy chủ khi lưu nội dung.');
    } finally {
      setSaving(false);
    }
  };

  const handleResetContent = async () => {
    setErrorMessage(null);
    setStatusMessage(null);

    if (!adminKey.trim()) {
      setErrorMessage('Vui lòng nhập khóa bí mật quản trị trước khi khôi phục mặc định.');
      setConfirmReset(false);
      return;
    }

    setResetting(true);
    try {
      const res = await fetch('/api/content/reset', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${adminKey.trim()}`,
        },
      });
      const data = (await res.json()) as {content?: RouteSiteContent; error?: string};
      if (!res.ok || !data.content) {
        setErrorMessage(data.error || 'Không thể khôi phục nội dung mặc định.');
        return;
      }
      onContentUpdated(data.content);
      setConfirmReset(false);
      setStatusMessage('Đã khôi phục toàn bộ nội dung về bản gốc ban đầu.');
    } catch {
      setErrorMessage('Không thể kết nối máy chủ.');
    } finally {
      setResetting(false);
    }
  };

  const handleCopyCurl = async () => {
    try {
      await navigator.clipboard.writeText(curlExample);
      setCopiedCurl(true);
      setTimeout(() => setCopiedCurl(false), 2000);
    } catch {
      setErrorMessage('Không thể tự động sao chép lệnh mẫu.');
    }
  };

  const updateStoryField = (index: number, field: keyof PhotoStoryItem, value: string) => {
    setPhotoStories((prev) =>
      prev.map((item, idx) => (idx === index ? {...item, [field]: value} : item)),
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="content-admin-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
    >
      <div className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#DCE4EF] bg-[#F7F9FC] shadow-xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#DCE4EF] bg-white px-6 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0B4EA2]">
              API Quản trị nội dung
            </p>
            <h2
              id="content-admin-title"
              className="mt-1 font-editorial text-xl font-semibold text-[#1C1917]"
            >
              Chỉnh sửa nội dung &amp; kết nối khóa bí mật
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ quản trị nội dung"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#57534E] transition-colors hover:bg-[#EDF2F9] hover:text-[#1C1917]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center justify-between gap-4 border-b border-[#DCE4EF] bg-[#F0F4FA] px-6 py-2.5">
          <div className="flex items-center gap-2" role="tablist" aria-label="Chế độ quản trị">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'edit'}
              onClick={() => setActiveTab('edit')}
              className={`min-h-[40px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'edit'
                  ? 'bg-[#0B4EA2] text-white'
                  : 'bg-white text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Chỉnh sửa nhanh
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'api'}
              onClick={() => setActiveTab('api')}
              className={`min-h-[40px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === 'api'
                  ? 'bg-[#0B4EA2] text-white'
                  : 'bg-white text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Tài liệu API (cURL / Công cụ ngoài)
            </button>
          </div>

          <div className="hidden items-center gap-1.5 text-xs text-[#57534E] sm:flex">
            <ShieldCheck className="h-4 w-4 text-[#0B4EA2]" aria-hidden="true" />
            <span>
              {loadingAuth
                ? 'Đang kiểm tra khóa...'
                : authStatus?.source === 'env'
                  ? 'Bảo vệ bởi biến môi trường'
                  : authStatus?.source === 'claimed'
                    ? 'Đã thiết lập khóa bí mật'
                    : 'Chưa thiết lập khóa'}
            </span>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {errorMessage ? (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
            >
              {errorMessage}
            </div>
          ) : null}

          {statusMessage ? (
            <div
              role="status"
              className="mb-4 rounded-xl border border-[#BFD7FB] bg-[#EEF5FF] px-4 py-3 text-xs font-medium text-[#0B4EA2]"
            >
              {statusMessage}
            </div>
          ) : null}

          {/* First-run setup banner when unset */}
          {authStatus?.source === 'unset' ? (
            <form
              onSubmit={handleSetupKey}
              className="mb-6 rounded-2xl border border-[#C7D3E4] bg-white p-5"
            >
              <div className="flex items-start gap-3">
                <KeyRound className="mt-0.5 h-5 w-5 shrink-0 text-[#B7791F]" aria-hidden="true" />
                <div>
                  <h3 className="font-editorial text-base font-semibold text-[#1C1917]">
                    Khởi tạo khóa bí mật lần đầu
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                    Trang web chưa có khóa quản trị. Hãy đặt một mật khẩu bí mật (tối thiểu 8 ký tự) để bảo vệ quyền sửa nội dung trang web và API. Hệ thống chỉ lưu mã băm bảo mật trên máy chủ.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <input
                  type="password"
                  value={setupKey}
                  onChange={(e) => setSetupKey(e.target.value)}
                  placeholder="Nhập khóa bí mật mới (ít nhất 8 ký tự)..."
                  aria-label="Khóa bí mật mới"
                  className="min-h-[44px] flex-1 rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3.5 py-2 text-sm text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={settingUpKey}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0B4EA2] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#093F86] disabled:opacity-60 whitespace-nowrap"
                >
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>{settingUpKey ? 'Đang khóa...' : 'Thiết lập khóa bí mật'}</span>
                </button>
              </div>
            </form>
          ) : null}

          {activeTab === 'edit' ? (
            <form onSubmit={handleSaveContent} className="space-y-5">
              {/* Secret key input for session-memory auth */}
              {authStatus?.source !== 'unset' ? (
                <div className="rounded-xl border border-[#DCE4EF] bg-white p-4">
                  <label
                    htmlFor="admin-secret-input"
                    className="block text-xs font-semibold text-[#1C1917]"
                  >
                    Khóa bí mật quản trị <span className="text-red-700">*</span>
                  </label>
                  <div className="mt-1.5 flex items-center gap-2">
                    <input
                      id="admin-secret-input"
                      type={showKey ? 'text' : 'password'}
                      value={adminKey}
                      onChange={(e) => setAdminKey(e.target.value)}
                      placeholder="Nhập khóa bí mật để xác thực..."
                      autoComplete="off"
                      className="min-h-[44px] flex-1 rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3.5 py-2 text-sm text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowKey((prev) => !prev)}
                      aria-label={showKey ? 'Ẩn khóa bí mật' : 'Hiện khóa bí mật'}
                      className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#C7D3E4] bg-white text-[#57534E] hover:bg-[#EDF2F9]"
                    >
                      {showKey ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              ) : null}

              <div className="space-y-4 rounded-xl border border-[#DCE4EF] bg-white p-5">
                <div>
                  <label htmlFor="edit-site-title" className="block text-xs font-semibold text-[#1C1917]">
                    Tiêu đề chính trang web
                  </label>
                  <input
                    id="edit-site-title"
                    type="text"
                    value={siteTitle}
                    onChange={(e) => setSiteTitle(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3.5 py-2 text-sm text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="edit-lead" className="block text-xs font-semibold text-[#1C1917]">
                    Đoạn giới thiệu mở đầu
                  </label>
                  <textarea
                    id="edit-lead"
                    rows={3}
                    value={leadParagraph}
                    onChange={(e) => setLeadParagraph(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="edit-hero-img" className="block text-xs font-semibold text-[#1C1917]">
                      Ảnh bìa đầu trang (hỗ trợ link Google Drive)
                    </label>
                    <input
                      id="edit-hero-img"
                      type="text"
                      value={heroImage}
                      onChange={(e) => setHeroImage(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3 py-2 font-mono text-xs text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-kiosk-img" className="block text-xs font-semibold text-[#1C1917]">
                      Ảnh bảng tin QR (hỗ trợ link Google Drive)
                    </label>
                    <input
                      id="edit-kiosk-img"
                      type="text"
                      value={kioskImage}
                      onChange={(e) => setKioskImage(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3 py-2 font-mono text-xs text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="edit-hero-caption" className="block text-xs font-semibold text-[#1C1917]">
                      Chú thích ảnh bìa
                    </label>
                    <input
                      id="edit-hero-caption"
                      type="text"
                      value={heroCaption}
                      onChange={(e) => setHeroCaption(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3 py-2 text-xs text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-kiosk-caption" className="block text-xs font-semibold text-[#1C1917]">
                      Chú thích ảnh bảng tin
                    </label>
                    <input
                      id="edit-kiosk-caption"
                      type="text"
                      value={kioskCaption}
                      onChange={(e) => setKioskCaption(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3 py-2 text-xs text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Photo Stories quick edit */}
              <div className="space-y-4 rounded-xl border border-[#DCE4EF] bg-white p-5">
                <h3 className="font-editorial text-base font-semibold text-[#1C1917]">
                  Bộ ảnh thực tế tuyến đường ({photoStories.length} mục)
                </h3>
                <div className="space-y-4 divide-y divide-[#DCE4EF]">
                  {photoStories.map((story, idx) => (
                    <div key={story.id} className="pt-4 first:pt-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B7791F]">
                        {story.figureNumber}
                      </p>
                      <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          value={story.title}
                          onChange={(e) => updateStoryField(idx, 'title', e.target.value)}
                          aria-label={`Tiêu đề ${story.figureNumber}`}
                          placeholder="Tiêu đề ảnh"
                          className="min-h-[42px] rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3 py-2 text-xs font-medium text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
                        />
                        <input
                          type="text"
                          value={story.image}
                          onChange={(e) => updateStoryField(idx, 'image', e.target.value)}
                          aria-label={`Đường dẫn ${story.figureNumber}`}
                          placeholder="Link ảnh hoặc Google Drive"
                          className="min-h-[42px] rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3 py-2 font-mono text-xs text-[#1C1917] focus:border-[#0B4EA2] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div>
                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#C7D3E4] bg-white px-4 py-2 text-xs font-medium text-[#57534E] hover:bg-[#EDF2F9] hover:text-[#1C1917]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Khôi phục mặc định</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={resetting}
                        onClick={handleResetContent}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-red-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-60"
                      >
                        <span>{resetting ? 'Đang khôi phục...' : 'Xác nhận khôi phục bản gốc'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="inline-flex min-h-[44px] items-center rounded-lg border border-[#C7D3E4] bg-white px-3 py-2 text-xs text-[#57534E]"
                      >
                        Hủy
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={saving || authStatus?.source === 'unset'}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B4EA2] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#093F86] disabled:opacity-60"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>{saving ? 'Đang lưu...' : 'Lưu thay đổi'}</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-5">
              <div className="rounded-xl border border-[#DCE4EF] bg-white p-5">
                <h3 className="font-editorial text-base font-semibold text-[#1C1917]">
                  Điểm cuối API &amp; Xác thực bằng khóa bí mật
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                  Bạn có thể gửi trực tiếp dữ liệu JSON hoặc liên kết chia sẻ ảnh Google Drive (hệ thống tự chuyển đổi sang định dạng hiển thị trực tiếp) bằng khóa bí mật qua header{' '}
                  <code className="rounded bg-[#EDF2F9] px-1.5 py-0.5 font-mono text-[#1C1917]">
                    Authorization: Bearer &lt;KHÓA_BÍ_MẬT&gt;
                  </code>{' '}
                  hoặc{' '}
                  <code className="rounded bg-[#EDF2F9] px-1.5 py-0.5 font-mono text-[#1C1917]">
                    x-admin-key
                  </code>
                  .
                </p>

                <dl className="mt-4 divide-y divide-[#DCE4EF] border-t border-b border-[#DCE4EF] text-xs">
                  <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-12">
                    <dt className="font-mono font-semibold text-[#0B4EA2] sm:col-span-4">GET /api/content</dt>
                    <dd className="text-[#44403C] sm:col-span-8">Đọc toàn bộ nội dung hiện tại của trang web (công khai).</dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-12">
                    <dt className="font-mono font-semibold text-[#0B4EA2] sm:col-span-4">PATCH /api/content</dt>
                    <dd className="text-[#44403C] sm:col-span-8">Cập nhật một phần các trường nội dung hoặc danh sách ảnh (cần khóa bí mật).</dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-12">
                    <dt className="font-mono font-semibold text-[#0B4EA2] sm:col-span-4">PUT /api/content</dt>
                    <dd className="text-[#44403C] sm:col-span-8">Thay thế toàn bộ cấu trúc nội dung trên trang (cần khóa bí mật).</dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-12">
                    <dt className="font-mono font-semibold text-[#0B4EA2] sm:col-span-4">POST /api/content/reset</dt>
                    <dd className="text-[#44403C] sm:col-span-8">Khôi phục nội dung về mặc định ban đầu (cần khóa bí mật).</dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl border border-[#DCE4EF] bg-white p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-editorial text-base font-semibold text-[#1C1917]">
                    Lệnh cURL mẫu cập nhật tiêu đề &amp; ảnh Google Drive
                  </h3>
                  <button
                    type="button"
                    onClick={handleCopyCurl}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#C7D3E4] bg-[#F7F9FC] px-3 py-1.5 text-xs font-semibold text-[#1C1917] hover:bg-[#EDF2F9]"
                  >
                    {copiedCurl ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#0B4EA2]" aria-hidden="true" />
                        <span>Đã sao chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Sao chép lệnh</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="mt-3 overflow-x-auto rounded-xl bg-[#1C1917] p-4 font-mono text-xs leading-relaxed text-[#F5F5F4]">
                  {curlExample}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
