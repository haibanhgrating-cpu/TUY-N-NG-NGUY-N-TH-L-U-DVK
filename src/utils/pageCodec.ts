import LZString from 'lz-string';
import type {
  ActionLinkKind,
  MicroPageData,
  PageActionLink,
  PageHighlightItem,
  PageTemplateId,
  PageThemeId,
  PageValidationErrors,
} from '../types/page';

const VALID_TEMPLATES: PageTemplateId[] = ['card', 'menu', 'event', 'service'];
const VALID_THEMES: PageThemeId[] = ['paper', 'cobalt', 'emerald', 'obsidian'];
const VALID_KINDS: ActionLinkKind[] = ['phone', 'zalo', 'email', 'facebook', 'map', 'web'];

const COVER_ALIAS_TO_PATH: Record<string, string> = {
  '@cafe': '/src/assets/images/preset_cafe_cover_1795827929893.jpg',
  '@studio': '/src/assets/images/preset_studio_avatar_1795827929612.jpg',
};

const COVER_PATH_TO_ALIAS: Record<string, string> = Object.fromEntries(
  Object.entries(COVER_ALIAS_TO_PATH).map(([alias, filePath]) => [filePath, alias]),
);

interface CompactPayload {
  v: 1;
  tp: PageTemplateId;
  th: PageThemeId;
  t: string;
  s: string;
  d: string;
  l: string;
  p: string;
  e: string;
  c?: string;
  lk: Array<[ActionLinkKind, string, string]>;
  it: Array<[string, string, string]>;
}

export function encodePagePayload(page: MicroPageData): string {
  const compact: CompactPayload = {
    v: 1,
    tp: VALID_TEMPLATES.includes(page.template) ? page.template : 'card',
    th: VALID_THEMES.includes(page.theme) ? page.theme : 'paper',
    t: page.title.trim(),
    s: page.subtitle.trim(),
    d: page.description.trim(),
    l: page.location.trim(),
    p: page.phone.trim(),
    e: page.email.trim(),
    ...(page.coverImage ? {c: COVER_PATH_TO_ALIAS[page.coverImage] || page.coverImage} : {}),
    lk: page.links
      .filter((link) => link.label.trim() && link.value.trim())
      .map((link) => [link.kind, link.label.trim(), link.value.trim()]),
    it: page.items
      .filter((item) => item.title.trim())
      .map((item) => [item.title.trim(), item.detail.trim(), (item.note || '').trim()]),
  };

  return LZString.compressToEncodedURIComponent(JSON.stringify(compact));
}

export function decodePagePayload(encoded: string): MicroPageData | null {
  if (!encoded || typeof encoded !== 'string') {
    return null;
  }

  try {
    const json = LZString.decompressFromEncodedURIComponent(encoded);
    if (!json) {
      return null;
    }

    const parsed = JSON.parse(json) as Partial<CompactPayload>;
    if (parsed.v !== 1 || typeof parsed.t !== 'string' || !parsed.t.trim()) {
      return null;
    }

    const template: PageTemplateId = VALID_TEMPLATES.includes(parsed.tp as PageTemplateId)
      ? (parsed.tp as PageTemplateId)
      : 'card';
    const theme: PageThemeId = VALID_THEMES.includes(parsed.th as PageThemeId)
      ? (parsed.th as PageThemeId)
      : 'paper';

    const links: PageActionLink[] = Array.isArray(parsed.lk)
      ? parsed.lk
          .filter(
            (entry): entry is [ActionLinkKind, string, string] =>
              Array.isArray(entry) &&
              entry.length >= 3 &&
              VALID_KINDS.includes(entry[0]) &&
              typeof entry[1] === 'string' &&
              typeof entry[2] === 'string',
          )
          .map(([kind, label, value], idx) => ({
            id: `lnk-${idx + 1}`,
            kind,
            label,
            value,
          }))
      : [];

    const items: PageHighlightItem[] = Array.isArray(parsed.it)
      ? parsed.it
          .filter(
            (entry): entry is [string, string, string] =>
              Array.isArray(entry) &&
              entry.length >= 2 &&
              typeof entry[0] === 'string' &&
              typeof entry[1] === 'string',
          )
          .map(([title, detail, note], idx) => ({
            id: `itm-${idx + 1}`,
            title,
            detail,
            note: note || undefined,
          }))
      : [];

    return {
      template,
      theme,
      title: parsed.t,
      subtitle: typeof parsed.s === 'string' ? parsed.s : '',
      description: typeof parsed.d === 'string' ? parsed.d : '',
      location: typeof parsed.l === 'string' ? parsed.l : '',
      phone: typeof parsed.p === 'string' ? parsed.p : '',
      email: typeof parsed.e === 'string' ? parsed.e : '',
      coverImage:
        typeof parsed.c === 'string'
          ? COVER_ALIAS_TO_PATH[parsed.c] || (isSafeImageUrl(parsed.c) ? parsed.c : undefined)
          : undefined,
      links,
      items,
    };
  } catch {
    return null;
  }
}

export function isSafeImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/src/assets/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function formatActionHref(kind: ActionLinkKind, rawValue: string): string | null {
  const value = rawValue.trim();
  if (!value) return null;

  const lower = value.toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('data:') || lower.startsWith('vbscript:')) {
    return null;
  }

  switch (kind) {
    case 'phone': {
      const cleaned = value.replace(/[^\d+]/g, '');
      return cleaned ? `tel:${cleaned}` : null;
    }
    case 'email': {
      return value.includes('@') ? `mailto:${value}` : null;
    }
    case 'zalo': {
      if (/^https?:\/\//i.test(value)) {
        return value;
      }
      const digits = value.replace(/[^\d]/g, '');
      if (digits) {
        return `https://zalo.me/${digits}`;
      }
      return `https://zalo.me/${encodeURIComponent(value.replace(/^@/, ''))}`;
    }
    case 'map': {
      if (/^https?:\/\//i.test(value)) {
        return value;
      }
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(value)}`;
    }
    case 'facebook':
    case 'web': {
      if (/^https?:\/\//i.test(value)) {
        return value;
      }
      return `https://${value}`;
    }
    default:
      return null;
  }
}

export function normalizeBaseUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function buildShareUrl(
  baseUrl: string,
  options: {shortId?: string | null; payload?: string},
): string {
  const cleanBase = normalizeBaseUrl(baseUrl);
  if (!cleanBase) return '';

  if (options.shortId) {
    return `${cleanBase}/p/${encodeURIComponent(options.shortId)}`;
  }

  if (options.payload) {
    return `${cleanBase}/?p=${options.payload}`;
  }

  return cleanBase;
}

export function validatePageData(page: MicroPageData): PageValidationErrors {
  const errors: PageValidationErrors = {};

  if (!page.title.trim()) {
    errors.title = 'Vui lòng nhập tên trang hoặc tên thương hiệu.';
  } else if (page.title.trim().length > 80) {
    errors.title = 'Tên trang không nên vượt quá 80 ký tự.';
  }

  if (page.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(page.email.trim())) {
    errors.email = 'Email chưa đúng định dạng (ví dụ: ten@gmail.com).';
  }

  const linkErrors: Record<string, string> = {};
  for (const link of page.links) {
    if (!link.label.trim() && link.value.trim()) {
      linkErrors[link.id] = 'Vui lòng nhập nhãn nút cho liên kết này.';
    } else if (link.label.trim() && !link.value.trim()) {
      linkErrors[link.id] = 'Vui lòng nhập số điện thoại hoặc đường dẫn.';
    } else if (link.value.trim() && formatActionHref(link.kind, link.value) === null) {
      linkErrors[link.id] = 'Giá trị liên kết không hợp lệ hoặc không an toàn.';
    }
  }

  if (Object.keys(linkErrors).length > 0) {
    errors.links = linkErrors;
  }

  return errors;
}

export function hasValidationErrors(errors: PageValidationErrors): boolean {
  return Boolean(
    errors.title ||
      errors.email ||
      (errors.links && Object.keys(errors.links).length > 0),
  );
}

export function buildVCard(page: MicroPageData): string {
  const safeName = page.title.replace(/[\r\n;]/g, ' ').trim() || 'Lien He';
  const safeTitle = page.subtitle.replace(/[\r\n;]/g, ' ').trim();
  const safeLocation = page.location.replace(/[\r\n;]/g, ' ').trim();
  const safeNote = page.description.replace(/[\r\n]/g, ' ').trim();

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN;CHARSET=UTF-8:${safeName}`,
    `N;CHARSET=UTF-8:${safeName};;;;`,
  ];

  if (safeTitle) {
    lines.push(`TITLE;CHARSET=UTF-8:${safeTitle}`);
  }
  if (page.phone.trim()) {
    lines.push(`TEL;TYPE=CELL:${page.phone.trim()}`);
  }
  if (page.email.trim()) {
    lines.push(`EMAIL:${page.email.trim()}`);
  }
  if (safeLocation) {
    lines.push(`ADR;TYPE=WORK;CHARSET=UTF-8:;;${safeLocation};;;;`);
  }
  if (safeNote) {
    lines.push(`NOTE;CHARSET=UTF-8:${safeNote}`);
  }

  lines.push('END:VCARD');
  return lines.join('\r\n');
}

export function parseShortIdFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/p\/([a-zA-Z0-9_-]{3,40})\/?$/);
  return match ? match[1] : null;
}
