import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { BlogPost } from '../types/blog';
import { getStoredBlogs } from '../services/blogStorage';
import { getInitialData } from '../services/initialData';
import { Seo, clipDescription, fitTitle } from '../components/Seo';
import { buildBreadcrumbListJsonLd } from '../components/JsonLdBreadcrumb';
import { BRAND_WHATSAPP_URL, FOUNDER_ID, ORG_ID, SITE_URL, toJsonLd } from '../data/brand';
import { toW3cDate } from '../data/w3cDate.mjs';
import { absoluteImageUrl } from '../utils/absoluteUrl';
import { blogAuthor, hasOnSiteArticle } from '../utils/blogPost';
import { sanitizeArticleHtml } from '../utils/sanitizeHtml';
import { NotFound } from './NotFound';

type ArticlePost = BlogPost & { slug: string; body: string };

function findArticle(posts: BlogPost[], slug: string | undefined): ArticlePost | null {
  if (!slug) return null;
  const match = posts.find(
    (post) => post.isPublished && hasOnSiteArticle(post) && post.slug.toLowerCase() === slug.toLowerCase()
  );
  return match && hasOnSiteArticle(match) ? match : null;
}

function buildBlogPostingJsonLd(post: ArticlePost) {
  const path = `/blog/${post.slug}`;
  const url = new URL(path, SITE_URL).href;
  const summary = post.summary?.trim();
  const datePublished = toW3cDate(post.publishedDate);
  const image = absoluteImageUrl(post.coverImage);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: post.title,
        ...(summary && { description: summary }),
        ...(datePublished && { datePublished }),
        author: { '@id': FOUNDER_ID },
        publisher: { '@id': ORG_ID },
        ...(image && { image }),
        mainEntityOfPage: url,
      },
      buildBreadcrumbListJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
        { name: post.title, path },
      ]),
    ],
  };
}

export const BlogArticle: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<ArticlePost | null>(() => findArticle(getInitialData().blogs ?? [], slug));

  useEffect(() => {
    getStoredBlogs().then((posts) => {
      const fresh = findArticle(posts, slug);
      // Keep the prerendered post if the API is unreachable and returns nothing.
      if (fresh || posts.length > 0) setPost(fresh);
    });
  }, [slug]);

  const bodyHtml = useMemo(() => sanitizeArticleHtml(post?.body), [post?.body]);

  // Must match the prerendered 404.html markup, which Vercel serves for posts published after the last deploy.
  if (!post) return <NotFound />;

  const author = blogAuthor(post);
  const isoDate = toW3cDate(post.publishedDate);

  return (
    <main className="blog-article-page">
      <Seo
        title={fitTitle(post.title, [' | Social Entities Blog', ' | Social Entities'])}
        description={clipDescription(post.summary || post.title)}
        canonical={`/blog/${post.slug}`}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(buildBlogPostingJsonLd(post)) }} />

      <section className="cs-detail-hero">
        <div className="cs-wrap">
          <div className="cs-detail-hero-card blog-article-hero">
            <nav className="blog-article-crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/blog">Blog</Link>
            </nav>
            <div className="cs-detail-chips"><span>{post.category}</span>{post.readTime && <span>{post.readTime}</span>}</div>
            <h1>{post.title}</h1>
            <p className="blog-article-byline">
              By <Link to="/about">{author}</Link>
              {post.publishedDate && <> · {isoDate ? <time dateTime={isoDate}>{post.publishedDate}</time> : post.publishedDate}</>}
            </p>
          </div>
        </div>
      </section>

      <section className="cs-detail-body">
        <div className="cs-wrap blog-article-layout">
          {absoluteImageUrl(post.coverImage) && (
            <img className="blog-article-cover" src={post.coverImage} alt={post.title} />
          )}
          <article className="cs-prose" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
          <div className="blog-article-footer">
            <Link className="blog-article-back" to="/blog"><ArrowLeft size={16} /> All articles</Link>
            {post.linkedinUrl?.trim() && (
              <a className="blog-article-linkedin" href={post.linkedinUrl} target="_blank" rel="noopener noreferrer">
                Also on LinkedIn <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="cs-closing-section"><div className="cs-wrap"><div className="cs-closing">
        <span>Let's grow</span><h2>Ready to be <b>impossible to ignore?</b></h2>
        <p>Tell us about your brand. We'll reply within one business day with ideas you can use right away.</p>
        <div className="cs-closing-actions"><a className="cs-button cs-button--gold" href={BRAND_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowRight size={16} /></a><Link className="cs-button cs-button--ghost" to="/contact">Send a message</Link></div>
      </div></div></section>
    </main>
  );
};
