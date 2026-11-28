import crypto from 'node:crypto';

export function timingSafeCompareStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a, 'utf8').digest();
  const hashB = crypto.createHash('sha256').update(b, 'utf8').digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function hashSecretKey(secret: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(secret, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyScryptHash(secret: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex || keyHex.length !== 128) return false;
  try {
    const keyBuf = Buffer.from(keyHex, 'hex');
    const derived = crypto.scryptSync(secret, salt, 64);
    if (keyBuf.length !== derived.length) return false;
    return crypto.timingSafeEqual(keyBuf, derived);
  } catch {
    return false;
  }
}

export function extractBearerOrHeaderKey(headers: {
  authorization?: string | string[];
  'x-admin-key'?: string | string[];
}): string {
  const rawAuth = Array.isArray(headers.authorization)
    ? headers.authorization[0]
    : headers.authorization;
  if (typeof rawAuth === 'string') {
    const match = rawAuth.match(/^Bearer\s+(.+)$/i);
    if (match && match[1].trim()) {
      return match[1].trim();
    }
  }

  const rawHeader = Array.isArray(headers['x-admin-key'])
    ? headers['x-admin-key'][0]
    : headers['x-admin-key'];
  if (typeof rawHeader === 'string' && rawHeader.trim()) {
    return rawHeader.trim();
  }

  return '';
}

export function validateAdminSetupKey(secret: string): string | null {
  const trimmed = secret.trim();
  if (!trimmed) {
    return 'Vui lòng nhập khóa bí mật.';
  }
  if (trimmed.length < 8) {
    return 'Khóa bí mật cần ít nhất 8 ký tự.';
  }
  if (trimmed.length > 128) {
    return 'Khóa bí mật không vượt quá 128 ký tự.';
  }
  return null;
}
