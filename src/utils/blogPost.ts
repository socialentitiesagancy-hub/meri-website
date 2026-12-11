import type { BlogPost } from '../types/blog';
import { DEFAULT_BLOG_AUTHOR } from '../types/blog';
import { SAFE_SLUG } from '../data/slug.mjs';

/** True when the post has its own on-site article at /blog/<slug> (a body and a usable slug). */
export function hasOnSiteArticle(post: BlogPost): post is BlogPost & { slug: string; body: string } {
  return Boolean(post.body?.trim()) && SAFE_SLUG.test(post.slug ?? '');
}

export function blogAuthor(post: BlogPost): string {
  return post.author?.trim() || DEFAULT_BLOG_AUTHOR;
}
