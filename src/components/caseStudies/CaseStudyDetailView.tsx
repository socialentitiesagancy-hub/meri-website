import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Share2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CaseStudy } from '../../types/caseStudy';
import { getCaseStudyBySlug, getStoredCaseStudies } from '../../services/caseStudyStorage';
import { getInitialData } from '../../services/initialData';
import { Seo, clipDescription, fitTitle } from '../Seo';
import { BRAND_WHATSAPP_URL, ORG_ID, SITE_URL, toJsonLd } from '../../data/brand';
import { toW3cDate } from '../../data/w3cDate.mjs';
import { buildBreadcrumbListJsonLd } from '../JsonLdBreadcrumb';
import { NotFound } from '../../pages/NotFound';

// Absolute URL for the cover, or undefined if it's empty or an inline data/blob URL that can't be shared.
function absoluteImageUrl(src: string): string | undefined {
  const value = src?.trim();
  if (!value || /^(data|blob):/i.test(value)) return undefined;
  try {
    return new URL(value, SITE_URL).href;
  } catch {
    return undefined;
  }
}

function buildCaseStudyJsonLd(study: CaseStudy) {
  const path = `/case-studies/${study.slug}`;
  const url = new URL(path, SITE_URL).href;
  const image = absoluteImageUrl(study.coverImage);
  const datePublished = toW3cDate(study.publishedDate);
  const client = study.client?.trim();
  const summary = study.summary?.trim();

  const article = {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: study.title,
    ...(summary && { description: summary }),
    ...(image && { image }),
    ...(datePublished && { datePublished }),
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: url,
    ...(client && { about: client }),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      article,
      buildBreadcrumbListJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Case studies', path: '/case-studies' },
        { name: study.title, path },
      ]),
    ],
  };
}

export const CaseStudyDetailView: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const initialStudies = getInitialData().caseStudies ?? [];
  const [study, setStudy] = useState<CaseStudy | null>(
    () => initialStudies.find((item) => item.isPublished && item.slug.toLowerCase() === slug?.toLowerCase()) ?? null
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    getCaseStudyBySlug(slug).then((found) => {
      if (found?.isPublished) {
        setStudy(found);
        return;
      }

      const initialMatch = initialStudies.find(
        (item) => item.isPublished && item.slug.toLowerCase() === slug.toLowerCase()
      );
      if (!initialMatch) setStudy(null);
    });
  }, [slug, initialStudies]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  if (!study) return <NotFound />;

  return (
    <main className="cs-detail-page">
      <Seo
        title={fitTitle(study.title, [' | Case Study | Social Entities', ' | Social Entities'])}
        description={clipDescription(study.summary)}
        canonical={`/case-studies/${study.slug}`}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(buildCaseStudyJsonLd(study)) }} />

      <section className="cs-detail-hero">
        <div className="cs-wrap">
          <div className="cs-detail-hero-card">
            <Link className="cs-detail-back" to="/case-studies"><ArrowLeft size={16} /> All case studies</Link>
            <div className="cs-detail-hero-grid">
              <div>
                <div className="cs-detail-chips"><span>{study.category}</span><span>{study.industry}</span><span>{study.publishedDate}</span></div>
                <h1>{study.title}</h1>
                <p>{study.summary}</p>
              </div>
              <div className="cs-detail-metrics">
                {study.metrics.slice(0, 4).map((metric) => (
                  <div key={metric.label}><b>{metric.value}</b><span>{metric.label}</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cs-detail-body"><div className="cs-wrap cs-detail-layout">
        <article className="cs-prose" dangerouslySetInnerHTML={{ __html: study.contentHtml }} />
        <aside className="cs-detail-sidebar">
          <div className="cs-sidebar-card">
            <dl>
              <div><dt>Client</dt><dd>{study.client}</dd></div>
              <div><dt>Industry</dt><dd>{study.industry}</dd></div>
              <div><dt>Services</dt><dd>{study.category}</dd></div>
              <div><dt>Timeline</dt><dd>{study.tags?.join(', ') || study.publishedDate}</dd></div>
            </dl>
          </div>
          <div className="cs-sidebar-cta">
            <h3>Want growth like this?</h3>
            <p>Book a free 30-minute growth roadmap session with our strategists.</p>
            <a className="cs-button cs-button--gold" href={BRAND_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Book a free call <ArrowRight size={16} /></a>
          </div>
        </aside>
      </div></section>

      <section className="cs-closing-section"><div className="cs-wrap"><div className="cs-closing">
        <span>Let's grow</span><h2>Ready to be <b>impossible to ignore?</b></h2>
        <p>Tell us about your brand. We'll reply within one business day with ideas you can use right away.</p>
        <div className="cs-closing-actions"><a className="cs-button cs-button--gold" href={BRAND_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowRight size={16} /></a><Link className="cs-button cs-button--ghost" to="/contact">Send a message</Link></div>
      </div></div></section>
    </main>
  );
};
