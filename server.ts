import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import {createServer as createViteServer} from 'vite';
import {DEFAULT_SITE_CONTENT} from './src/data/defaultContent';
import type {MicroPageData} from './src/types/page';
import {
  extractBearerOrHeaderKey,
  hashSecretKey,
  timingSafeCompareStrings,
  validateAdminSetupKey,
  verifyScryptHash,
} from './src/utils/adminAuth';
import {
  validateAndSanitizeSiteContent,
  type RouteSiteContent,
} from './src/utils/contentSchema';
import {
  hasFeedbackErrors,
  validateCitizenFeedback,
  type CitizenFeedbackRecord,
} from './src/utils/feedbackValidation';
import {hasValidationErrors, validatePageData} from './src/utils/pageCodec';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.join(__dirname, '.data');
const PAGES_FILE = path.join(DATA_DIR, 'pages.json');
const FEEDBACK_FILE = path.join(DATA_DIR, 'feedback.json');
const CONTENT_FILE = path.join(DATA_DIR, 'site-content.json');
const ADMIN_AUTH_FILE = path.join(DATA_DIR, 'admin-auth.json');

interface StoredPageRecord {
  id: string;
  page: MicroPageData;
  createdAt: string;
}

interface StoredAdminAuth {
  keyHash: string;
  claimedAt: string;
}

// Không dùng góp ý mẫu: chỉ hiện góp ý thật do người dân gửi.
const DEFAULT_FEEDBACK: CitizenFeedbackRecord[] = [];

function cloneDefaultContent(): RouteSiteContent {
  return JSON.parse(JSON.stringify(DEFAULT_SITE_CONTENT)) as RouteSiteContent;
}

function loadStoredPages(): Map<string, StoredPageRecord> {
  const map = new Map<string, StoredPageRecord>();
  try {
    if (fs.existsSync(PAGES_FILE)) {
      const raw = fs.readFileSync(PAGES_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as Record<string, StoredPageRecord>;
      for (const [id, record] of Object.entries(parsed)) {
        if (record && record.page && typeof record.page.title === 'string') {
          map.set(id, record);
        }
      }
    }
  } catch (err) {
    console.warn('Could not load saved pages store:', err);
  }
  return map;
}

function saveStoredPages(map: Map<string, StoredPageRecord>): void {
  try {
    fs.mkdirSync(DATA_DIR, {recursive: true});
    const obj = Object.fromEntries(map.entries());
    fs.writeFileSync(PAGES_FILE, JSON.stringify(obj, null, 2), 'utf-8');
  } catch (err) {
    console.warn('Could not persist pages store:', err);
  }
}

function loadFeedbackList(): CitizenFeedbackRecord[] {
  try {
    if (fs.existsSync(FEEDBACK_FILE)) {
      const raw = fs.readFileSync(FEEDBACK_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as CitizenFeedbackRecord[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Could not load feedback store:', err);
  }
  return [...DEFAULT_FEEDBACK];
}

function saveFeedbackList(list: CitizenFeedbackRecord[]): void {
  try {
    fs.mkdirSync(DATA_DIR, {recursive: true});
    fs.writeFileSync(FEEDBACK_FILE, JSON.stringify(list, null, 2), 'utf-8');
  } catch (err) {
    console.warn('Could not persist feedback store:', err);
  }
}

function loadSiteContent(): RouteSiteContent {
  const fallback = cloneDefaultContent();
  try {
    if (fs.existsSync(CONTENT_FILE)) {
      const raw = fs.readFileSync(CONTENT_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as unknown;
      const sanitized = validateAndSanitizeSiteContent(parsed, fallback);
      if (sanitized.content) {
        return sanitized.content;
      }
    }
  } catch (err) {
    console.warn('Could not load saved site content:', err);
  }
  return fallback;
}

function saveSiteContent(content: RouteSiteContent): void {
  try {
    fs.mkdirSync(DATA_DIR, {recursive: true});
    fs.writeFileSync(CONTENT_FILE, JSON.stringify(content, null, 2), 'utf-8');
  } catch (err) {
    console.warn('Could not persist site content:', err);
  }
}

function getEnvAdminKey(): string {
  const raw = process.env.CONTENT_ADMIN_KEY;
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed || trimmed === 'MY_CONTENT_ADMIN_KEY') return '';
  return trimmed;
}

function loadClaimedAdminAuth(): StoredAdminAuth | null {
  try {
    if (fs.existsSync(ADMIN_AUTH_FILE)) {
      const raw = fs.readFileSync(ADMIN_AUTH_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as StoredAdminAuth;
      if (parsed && typeof parsed.keyHash === 'string' && parsed.keyHash.includes(':')) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Could not load admin auth store:', err);
  }
  return null;
}

function saveClaimedAdminAuth(record: StoredAdminAuth): void {
  fs.mkdirSync(DATA_DIR, {recursive: true});
  fs.writeFileSync(ADMIN_AUTH_FILE, JSON.stringify(record, null, 2), {
    encoding: 'utf-8',
    mode: 0o600,
  });
}

function getAdminAuthStatus(): {configured: boolean; source: 'env' | 'claimed' | 'unset'} {
  if (getEnvAdminKey()) {
    return {configured: true, source: 'env'};
  }
  if (loadClaimedAdminAuth()) {
    return {configured: true, source: 'claimed'};
  }
  return {configured: false, source: 'unset'};
}

function verifyAdminRequest(req: express.Request): {ok: true} | {ok: false; status: number; error: string} {
  const envKey = getEnvAdminKey();
  const claimed = envKey ? null : loadClaimedAdminAuth();
  if (!envKey && !claimed) {
    return {
      ok: false,
      status: 503,
      error: 'Trang web chưa thiết lập khóa bí mật quản trị. Vui lòng khởi tạo khóa lần đầu trước khi chỉnh sửa.',
    };
  }

  const providedKey = extractBearerOrHeaderKey(req.headers);
  if (!providedKey) {
    return {
      ok: false,
      status: 401,
      error: 'Thiếu khóa bí mật quản trị (Authorization: Bearer <khóa> hoặc header x-admin-key).',
    };
  }

  if (envKey) {
    if (!timingSafeCompareStrings(providedKey, envKey)) {
      return {ok: false, status: 401, error: 'Khóa bí mật quản trị không chính xác.'};
    }
    return {ok: true};
  }

  if (!claimed || !verifyScryptHash(providedKey, claimed.keyHash)) {
    return {ok: false, status: 401, error: 'Khóa bí mật quản trị không chính xác.'};
  }

  return {ok: true};
}

function unwrapContentPayload(body: unknown): unknown {
  if (
    body &&
    typeof body === 'object' &&
    !Array.isArray(body) &&
    'content' in body &&
    Object.keys(body as Record<string, unknown>).length === 1
  ) {
    return (body as {content: unknown}).content;
  }
  return body;
}

function generateShortId(existing: Map<string, StoredPageRecord>): string {
  for (let attempt = 0; attempt < 8; attempt++) {
    const candidate = crypto.randomBytes(4).toString('base64url').slice(0, 6);
    if (!existing.has(candidate)) {
      return candidate;
    }
  }
  return crypto.randomBytes(6).toString('base64url').slice(0, 8);
}

async function startServer() {
  const app = express();
  const pageStore = loadStoredPages();
  let feedbackList = loadFeedbackList();
  let siteContent = loadSiteContent();

  app.use(express.json({limit: '512kb'}));

  app.get('/api/config', (req, res) => {
    const host = req.get('host') || '';
    const protocol = req.headers['x-forwarded-proto'] || req.protocol || 'https';
    const requestOrigin = host ? `${protocol}://${host}` : '';
    const envAppUrl = process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL' ? process.env.APP_URL : '';

    res.json({
      appUrl: envAppUrl || requestOrigin,
    });
  });

  app.get('/api/content/auth-status', (_req, res) => {
    res.json(getAdminAuthStatus());
  });

  app.post('/api/content/setup-key', (req, res) => {
    const status = getAdminAuthStatus();
    if (status.source !== 'unset') {
      res.status(409).json({error: 'Khóa bí mật quản trị đã được thiết lập trước đó.'});
      return;
    }

    const rawKey =
      typeof (req.body as {secretKey?: unknown})?.secretKey === 'string'
        ? (req.body as {secretKey: string}).secretKey
        : '';
    const validationError = validateAdminSetupKey(rawKey);
    if (validationError) {
      res.status(400).json({error: validationError});
      return;
    }

    try {
      const keyHash = hashSecretKey(rawKey.trim());
      saveClaimedAdminAuth({
        keyHash,
        claimedAt: new Date().toISOString(),
      });
      res.status(201).json({configured: true, source: 'claimed'});
    } catch {
      res.status(500).json({error: 'Không thể lưu khóa bí mật quản trị.'});
    }
  });

  app.get('/api/content', (_req, res) => {
    res.json({content: siteContent});
  });

  app.put('/api/content', (req, res) => {
    const auth = verifyAdminRequest(req);
    if (!auth.ok) {
      res.status(auth.status).json({error: auth.error});
      return;
    }

    const payload = unwrapContentPayload(req.body);
    const result = validateAndSanitizeSiteContent(payload, cloneDefaultContent());
    if (result.error || !result.content) {
      res.status(400).json({error: result.error || 'Dữ liệu nội dung không hợp lệ.'});
      return;
    }

    siteContent = result.content;
    saveSiteContent(siteContent);
    res.json({content: siteContent});
  });

  app.patch('/api/content', (req, res) => {
    const auth = verifyAdminRequest(req);
    if (!auth.ok) {
      res.status(auth.status).json({error: auth.error});
      return;
    }

    const payload = unwrapContentPayload(req.body);
    const result = validateAndSanitizeSiteContent(payload, siteContent);
    if (result.error || !result.content) {
      res.status(400).json({error: result.error || 'Dữ liệu cập nhật không hợp lệ.'});
      return;
    }

    siteContent = result.content;
    saveSiteContent(siteContent);
    res.json({content: siteContent});
  });

  app.post('/api/content/reset', (req, res) => {
    const auth = verifyAdminRequest(req);
    if (!auth.ok) {
      res.status(auth.status).json({error: auth.error});
      return;
    }

    siteContent = cloneDefaultContent();
    saveSiteContent(siteContent);
    res.json({content: siteContent});
  });

  // Góp ý chứa họ tên, số điện thoại người dân nên không công khai ra ngoài.
  // Admin xem góp ý trong Google Sheets (xem thư mục google-sheets/).
  app.get('/api/feedback', (_req, res) => {
    res.json({items: []});
  });

  app.post('/api/feedback', async (req, res) => {
    const body = req.body as {author?: string; phoneOrUnit?: string; message?: string};
    const input = {
      author: typeof body?.author === 'string' ? body.author : '',
      phoneOrUnit: typeof body?.phoneOrUnit === 'string' ? body.phoneOrUnit : '',
      message: typeof body?.message === 'string' ? body.message : '',
    };

    const errors = validateCitizenFeedback(input);
    if (hasFeedbackErrors(errors)) {
      res.status(400).json({error: errors.author || errors.message || 'Thông tin góp ý chưa hợp lệ.'});
      return;
    }

    const record: CitizenFeedbackRecord = {
      id: `fb-${crypto.randomBytes(4).toString('hex')}`,
      author: input.author.trim(),
      phoneOrUnit: input.phoneOrUnit.trim(),
      message: input.message.trim(),
      createdAt: new Date().toISOString(),
    };

    const webhook = process.env.SHEETS_WEBHOOK_URL;
    if (webhook) {
      try {
        const r = await fetch(webhook, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({...record, token: process.env.SHEETS_TOKEN || ''}),
          redirect: 'follow',
        });
        const text = await r.text();
        let ok = r.ok;
        try {
          ok = ok && (JSON.parse(text) as {ok?: boolean}).ok === true;
        } catch {
          ok = false;
        }
        if (!ok) throw new Error(`Sheets webhook rejected: ${r.status} ${text.slice(0, 200)}`);
      } catch (err) {
        console.error('Could not forward feedback to Google Sheets:', err);
        res.status(502).json({
          error: 'Chưa gửi được góp ý, vui lòng thử lại sau hoặc gọi điện trực tiếp cho Ban ấp.',
        });
        return;
      }
    } else {
      // Chưa cấu hình Google Sheets (ví dụ khi chạy thử trên máy): lưu tạm vào file.
      feedbackList = [record, ...feedbackList].slice(0, 50);
      saveFeedbackList(feedbackList);
    }

    res.status(201).json({item: {...record, author: '', phoneOrUnit: ''}});
  });

  app.post('/api/pages', (req, res) => {
    const body = req.body as {page?: MicroPageData; customId?: string};
    const page = body?.page;

    if (!page || typeof page !== 'object' || typeof page.title !== 'string') {
      res.status(400).json({error: 'Dữ liệu trang không hợp lệ.'});
      return;
    }

    const errors = validatePageData(page);
    if (hasValidationErrors(errors)) {
      res.status(400).json({error: errors.title || errors.email || 'Vui lòng kiểm tra lại các trường đã nhập.'});
      return;
    }

    let id = '';
    if (typeof body.customId === 'string' && body.customId.trim()) {
      const sanitized = body.customId
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-_]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 32);
      if (sanitized.length >= 3) {
        id = sanitized;
      }
    }

    if (!id) {
      id = generateShortId(pageStore);
    }

    const record: StoredPageRecord = {
      id,
      page: {
        template: page.template,
        theme: page.theme,
        title: page.title.trim(),
        subtitle: (page.subtitle || '').trim(),
        description: (page.description || '').trim(),
        location: (page.location || '').trim(),
        phone: (page.phone || '').trim(),
        email: (page.email || '').trim(),
        coverImage: page.coverImage || undefined,
        links: Array.isArray(page.links) ? page.links.slice(0, 12) : [],
        items: Array.isArray(page.items) ? page.items.slice(0, 20) : [],
      },
      createdAt: new Date().toISOString(),
    };

    pageStore.set(id, record);
    saveStoredPages(pageStore);

    res.status(201).json({id, page: record.page});
  });

  app.get('/api/pages/:id', (req, res) => {
    const {id} = req.params;
    const record = pageStore.get(id);
    if (!record) {
      res.status(404).json({error: 'Không tìm thấy trang với mã này.'});
      return;
    }
    res.json({id: record.id, page: record.page, createdAt: record.createdAt});
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
