import test from 'node:test';
import assert from 'node:assert/strict';
import {DEFAULT_SITE_CONTENT} from '../data/defaultContent';
import {
  isSafeContentImageUrl,
  normalizeGoogleDriveImageUrl,
  validateAndSanitizeSiteContent,
} from './contentSchema';

test('normalizeGoogleDriveImageUrl converts share links to embeddable thumbnail URLs', () => {
  assert.equal(
    normalizeGoogleDriveImageUrl('https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view?usp=sharing'),
    'https://drive.google.com/thumbnail?id=1AbCdEfGhIjKlMnOpQrStUvWxYz&sz=w1600',
  );
  assert.equal(
    normalizeGoogleDriveImageUrl('https://drive.google.com/open?id=1AbCdEfGhIjKlMnOpQrStUvWxYz'),
    'https://drive.google.com/thumbnail?id=1AbCdEfGhIjKlMnOpQrStUvWxYz&sz=w1600',
  );
  assert.equal(
    normalizeGoogleDriveImageUrl('/src/assets/images/dan_van_route_hero_1795828515111.jpg'),
    '/src/assets/images/dan_van_route_hero_1795828515111.jpg',
  );
});

test('isSafeContentImageUrl allows https and local asset paths while blocking javascript/data/traversal', () => {
  assert.equal(isSafeContentImageUrl('https://example.com/photo.jpg'), true);
  assert.equal(isSafeContentImageUrl('/src/assets/images/photo.jpg'), true);
  assert.equal(isSafeContentImageUrl('javascript:alert(1)'), false);
  assert.equal(isSafeContentImageUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeContentImageUrl('/src/assets/../../etc/passwd'), false);
});

test('validateAndSanitizeSiteContent merges partial patches and normalizes Drive URLs', () => {
  const result = validateAndSanitizeSiteContent(
    {
      siteTitle: 'Dân vận số – Tuyến đường xanh Nguyễn Thị Lầu (Cập nhật)',
      heroImage: 'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view?usp=sharing',
    },
    DEFAULT_SITE_CONTENT,
  );
  assert.equal(result.error, undefined);
  assert.equal(result.content?.siteTitle, 'Dân vận số – Tuyến đường xanh Nguyễn Thị Lầu (Cập nhật)');
  assert.equal(
    result.content?.heroImage,
    'https://drive.google.com/thumbnail?id=1AbCdEfGhIjKlMnOpQrStUvWxYz&sz=w1600',
  );
  assert.equal(result.content?.organizations.length, DEFAULT_SITE_CONTENT.organizations.length);
});

test('validateAndSanitizeSiteContent rejects unsafe image URLs and empty titles', () => {
  const badTitle = validateAndSanitizeSiteContent({siteTitle: '   '}, DEFAULT_SITE_CONTENT);
  assert.ok(badTitle.error);

  const badImg = validateAndSanitizeSiteContent({heroImage: 'javascript:alert(1)'}, DEFAULT_SITE_CONTENT);
  assert.ok(badImg.error);
});
