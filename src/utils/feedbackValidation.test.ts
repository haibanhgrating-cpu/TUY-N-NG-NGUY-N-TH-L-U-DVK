import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFeedbackMailtoHref,
  formatFeedbackWithCategory,
  hasFeedbackErrors,
  validateCitizenFeedback,
} from './feedbackValidation';

test('validateCitizenFeedback accepts valid Vietnamese feedback', () => {
  const errors = validateCitizenFeedback({
    author: 'Trần Văn Bình',
    phoneOrUnit: 'Tổ dân phố 3',
    message: 'Đề xuất bổ sung thêm chậu hoa giấy ở đầu tuyến đường Nguyễn Thị Lầu.',
  });
  assert.equal(hasFeedbackErrors(errors), false);
});

test('validateCitizenFeedback rejects empty author and short message', () => {
  const errors = validateCitizenFeedback({
    author: '   ',
    phoneOrUnit: '',
    message: 'Ngắn',
  });
  assert.equal(hasFeedbackErrors(errors), true);
  assert.ok(errors.author);
  assert.ok(errors.message);
});

test('formatFeedbackWithCategory prepends Vietnamese category tag cleanly', () => {
  assert.equal(
    formatFeedbackWithCategory('chieu-sang', 'Đèn đường số 12 bị tắt'),
    '[Chiếu sáng & Vỉa hè] Đèn đường số 12 bị tắt',
  );
});

test('buildFeedbackMailtoHref encodes recipient, subject, and body cleanly', () => {
  const href = buildFeedbackMailtoHref({
    recipient: 'nhuttaodtn01072025@gmail.com',
    category: 've-sinh',
    author: 'Nguyễn An',
    phoneOrUnit: 'Số nhà 15',
    message: 'Cần thu gom lá cây ở đầu ngõ.',
  });
  assert.ok(href.startsWith('mailto:nhuttaodtn01072025@gmail.com?'));
  assert.ok(href.includes('subject='));
  assert.ok(href.includes('body='));
  assert.ok(!href.includes('+'), 'Spaces should be %20 encoded in mailto URLs');
});
