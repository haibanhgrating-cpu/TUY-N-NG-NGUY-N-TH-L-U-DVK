export type FeedbackCategory = 'gop-y' | 've-sinh' | 'chieu-sang' | 'khac';

export const FEEDBACK_CATEGORY_LABELS: Record<FeedbackCategory, string> = {
  'gop-y': 'Góp ý xây dựng',
  've-sinh': 'Vệ sinh & Cây xanh',
  'chieu-sang': 'Chiếu sáng & Vỉa hè',
  khac: 'Phản ánh khác',
};

export interface CitizenFeedbackInput {
  author: string;
  phoneOrUnit: string;
  message: string;
}

export interface CitizenFeedbackRecord extends CitizenFeedbackInput {
  id: string;
  createdAt: string;
}

export interface FeedbackValidationErrors {
  author?: string;
  message?: string;
}

export function validateCitizenFeedback(input: CitizenFeedbackInput): FeedbackValidationErrors {
  const errors: FeedbackValidationErrors = {};
  const author = input.author.trim();
  const message = input.message.trim();

  if (!author) {
    errors.author = 'Vui lòng nhập họ tên người góp ý.';
  } else if (author.length > 80) {
    errors.author = 'Họ tên không vượt quá 80 ký tự.';
  }

  if (!message) {
    errors.message = 'Vui lòng nhập nội dung góp ý hoặc phản ánh.';
  } else if (message.length < 8) {
    errors.message = 'Nội dung góp ý cần tối thiểu 8 ký tự.';
  } else if (message.length > 600) {
    errors.message = 'Nội dung góp ý không vượt quá 600 ký tự.';
  }

  return errors;
}

export function hasFeedbackErrors(errors: FeedbackValidationErrors): boolean {
  return Boolean(errors.author || errors.message);
}

export function formatFeedbackWithCategory(category: FeedbackCategory, message: string): string {
  const trimmed = message.trim();
  const label = FEEDBACK_CATEGORY_LABELS[category];
  if (!label || !trimmed) return trimmed;
  return `[${label}] ${trimmed}`;
}

export function buildFeedbackMailtoHref(options: {
  recipient: string;
  category: FeedbackCategory;
  author: string;
  phoneOrUnit: string;
  message: string;
}): string {
  const label = FEEDBACK_CATEGORY_LABELS[options.category] || 'Góp ý';
  const subject = `[Dân vận số – Nguyễn Thị Lầu] ${label}`;
  const lines = [
    `Kính gửi Ban điều hành Tuyến đường xanh Nguyễn Thị Lầu,`,
    '',
    `Người gửi: ${options.author.trim() || 'Cư dân tuyến đường'}`,
    options.phoneOrUnit.trim() ? `Liên hệ / Địa chỉ: ${options.phoneOrUnit.trim()}` : '',
    `Chủ đề: ${label}`,
    '',
    `Nội dung:`,
    options.message.trim() || '(Vui lòng nhập nội dung tại đây)',
  ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));

  const params = new URLSearchParams({
    subject,
    body: lines.join('\n'),
  });

  return `mailto:${options.recipient}?${params.toString().replace(/\+/g, '%20')}`;
}
