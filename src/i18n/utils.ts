import type { Lang } from '../data/types';

export const LANGS: Lang[] = ['en', 'es'];

export function isLang(value: string | undefined): value is Lang {
  return value === 'en' || value === 'es';
}

const BASE = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');

/** Add the deployment base path to an internal URL or static asset path. */
export function withBase(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (!BASE) return normalized;
  if (normalized === '/') return `${BASE}/`;
  return `${BASE}${normalized}`;
}

/** Remove the deployment base path from a pathname. */
export function stripBase(pathname: string): string {
  if (!BASE) return pathname;
  if (pathname === BASE) return '/';
  if (pathname.startsWith(`${BASE}/`)) return pathname.slice(BASE.length) || '/';
  return pathname;
}

/** Build a localized path. English lives at the root; Spanish uses the /es/ prefix. */
export function localizedPath(lang: Lang, path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') {
    return withBase(normalized === '/' ? '/' : normalized.replace(/\/+$/, '') + '/');
  }
  return withBase(normalized === '/' ? '/es/' : `/es${normalized.replace(/\/+$/, '')}/`);
}

/** Remove the /es prefix from a pathname to get its language-neutral form. */
export function stripLangPrefix(pathname: string): string {
  const clean = stripBase(pathname).replace(/\/+$/, '') || '/';
  if (!clean.startsWith('/es')) return clean === '/' ? '/' : clean + '/';
  const rest = clean.slice(3);
  return rest ? rest + '/' : '/';
}

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'es' : 'en';
}

export function t<T extends Record<string, string>>(record: T, lang: Lang): string {
  return record[lang] ?? record.en ?? '';
}

export function tField(obj: Record<string, unknown>, base: string, lang: Lang): string {
  const value = obj[`${base}_${lang}`] ?? obj[`${base}_en`];
  return typeof value === 'string' ? value : '';
}
