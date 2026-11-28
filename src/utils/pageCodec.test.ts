import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildShareUrl,
  buildVCard,
  decodePagePayload,
  encodePagePayload,
  formatActionHref,
  hasValidationErrors,
  parseShortIdFromPath,
  validatePageData,
} from './pageCodec';
import type {MicroPageData} from '../types/page';

const samplePage: MicroPageData = {
  template: 'menu',
  theme: 'emerald',
  title: 'Tiệm Cà Phê Mây Sài Gòn',
  subtitle: 'Cà phê đặc sản & Bánh tươi · 07:00 – 22:00',
  description: 'Quán nhỏ yên tĩnh giữa lòng Quận 3, phục vụ cà phê rang xay mỗi ngày.',
  location: '42 Trần Cao Vân, Quận 3, TP.HCM',
  phone: '0909 123 456',
  email: 'chao@caphemay.vn',
  coverImage: '/src/assets/images/preset_cafe_cover_1795827929893.jpg',
  links: [
    {id: '1', kind: 'phone', label: 'Gọi đặt bàn', value: '0909 123 456'},
    {id: '2', kind: 'zalo', label: 'Nhắn Zalo', value: '0909123456'},
    {id: '3', kind: 'map', label: 'Xem chỉ đường', value: '42 Trần Cao Vân, Quận 3'},
  ],
  items: [
    {id: 'i1', title: 'Bạc xỉu kem muối', detail: '45.000đ', note: 'Best seller'},
    {id: 'i2', title: 'Matcha Latte Uji', detail: '55.000đ'},
  ],
};

test('encodePagePayload and decodePagePayload preserve Vietnamese UTF-8 data', () => {
  const encoded = encodePagePayload(samplePage);
  assert.ok(encoded.length > 10);
  assert.ok(!encoded.includes(' '), 'encoded payload must be URL-safe without spaces');

  const decoded = decodePagePayload(encoded);
  assert.ok(decoded !== null);
  assert.equal(decoded.title, samplePage.title);
  assert.equal(decoded.subtitle, samplePage.subtitle);
  assert.equal(decoded.description, samplePage.description);
  assert.equal(decoded.theme, 'emerald');
  assert.equal(decoded.coverImage, samplePage.coverImage);
  assert.equal(decoded.links.length, 3);
  assert.equal(decoded.items.length, 2);
  assert.equal(decoded.items[0].title, 'Bạc xỉu kem muối');
});

test('decodePagePayload returns null for malformed or unsafe payloads', () => {
  assert.equal(decodePagePayload(''), null);
  assert.equal(decodePagePayload('not-valid-lz-data!!!'), null);
});

test('formatActionHref normalizes phone, zalo, map, web, and blocks javascript XSS', () => {
  assert.equal(formatActionHref('phone', '0909 123 456'), 'tel:0909123456');
  assert.equal(formatActionHref('zalo', '0909 123 456'), 'https://zalo.me/0909123456');
  assert.equal(formatActionHref('web', 'quetmo.vn'), 'https://quetmo.vn');
  assert.equal(
    formatActionHref('map', 'Chợ Bến Thành'),
    'https://www.google.com/maps/search/?api=1&query=Ch%E1%BB%A3%20B%E1%BA%BFn%20Th%C3%A0nh',
  );
  assert.equal(formatActionHref('web', 'javascript:alert(1)'), null);
});

test('buildShareUrl builds clean short-id and payload URLs without double slashes', () => {
  assert.equal(
    buildShareUrl('https://demo.run.app/', {shortId: 'abc123'}),
    'https://demo.run.app/p/abc123',
  );
  assert.equal(
    buildShareUrl('demo.run.app', {payload: 'N4Igdg'}),
    'https://demo.run.app/?p=N4Igdg',
  );
});

test('validatePageData catches missing title, invalid email, and dangerous links', () => {
  const invalid: MicroPageData = {
    ...samplePage,
    title: '   ',
    email: 'sai-dinh-dang',
    links: [{id: 'bad', kind: 'web', label: 'Link xấu', value: 'javascript:alert(1)'}],
  };
  const errors = validatePageData(invalid);
  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.title);
  assert.ok(errors.email);
  assert.ok(errors.links?.bad);

  const validErrors = validatePageData(samplePage);
  assert.equal(hasValidationErrors(validErrors), false);
});

test('buildVCard creates valid vCard 3.0 payload', () => {
  const vcf = buildVCard(samplePage);
  assert.ok(vcf.includes('BEGIN:VCARD'));
  assert.ok(vcf.includes('FN;CHARSET=UTF-8:Tiệm Cà Phê Mây Sài Gòn'));
  assert.ok(vcf.includes('TEL;TYPE=CELL:0909 123 456'));
  assert.ok(vcf.includes('END:VCARD'));
});

test('parseShortIdFromPath extracts /p/:id cleanly', () => {
  assert.equal(parseShortIdFromPath('/p/qm8x2a'), 'qm8x2a');
  assert.equal(parseShortIdFromPath('/p/cafe-may/'), 'cafe-may');
  assert.equal(parseShortIdFromPath('/'), null);
});
