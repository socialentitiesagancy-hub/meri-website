export const DEFAULT_BLOG_AUTHOR = 'Makhdoom Ahmad';

export interface BlogPost {
  id: string;
  title: string;
  /** URL path segment for /blog/<slug>; must pass SAFE_SLUG (src/data/slug.mjs). Older LinkedIn-only cards may not have one. */
  slug?: string;
  category: string;
  summary: string;
  /** Rich HTML from the admin GmailRichEditor. Empty means a LinkedIn-only card that links out. */
  body?: string;
  coverImage?: string;
  /** Optional: where the article is also posted on LinkedIn. */
  linkedinUrl?: string;
  publishedDate: string;
  readTime?: string;
  /** Defaults to DEFAULT_BLOG_AUTHOR when empty. */
  author?: string;
  isPublished: boolean;
}
