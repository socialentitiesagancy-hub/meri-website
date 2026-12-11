import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ourStoryTeamImg from '../assets/images/our_story_team_covered_heads_1785249480342.jpg';
import newspaperImg from '../assets/images/hero_full_props_newspaper_1785151982901.jpg';
import founderImg from '../assets/images/founder.jpg';
import worldMapImg from '../assets/images/world_map_clean.jpg';
import { BRAND_WHATSAPP_URL, FOUNDER_ID, ORG_ID, SITE_URL, toJsonLd } from '../data/brand';
import { AnimatedCounter } from './AnimatedCounter';
import { Highlight, PageHero, SectionTitle } from './public/DesignSystem';
import { JsonLdBreadcrumb } from './JsonLdBreadcrumb';

const founderJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': FOUNDER_ID,
  name: 'Makhdoom Ahmad',
  url: 'https://socialentities.com/about',
  jobTitle: 'Founder, Marketing Strategist & Performance Marketing Expert',
  image: new URL(founderImg, SITE_URL).href,
  sameAs: ['https://www.linkedin.com/in/makhdoomahmad'],
  worksFor: { '@id': ORG_ID },
};

export const AboutUs: React.FC = () => {
  const stats = [
    ['270+', 'Clients served'],
    ['7+', 'Years served'],
    ['23+', 'Mega projects'],
    ['4', 'Countries'],
  ] as const;

  const values = ['Strategy', 'Optimization', 'Creativity', 'Innovation', 'Analytics', 'Leads', 'Engagement', 'Networking', 'Technology', 'Insights', 'Transformation', 'Impact', 'Excellence', 'Solutions'];

  const markets = [
    ['pakistan', 'Pakistan', 'Head office · Lahore'],
    ['uae', 'United Arab Emirates', 'Dubai'],
    ['uk', 'United Kingdom', 'London'],
    ['europe', 'Europe', 'International'],
    ['usa', 'United States', 'North America'],
    ['australia', 'Australia', 'Sydney & Melbourne'],
  ] as const;

  return (
    <main id="about" className="about-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(founderJsonLd) }} />
      <JsonLdBreadcrumb items={[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]} />

      <section className="about-hero-section">
        <div className="about-wrap">
          <PageHero
            breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
            title={<>Driven by creativity, <Highlight>defined by results</Highlight></>}
            intro="We are a team of digital innovators, designers, strategists and developers creating digital experiences with a strong focus on creativity, technology and people."
            image={ourStoryTeamImg}
            imageAlt="The Social Entities team"
            actions={<><a className="se-button se-button--primary" href={BRAND_WHATSAPP_URL}>Work with us <ArrowRight size={16} /></a><Link className="se-button se-button--ghost" to="/case-studies">See our results</Link></>}
          />
        </div>
      </section>

      <section className="about-section">
        <div className="about-wrap about-story">
          <article className="about-story-card">
            <span>Our story</span>
            <h2>Brands grow when strategy, creativity and technology <b>work together</b></h2>
            <p>Social Entities began with that simple belief. From marketing consultation to IT solutions, we've built a full-service team that turns ideas into measurable results.</p>
            <p>Today we work with national broadcasters, healthcare providers, retail fashion labels and enterprise brands from our head office in Johar Town, Lahore, serving clients in Pakistan, the USA and the UK.</p>
          </article>
          <div className="about-story-image"><img src={newspaperImg} alt="Social Entities featured in The Marketing Times" loading="lazy" /></div>
        </div>
      </section>

      <section className="about-section about-founder-section">
        <div className="about-wrap">
          <div className="about-founder">
            <div className="about-founder-photo">
              <div className="about-founder-frame"><img src={founderImg} alt="Makhdoom Ahmad, founder of Social Entities" width="640" height="800" /></div>
              <span className="about-founder-tag">Founder</span>
              <span className="about-founder-badge" aria-hidden="true">
                <svg viewBox="0 0 100 100" fill="none"><path d="M 81.9 43.5 A 33 33 0 1 1 61.3 21.0" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round"/><circle cx="74.3" cy="29.7" r="4.2" fill="currentColor"/><path d="M 40 66 V 50 A 10 10 0 0 1 60 50 V 66" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
            </div>
            <div className="about-founder-copy">
              <span>Meet the founder</span>
              <h2>Makhdoom Ahmad</h2>
              <p className="about-founder-role">Founder, Marketing Strategist &amp; Performance Marketing Expert</p>
              <blockquote>
                <p>"I started Social Entities because I saw great businesses being ignored online, not because their product was weak, but because nobody had connected their strategy, their story and their technology."</p>
                <p>"Today our team does exactly that for brands in Pakistan, the UK, the USA and beyond. Every client gets a real plan, honest weekly numbers and a team that treats their brand like our own."</p>
              </blockquote>
              <div className="about-founder-specialties"><h3>Specialist in</h3><div>{['Marketing strategy', 'Performance marketing', 'AI search visibility (SEO · AEO · GEO)', 'Growth for international small businesses', 'Personal branding'].map((item) => <span key={item}>{item}</span>)}</div></div>
              <div className="about-founder-actions"><a className="se-button se-button--primary" href="https://www.linkedin.com/in/makhdoomahmad" target="_blank" rel="noopener noreferrer">Connect on LinkedIn <ArrowRight size={16} /></a><a className="se-button se-button--line" href={BRAND_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Book a call with the founder</a></div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="about-wrap"><div className="about-stats">{stats.map(([value, label]) => <div key={label}><b><AnimatedCounter value={value} /></b><span>{label}</span></div>)}</div></div>
      </section>

      <section className="about-section">
        <div className="about-wrap">
          <SectionTitle title={<>What we <Highlight>stand for</Highlight></>} subtitle="The words our team works by, every day." />
          <div className="about-values">{values.map((value) => <span key={value}>{value}</span>)}</div>
        </div>
      </section>

      <section className="about-section">
        <div className="about-wrap">
          <div className="about-map">
            <div className="about-map-image">
              <img src={worldMapImg} alt="Map of countries Social Entities serves" loading="lazy" />
              <span className="about-pin about-pin--hq" style={{ left: '66.24%', top: '47.57%' }} title="Lahore"><i /><em>Lahore HQ</em></span>
              <span className="about-pin" style={{ left: '61.58%', top: '50.86%' }} title="Dubai"><i /><em>Dubai</em></span>
              <span className="about-pin" style={{ left: '48.05%', top: '36.11%' }} title="London"><i /><em>London</em></span>
              <span className="about-pin" style={{ left: '51.35%', top: '35.47%' }} title="Berlin"><i /><em>Berlin</em></span>
              <span className="about-pin" style={{ left: '30.01%', top: '42.57%' }} title="New York"><i /><em>New York</em></span>
              <span className="about-pin" style={{ left: '85%', top: '79.97%' }} title="Sydney"><i /><em>Sydney</em></span>
            </div>
            <div className="about-markets">
              <span>Where we work</span>
              <h2>Lahore head office, <b>clients worldwide</b></h2>
              {markets.map(([id, name, market]) => <Link to={`/locations/${id}`} key={id}><span>{name}</span><small>{market}</small></Link>)}
            </div>
          </div>
        </div>
      </section>

      <section className="about-closing-section"><div className="about-wrap"><div className="about-closing">
        <span>Let's grow</span><h2>Ready to be <b>impossible to ignore?</b></h2>
        <p>Tell us about your brand. We'll reply within one business day with ideas you can use right away.</p>
        <div><a className="se-button se-button--primary" href={BRAND_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowRight size={16} /></a><Link className="se-button se-button--ghost" to="/contact">Send a message</Link></div>
      </div></div></section>
    </main>
  );
};


