import type {
  PhotoStoryItem,
  ResponsibleOrganization,
  RoutePillar,
  RouteSpecification,
} from '../data/routeData';
import type {RouteWaypoint} from '../data/routeMapData';

export interface RouteSiteContent {
  siteTitle: string;
  ribbonItems: [string, string, string];
  leadParagraph: string;
  goalHeading: string;
  goalSummary: string;
  goalFooterNote: string;
  heroImage: string;
  heroCaption: string;
  kioskImage: string;
  kioskCaption: string;
  pullQuote: string;
  specifications: RouteSpecification[];
  pillars: RoutePillar[];
  photoStories: PhotoStoryItem[];
  organizations: ResponsibleOrganization[];
  waypoints: RouteWaypoint[];
  contactEmail: string;
}

export function normalizeGoogleDriveImageUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  // Match https://drive.google.com/file/d/<ID>/view or /preview
  const fileMatch = trimmed.match(/^https?:\/\/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]{10,120})/i);
  if (fileMatch) {
    return `https://drive.google.com/thumbnail?id=${fileMatch[1]}&sz=w1600`;
  }

  // Match https://drive.google.com/open?id=<ID> or /uc?id=<ID>
  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname.toLowerCase() === 'drive.google.com') {
      const idParam = parsed.searchParams.get('id');
      if (idParam && /^[a-zA-Z0-9_-]{10,120}$/.test(idParam)) {
        return `https://drive.google.com/thumbnail?id=${idParam}&sz=w1600`;
      }
    }
  } catch {
    // Non-URL relative path handled below
  }

  return trimmed;
}

export function isSafeContentImageUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (/^\/src\/assets\/[a-zA-Z0-9_./-]+$/.test(trimmed)) {
    return !trimmed.includes('..');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function cleanString(value: unknown, maxLen: number): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.slice(0, maxLen);
}

export function validateAndSanitizeSiteContent(
  input: unknown,
  fallback: RouteSiteContent,
): {content?: RouteSiteContent; error?: string} {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return {error: 'Dữ liệu nội dung phải là một đối tượng JSON hợp lệ.'};
  }

  const raw = input as Record<string, unknown>;
  const next: RouteSiteContent = JSON.parse(JSON.stringify(fallback)) as RouteSiteContent;

  if (raw.siteTitle !== undefined) {
    const title = cleanString(raw.siteTitle, 140);
    if (!title) return {error: 'Tiêu đề trang (siteTitle) không được để trống.'};
    next.siteTitle = title;
  }

  if (raw.ribbonItems !== undefined) {
    if (!Array.isArray(raw.ribbonItems) || raw.ribbonItems.length !== 3) {
      return {error: 'ribbonItems phải là mảng gồm đúng 3 chuỗi.'};
    }
    const items = raw.ribbonItems.map((item) => cleanString(item, 80) || '');
    next.ribbonItems = [items[0], items[1], items[2]];
  }

  if (raw.leadParagraph !== undefined) {
    const lead = cleanString(raw.leadParagraph, 1200);
    if (!lead) return {error: 'Đoạn giới thiệu (leadParagraph) không được để trống.'};
    next.leadParagraph = lead;
  }

  if (raw.goalHeading !== undefined) {
    const val = cleanString(raw.goalHeading, 80);
    if (val !== null) next.goalHeading = val;
  }

  if (raw.goalSummary !== undefined) {
    const val = cleanString(raw.goalSummary, 400);
    if (val !== null) next.goalSummary = val;
  }

  if (raw.goalFooterNote !== undefined) {
    const val = cleanString(raw.goalFooterNote, 120);
    if (val !== null) next.goalFooterNote = val;
  }

  if (raw.heroImage !== undefined) {
    if (typeof raw.heroImage !== 'string') {
      return {error: 'Đường dẫn ảnh chính (heroImage) không hợp lệ.'};
    }
    const normalized = normalizeGoogleDriveImageUrl(raw.heroImage);
    if (!isSafeContentImageUrl(normalized)) {
      return {error: 'Đường dẫn ảnh chính (heroImage) phải là liên kết https://, http:// hoặc ảnh nội bộ.'};
    }
    next.heroImage = normalized;
  }

  if (raw.heroCaption !== undefined) {
    const val = cleanString(raw.heroCaption, 300);
    if (val !== null) next.heroCaption = val;
  }

  if (raw.kioskImage !== undefined) {
    if (typeof raw.kioskImage !== 'string') {
      return {error: 'Đường dẫn ảnh bảng tin (kioskImage) không hợp lệ.'};
    }
    const normalized = normalizeGoogleDriveImageUrl(raw.kioskImage);
    if (!isSafeContentImageUrl(normalized)) {
      return {error: 'Đường dẫn ảnh bảng tin (kioskImage) không hợp lệ.'};
    }
    next.kioskImage = normalized;
  }

  if (raw.kioskCaption !== undefined) {
    const val = cleanString(raw.kioskCaption, 300);
    if (val !== null) next.kioskCaption = val;
  }

  if (raw.pullQuote !== undefined) {
    const val = cleanString(raw.pullQuote, 500);
    if (val !== null) next.pullQuote = val;
  }

  if (raw.contactEmail !== undefined) {
    const val = cleanString(raw.contactEmail, 120);
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      return {error: 'contactEmail không đúng định dạng email.'};
    }
    next.contactEmail = val;
  }

  if (raw.specifications !== undefined) {
    if (!Array.isArray(raw.specifications) || raw.specifications.length === 0 || raw.specifications.length > 10) {
      return {error: 'specifications phải là danh sách từ 1 đến 10 mục.'};
    }
    const specs: RouteSpecification[] = [];
    for (const entry of raw.specifications) {
      if (!entry || typeof entry !== 'object') {
        return {error: 'Mỗi mục specifications phải là object {label, value}.'};
      }
      const obj = entry as Record<string, unknown>;
      const label = cleanString(obj.label, 80);
      const value = cleanString(obj.value, 300);
      if (!label || !value) {
        return {error: 'Mỗi mục specifications phải có đủ label và value.'};
      }
      specs.push({label, value});
    }
    next.specifications = specs;
  }

  if (raw.pillars !== undefined) {
    if (!Array.isArray(raw.pillars) || raw.pillars.length === 0 || raw.pillars.length > 8) {
      return {error: 'pillars phải là danh sách từ 1 đến 8 mục.'};
    }
    const pillars: RoutePillar[] = [];
    for (let i = 0; i < raw.pillars.length; i++) {
      const entry = raw.pillars[i];
      if (!entry || typeof entry !== 'object') {
        return {error: 'Mỗi mục pillars phải là object hợp lệ.'};
      }
      const obj = entry as Record<string, unknown>;
      const title = cleanString(obj.title, 140);
      const summary = cleanString(obj.summary, 500);
      const index = cleanString(obj.index, 10) || `${String(i + 1).padStart(2, '0')}.`;
      if (!title || !summary) {
        return {error: 'Mỗi mục pillars phải có title và summary.'};
      }
      pillars.push({index, title, summary});
    }
    next.pillars = pillars;
  }

  if (raw.photoStories !== undefined) {
    if (!Array.isArray(raw.photoStories) || raw.photoStories.length === 0 || raw.photoStories.length > 12) {
      return {error: 'photoStories phải là danh sách từ 1 đến 12 ảnh.'};
    }
    const stories: PhotoStoryItem[] = [];
    for (let i = 0; i < raw.photoStories.length; i++) {
      const entry = raw.photoStories[i];
      if (!entry || typeof entry !== 'object') {
        return {error: 'Mỗi mục photoStories phải là object hợp lệ.'};
      }
      const obj = entry as Record<string, unknown>;
      const title = cleanString(obj.title, 160);
      const subtitle = cleanString(obj.subtitle, 100) || '';
      const body = cleanString(obj.body, 800);
      const caption = cleanString(obj.caption, 260) || title || '';
      const rawImage = typeof obj.image === 'string' ? normalizeGoogleDriveImageUrl(obj.image) : '';
      if (!title || !body || !isSafeContentImageUrl(rawImage)) {
        return {error: `Ảnh số ${i + 1} trong photoStories thiếu title, body hoặc image không hợp lệ.`};
      }
      stories.push({
        id: cleanString(obj.id, 40) || `photo-${i + 1}`,
        figureNumber: cleanString(obj.figureNumber, 20) || `Ảnh ${String(i + 2).padStart(2, '0')}`,
        title,
        subtitle,
        body,
        caption,
        image: rawImage,
        alt: cleanString(obj.alt, 200) || title,
      });
    }
    next.photoStories = stories;
  }

  if (raw.organizations !== undefined) {
    if (!Array.isArray(raw.organizations) || raw.organizations.length === 0 || raw.organizations.length > 10) {
      return {error: 'organizations phải là danh sách từ 1 đến 10 đơn vị.'};
    }
    const orgs: ResponsibleOrganization[] = [];
    for (let i = 0; i < raw.organizations.length; i++) {
      const entry = raw.organizations[i];
      if (!entry || typeof entry !== 'object') {
        return {error: 'Mỗi mục organizations phải là object hợp lệ.'};
      }
      const obj = entry as Record<string, unknown>;
      const name = cleanString(obj.name, 160);
      const role = cleanString(obj.role, 120) || '';
      const scope = cleanString(obj.scope, 500);
      const schedule = cleanString(obj.schedule, 160) || '';
      const contactLabel = cleanString(obj.contactLabel, 160) || '';
      if (!name || !scope) {
        return {error: `Đơn vị số ${i + 1} thiếu name hoặc scope.`};
      }
      orgs.push({
        id: cleanString(obj.id, 40) || `org-${i + 1}`,
        order: cleanString(obj.order, 10) || String(i + 1).padStart(2, '0'),
        name,
        role,
        scope,
        schedule,
        contactLabel,
      });
    }
    next.organizations = orgs;
  }

  return {content: next};
}
