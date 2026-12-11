import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_WHATSAPP_URL } from '../data/brand';
import { serviceDirectory, serviceImages } from '../pages/ServiceDetail';

import googleAdsLogo from '../assets/images/google_ads_logo_official_1785246687479.jpg';
import metaMediaBadge from '../assets/images/meta_media_badge_1785246784939.jpg';
import metaAiBadge from '../assets/images/meta_ai_badge_1785246765240.jpg';
import googleAnalyticsLogo from '../assets/images/google_analytics_official_1785246744646.jpg';
import shopifyLogo from '../assets/images/shopify_logo_official_1785246707283.jpg';
import wordpressLogo from '../assets/images/wordpress_logo_official_1785246724383.jpg';
import consultationImage from '../assets/images/service_01_consultation_1785159208376.jpg';

const serviceOrder = [
  'marketing-consultation',
  'digital-marketing',
  'performance-marketing',
  'search-engine-optimization',
  'content-creation',
  'graphic-designing',
  'influencer-marketing',
  'e-commerce',
  'it-solutions',
] as const;

const groups: Record<string, readonly string[]> = {
  All: serviceOrder,
  Strategy: ['marketing-consultation'],
  Growth: ['digital-marketing', 'performance-marketing', 'search-engine-optimization'],
  Creative: ['content-creation', 'graphic-designing', 'influencer-marketing'],
  Technology: ['e-commerce', 'it-solutions'],
};

const partners = [
  [googleAdsLogo, 'Google Ads'],
  [metaMediaBadge, 'Meta'],
  [metaAiBadge, 'Meta AI'],
  [googleAnalyticsLogo, 'Google Analytics'],
  [shopifyLogo, 'Shopify'],
  [wordpressLogo, 'WordPress'],
];

export const ServicesDirectory: React.FC = () => {
  const [activeGroup, setActiveGroup] = useState('All');

  return (
    <main className="services-page">
      <section className="services-hero-section">
        <div className="services-wrap">
          <div className="services-hero-card">
            <div className="services-hero-copy">
              <nav className="services-breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><span>Services</span></nav>
              <h1>Everything your brand needs to <span>grow</span></h1>
              <p>From strategy and SEO to content, design and IT solutions, nine services run by one team, connected by one plan and reported weekly.</p>
              <div className="services-hero-actions">
                <a className="services-button services-button--gold" href={BRAND_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Book a free call <ArrowRight size={16} /></a>
                <Link className="services-button services-button--ghost" to="/contact">Get a proposal</Link>
              </div>
            </div>
            <div className="services-hero-image">
              <div className="services-polaroid"><img src={consultationImage} alt="Strategy session" /></div>
              <span>9 services · 1 team</span>
            </div>
          </div>
        </div>
      </section>

      <section className="services-partners">
        <div className="services-wrap">
          <p>Platforms we work on every day</p>
          <div className="services-partner-grid">
            {partners.map(([src, name]) => (
              <div key={name}><img src={src} alt={name} loading="lazy" /><span>{name}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="services-directory-section">
        <div className="services-wrap">
          <h2 className="services-section-title">Our <span>services</span></h2>
          <p className="services-section-subtitle">Filter by what you need right now.</p>
          <div className="services-filter" role="tablist" aria-label="Filter services">
            {Object.keys(groups).map((group) => (
              <button
                type="button"
                role="tab"
                aria-selected={activeGroup === group}
                className={activeGroup === group ? 'is-active' : ''}
                onClick={() => setActiveGroup(group)}
                key={group}
              >{group}</button>
            ))}
          </div>
          <div className="services-card-grid">
            {groups[activeGroup].map((slug) => {
              const service = serviceDirectory[slug];
              return (
                <Link className="services-card" to={`/services/${slug}`} key={slug}>
                  <div className="services-card-image"><img src={serviceImages[slug]} alt={service.title} loading="lazy" /></div>
                  <div className="services-card-body">
                    <span className="services-card-number">{String((serviceOrder as readonly string[]).indexOf(slug) + 1).padStart(2, '0')}</span>
                    <h3>{service.seoName ?? service.title}</h3>
                    <p>{service.tagline}</p>
                    <div className="services-card-chips">{service.tags.slice(0, 3).map((tag) => <b key={tag}>{tag}</b>)}</div>
                    <span className="services-card-more">Learn more <ArrowRight size={14} /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="services-plan-section">
        <div className="services-wrap">
          <div className="services-plan-card">
            <div>
              <span>How every service runs</span>
              <h2>One plan, <b>four steps</b>, every month</h2>
              <p>Strategy building, a shared flow calendar, implementation across channels and a weekly report. You always know what's happening and what it's earning.</p>
              <Link className="services-button services-button--gold" to="/#home">See our process <ArrowRight size={16} /></Link>
            </div>
            <div className="services-plan-checks">
              {[['01', 'Strategy'], ['02', 'Flow calendar'], ['03', 'Implementation'], ['04', 'Weekly report']].map(([number, label]) => (
                <div key={number}><b>{number}</b><span>{label}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="services-closing-section">
        <div className="services-wrap"><div className="services-closing">
          <span>Let's grow</span>
          <h2>Ready to be <b>impossible to ignore?</b></h2>
          <p>Tell us about your brand. We'll reply within one business day with ideas you can use right away.</p>
          <div className="services-hero-actions"><a className="services-button services-button--gold" href={BRAND_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowRight size={16} /></a><Link className="services-button services-button--ghost" to="/contact">Send a message</Link></div>
        </div></div>
      </section>
    </main>
  );
};
