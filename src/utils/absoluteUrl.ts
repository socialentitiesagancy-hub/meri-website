import { SITE_URL } from '../data/brand';

// Absolute URL for an image, or undefined if it's empty or an inline data/blob URL that can't be shared.
export function absoluteImageUrl(src: string | undefined): string | undefined {
  const value = src?.trim();
  if (!value || /^(data|blob):/i.test(value)) return undefined;
  try {
    return new URL(value, SITE_URL).href;
  } catch {
    return undefined;
  }
}
