import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractBearerOrHeaderKey,
  hashSecretKey,
  timingSafeCompareStrings,
  validateAdminSetupKey,
  verifyScryptHash,
} from './adminAuth';

test('hashSecretKey and verifyScryptHash validate matching key and reject wrong key', () => {
  const hash = hashSecretKey('dan-van-so-secret-2026');
  assert.equal(verifyScryptHash('dan-van-so-secret-2026', hash), true);
  assert.equal(verifyScryptHash('wrong-secret-key', hash), false);
  assert.equal(verifyScryptHash('anything', 'malformed-hash'), false);
});

test('timingSafeCompareStrings compares strings securely', () => {
  assert.equal(timingSafeCompareStrings('my-key-123', 'my-key-123'), true);
  assert.equal(timingSafeCompareStrings('my-key-123', 'my-key-124'), false);
  assert.equal(timingSafeCompareStrings('short', 'much-longer-string'), false);
});

test('extractBearerOrHeaderKey extracts Bearer token or X-Admin-Key', () => {
  assert.equal(
    extractBearerOrHeaderKey({authorization: 'Bearer abc-123-xyz'}),
    'abc-123-xyz',
  );
  assert.equal(extractBearerOrHeaderKey({'x-admin-key': 'header-key'}), 'header-key');
  assert.equal(extractBearerOrHeaderKey({}), '');
});

test('validateAdminSetupKey enforces minimum length', () => {
  assert.ok(validateAdminSetupKey('1234'));
  assert.equal(validateAdminSetupKey('khoa-bi-mat-2026'), null);
});
