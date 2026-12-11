import DOMPurify from 'isomorphic-dompurify';

// Same rules on the server (prerender, via jsdom) and in the browser, so hydration sees identical markup.
// Keeps the formatting GmailRichEditor produces (inline styles, <font>, images, links) and drops scripts,
// event handlers, iframes, forms and javascript: URLs.
let hooked = false;

export function sanitizeArticleHtml(html: string | undefined): string {
  if (!html) return '';
  if (!hooked) {
    DOMPurify.addHook('afterSanitizeAttributes', (node) => {
      if (node.tagName === 'A' && node.getAttribute('target') === '_blank') {
        node.setAttribute('rel', 'noopener noreferrer');
      }
    });
    hooked = true;
  }
  return DOMPurify.sanitize(html, {
    USE_PROFILES: { html: true },
    ADD_ATTR: ['target'],
    FORBID_TAGS: ['style', 'form', 'input', 'button', 'textarea', 'select', 'iframe', 'object', 'embed'],
  });
}
