import React, { useEffect, useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BlogPost } from '../types/blog';
import { getStoredBlogs } from '../services/blogStorage';
import { getInitialData } from '../services/initialData';
import { BRAND_WHATSAPP_URL } from '../data/brand';
import { blogAuthor, hasOnSiteArticle } from '../utils/blogPost';

const LINKEDIN_URL = 'https://www.linkedin.com/company/social-entities';

export const BlogDirectory: React.FC = () => {
  const [initialBlogs] = useState<BlogPost[]>(
    () => (getInitialData().blogs ?? []).filter((post) => post.isPublished)
  );
  const [blogs, setBlogs] = useState<BlogPost[]>(initialBlogs);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    getStoredBlogs().then((posts) => {
      const published = posts.filter((post) => post.isPublished);
      if (published.length > 0 || initialBlogs.length === 0) {
        setBlogs(published);
      }
    });
  }, [initialBlogs]);

  const categories = [
    'All', 'Performance Marketing', 'SEO & AEO', 'Digital Strategy',
    'E-Commerce Growth', 'AI & Automation', 'Content & Creative', 'Leadership',
  ];

  const filtered = activeCategory === 'All'
    ? blogs
    : blogs.filter((post) => post.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <main className="blog-page">
      <section className="blog-hero">
        <div className="blog-wrap">
          <div className="blog-hero-card">
            <nav className="blog-breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><span>Blogs</span></nav>
            <h1>Marketing insights and <span>growth articles</span></h1>
            <p>Frameworks, media buying breakdowns and algorithm updates from the Social Entities team. Read them here, or follow along on LinkedIn.</p>
          </div>
        </div>
      </section>

      <section className="blog-section">
        <div className="blog-wrap">
          <div className="blog-filter" role="tablist" aria-label="Filter blog posts">
            {categories.map((category) => (
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={activeCategory === category ? 'is-active' : ''}
                onClick={() => setActiveCategory(category)}
                key={category}
              >{category}</button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="blog-grid">
              {filtered.map((post) => {
                const card = (
                  <>
                    <div className="blog-card-top">
                      <span className="blog-quote" aria-hidden="true">“</span>
                      <span className="blog-category">{post.category}</span>
                    </div>
                    <div className="blog-card-body">
                      <h2>{post.title}</h2>
                      <p>{post.summary}</p>
                      <div className="blog-meta">
                        <span>{hasOnSiteArticle(post) ? blogAuthor(post) : post.author || 'Social Entities Team'}</span>
                        <span>{post.readTime || post.publishedDate || 'Read article'}</span>
                      </div>
                    </div>
                  </>
                );
                // Posts with a body are on-site articles; LinkedIn-only cards still link out.
                return hasOnSiteArticle(post) ? (
                  <Link className="blog-card" to={`/blog/${post.slug}`} key={post.id}>{card}</Link>
                ) : (
                  <a className="blog-card" href={post.linkedinUrl || LINKEDIN_URL} target="_blank" rel="noopener noreferrer" key={post.id}>{card}</a>
                );
              })}
            </div>
          ) : (
            <div className="blog-empty">
              <div className="blog-empty-icon"><BookOpen size={28} /></div>
              <h2>No articles published yet</h2>
              <p>Fresh growth frameworks and marketing insights are on the way. Follow Social Entities on LinkedIn so you don't miss the next one.</p>
              <a className="blog-button blog-button--gold" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">Follow us on LinkedIn <ArrowRight size={16} /></a>
            </div>
          )}
        </div>
      </section>

      <section className="blog-linkedin-section">
        <div className="blog-wrap">
          <div className="blog-linkedin-band">
            <div className="blog-linkedin-badge">in</div>
            <div><h2>Follow Social Entities on LinkedIn</h2><p>Growth teardowns, ad experiments and SEO/AEO/GEO updates, posted every week.</p></div>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="blog-button blog-button--gold">Follow our page <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="blog-closing-section"><div className="blog-wrap"><div className="blog-closing">
        <span>Let's grow</span><h2>Ready to be <b>impossible to ignore?</b></h2>
        <p>Tell us about your brand. We'll reply within one business day with ideas you can use right away.</p>
        <div className="blog-closing-actions"><a className="blog-button blog-button--gold" href={BRAND_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowRight size={16} /></a><Link className="blog-button blog-button--ghost" to="/contact">Send a message</Link></div>
      </div></div></section>
    </main>
  );
};
