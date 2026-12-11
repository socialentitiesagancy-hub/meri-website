import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, ChevronDown, SearchCheck, Target, TrendingUp } from 'lucide-react';
import { Seo } from '../components/Seo';
import { BrandJsonLd } from '../components/BrandJsonLd';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { getInitialData } from '../services/initialData';
import { getStoredCaseStudies } from '../services/caseStudyStorage';
import { CaseStudy } from '../types/caseStudy';
import { BRAND_WHATSAPP_URL, toJsonLd } from '../data/brand';
import { Highlight, SectionTitle } from '../components/public/DesignSystem';
import { serviceDirectory } from './ServiceDetail';

import heroImage from '../assets/images/hero_full_props_newspaper_1785151982901.jpg';
import contentImage from '../assets/images/service_05_content_1785159289967.jpg';
import performanceImage from '../assets/images/service_04_performance_1785159268960.jpg';
import graphicsImage from '../assets/images/service_06_graphics_1785159307784.jpg';
import consultationImage from '../assets/images/service_01_consultation_1785159208376.jpg';
import digitalImage from '../assets/images/service_02_digital_mktg_1785159228386.jpg';
import seoImage from '../assets/images/service_03_seo_1785159248452.jpg';
import ecommerceImage from '../assets/images/achievements_growth_arrow_white_bg_1785158881892.jpg';
import itImage from '../assets/images/service_07_itsolutions_1785159325828.jpg';
import teamImage from '../assets/images/our_story_team_covered_heads_1785249480342.jpg';
import strategyImage from '../assets/images/hero_marketing_woman_1785151053923.jpg';
import reportingImage from '../assets/images/google_analytics_official_1785246744646.jpg';

import samaaLogo from '../assets/images/samaa_official_logo_1786808352787.jpg';
import expressLogo from '../assets/images/express_news_badge_1786816893113.jpg';
import cliveLogo from '../assets/images/clive_official_logo_1786809444818.jpg';
import menuLogo from '../assets/images/menu_foods_logo_1786809147138.jpg';
import saLogo from '../assets/images/sa_aesthetics_logo_1786810451119.jpg';
import ilsaLogo from '../assets/images/ilsa_official_logo_1786810464591.jpg';
import expenseLogo from '../assets/images/expensevisor_logo_1786811588209.jpg';
import panwarLogo from '../assets/images/panwar_films_logo_1786811576394.jpg';
import hafeezLogo from '../assets/images/hafeez_sons_logo_1786810410880.jpg';
import cryptoLogo from '../assets/images/crypto_sangat_logo_1786811202244.jpg';
import oneCallLogo from '../assets/images/one_call_solution_logo_1786810477551.jpg';
import buzzaziLogo from '../assets/images/buzzazi_logo_1786811390741.jpg';
import bienLogo from '../assets/images/bien_brand_logo_1786811773252.jpg';
import vanityLogo from '../assets/images/vanity_official_logo_1786810435198.jpg';
import shawLogo from '../assets/images/shaw_x_manufacturing_logo_1786811755564.jpg';

const brandWhatsapp = BRAND_WHATSAPP_URL;

const serviceOrder = [
  ['marketing-consultation', 'Marketing Consultation', '#D1BF97'],
  ['digital-marketing', 'Digital Marketing', '#E5533D'],
  ['performance-marketing', 'Performance Marketing', '#1F9D7A'],
  ['search-engine-optimization', 'Search Engine Optimization', '#3B6FD8'],
  ['content-creation', 'Content Creation', '#C2378A'],
  ['graphic-designing', 'Graphics Designing', '#7A4FD0'],
  ['influencer-marketing', 'Influencer Marketing', '#D9762B'],
  ['e-commerce', 'E-Commerce', '#2A8FA6'],
  ['it-solutions', 'IT Solutions', '#0B3B36'],
] as const;

const serviceImages: Record<string, string> = {
  'marketing-consultation': consultationImage,
  'digital-marketing': digitalImage,
  'performance-marketing': performanceImage,
  'search-engine-optimization': seoImage,
  'content-creation': contentImage,
  'graphic-designing': graphicsImage,
  'influencer-marketing': heroImage,
  'e-commerce': ecommerceImage,
  'it-solutions': itImage,
};

const logos = [
  [samaaLogo, 'SAMAA TV'], [expressLogo, 'Express News'], [cliveLogo, 'Clive'], [menuLogo, 'MENU Foods'], [saLogo, 'SA Aesthetics'],
  [ilsaLogo, 'ilsa.'], [expenseLogo, 'ExpenseVisor'], [panwarLogo, 'Panwar Films'], [hafeezLogo, 'Hafeez Sons'], [cryptoLogo, 'Crypto Sangat'],
  [oneCallLogo, 'One Call Solution'], [buzzaziLogo, 'BUZZAZI'], [bienLogo, 'bien'], [vanityLogo, 'Vanity'], [shawLogo, 'SHAW X Manufacturing'],
];

const processSteps = [
  { title: 'Strategy', headline: 'Strategy building', text: 'We analyze your business, market and goals to build a customized strategy, covering audience, channels, messaging and the numbers we will be judged by.', image: strategyImage },
  { title: 'Flow calendar', headline: 'Flow calendar work', text: 'A content and task calendar for timely execution and team coordination. You see every post, ad and deliverable before it goes live.', image: contentImage },
  { title: 'Implementation', headline: 'Implementation', text: 'We execute campaigns, content and designs across every channel, from reels and ads to SEO pages and website updates.', image: performanceImage },
  { title: 'Weekly reporting', headline: 'Weekly reporting', text: 'We track the metrics that matter and share weekly progress reports, then feed what we learn back into next month\'s strategy.', image: reportingImage },
];

// Single source for the visible FAQ and its FAQPage JSON-LD, so the schema always matches the page text.
// Answers use only facts already published on the site.
const homeFaqs = [
  {
    question: 'What does Social Entities do?',
    answer: 'Social Entities is a full-service digital agency that helps brands grow through marketing, search, content, design and technology. Our services cover marketing consultation, digital and performance marketing, SEO, content creation, graphic design, influencer marketing, e-commerce and IT solutions. You can hire us for one service or run them together as one connected plan, reported weekly.',
  },
  {
    question: 'What is AEO and GEO, and how is it different from SEO?',
    answer: 'AEO and GEO optimize your brand for AI answers, while SEO optimizes it for traditional search rankings. Answer Engine Optimization (AEO) structures FAQs and clear definitions for voice and AI answer engines. Generative Engine Optimization (GEO) builds the citations that lead tools like ChatGPT, Gemini and Perplexity to recommend your business. We run all three together.',
  },
  {
    question: 'Where is Social Entities located, and which countries do you work with?',
    answer: 'Social Entities is based in Lahore, Pakistan, and works with businesses in Pakistan, the USA, the UK and the UAE. Our office is in Johar Town, Lahore. Clients outside Pakistan work with us remotely, with regular calls and weekly progress reports, just like our local clients.',
  },
  {
    question: 'Which industries have you worked with?',
    answer: 'We have worked with national broadcasters, healthcare, retail fashion and enterprise clients across Pakistan and abroad. Clients include broadcasters SAMAA TV and Express News, plus MENU Foods, SA Aesthetics, Panwar Films, Hafeez Sons, ExpenseVisor and SHAW X Manufacturing. Whatever your sector, we build the strategy around your business, market and goals.',
  },
  {
    question: 'How do you report results?',
    answer: "We report results every week, with clear metrics so you always know what your money is doing. Each weekly progress report tracks the metrics that matter for your goals, such as leads, sales, ROAS, rankings and engagement. We then feed what we learn back into next month's strategy, so every cycle gets sharper.",
  },
  {
    question: 'How do I start working with Social Entities?',
    answer: 'Book a free call with Social Entities on WhatsApp or send a message through our Contact page. On the call we review your website, search visibility, social profiles and ads, then hand you a clear plan you can act on, whether you hire us or not. Most projects start within a week of that first call.',
  },
];

const homeFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: homeFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
};

export const Home: React.FC = () => {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>(
    () => (getInitialData().caseStudies ?? []).filter((study) => study.isPublished)
  );
  const [activeProcess, setActiveProcess] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    getStoredCaseStudies().then((list) => setCaseStudies(list.filter((study) => study.isPublished)));
  }, []);

  const latestStudy = caseStudies
    .slice()
    .sort((a, b) => (b.publishedDate || '').localeCompare(a.publishedDate || ''))[0];

  return (
    <main id="home" className="home-page">
      <Seo
        title="Social Entities | SEO, Performance Marketing & Web Agency"
        description="Social Entities Agency helps brands grow with SEO and AEO, performance marketing, content, UI/UX design and web development. See our work and book a free call."
        canonical="/"
      />
      <BrandJsonLd />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(homeFaqJsonLd) }} />

      <section className="home-hero-section">
        <div className="home-wrap">
          <div className="home-hero-card">
            <div className="home-polaroid home-polaroid--one"><img src={heroImage} alt="Social Entities team featured in a marketing newspaper" /></div>
            <div className="home-polaroid home-polaroid--two"><img src={contentImage} alt="Content creation and reels production" /></div>
            <div className="home-polaroid home-polaroid--three"><img src={performanceImage} alt="Performance marketing dashboards" /></div>
            <div className="home-polaroid home-polaroid--four"><img src={graphicsImage} alt="Brand identity and graphic design" /></div>
            <span className="home-tag home-tag--one">Brand builders</span>
            <span className="home-tag home-tag--two">Growth partners</span>
            <div className="home-hero-copy">
              <span className="home-eyebrow">Digital agency · Lahore · USA · UK</span>
              <h1>Empowering <span>brands</span> in the <span>digital age</span></h1>
              <p>We blend creativity, strategy and technology to build digital experiences that drive real results, from SEO and AI search visibility to ads, content and websites.</p>
              <div className="home-hero-actions">
                <a className="home-button home-button--gold" href={brandWhatsapp}>Book a free call <ArrowRight size={16} /></a>
                <Link className="home-button home-button--ghost" to="/services">Explore services</Link>
              </div>
              <div className="home-location">Based in Lahore, Pakistan. Working with businesses in Pakistan, the USA and the UK.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section home-stats-section">
        <div className="home-wrap">
          <h2 className="home-section-title">Growing brands <span>across borders</span></h2>
          <div className="home-stats">
            {[
              ['270+', 'Clients served'], ['7+', 'Years served'], ['23+', 'Mega projects'], ['4', 'Countries'],
            ].map(([value, label]) => (
              <div className="home-stat" key={label}><b><AnimatedCounter value={value} /></b><span>{label}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-mission-section">
        <div className="home-wrap">
          <h2 className="home-section-title">Mission and <span>vision</span></h2>
          <p className="home-section-subtitle">A full-service team for marketing, search, content, design and technology, under one roof.</p>
          <div className="home-mission-panel">
            <article><span>Our vision</span><p>“To make every brand we touch impossible to ignore, on search, on social and in AI answers.”</p></article>
            <article><span>Our mission</span><p>“Empowering businesses through strategy, optimization, creativity and innovation, turning analytics and insights into leads, engagement and measurable impact.”</p></article>
          </div>
          <div className="home-service-tiles">
            {serviceOrder.map(([slug, title, color], index) => (
              <Link key={slug} to={`/services/${slug}`} style={{ '--tile': color } as React.CSSProperties}><em>{String(index + 1).padStart(2, '0')}</em>{title}</Link>
            ))}
            <Link to="/contact" className="home-service-tiles--ask" style={{ '--tile': '#D1BF97' } as React.CSSProperties}><em>→</em>Not sure? Ask us</Link>
          </div>
        </div>
      </section>

      <section className="home-section home-audit-section">
        <div className="home-wrap">
          <div className="home-audit">
            <div>
              <span className="home-eyebrow">Free growth audit</span>
              <h2>Find out where your brand is <span>losing customers</span></h2>
              <p>Book a free call and we'll review your website, search visibility, social profiles and ads, then hand you a clear plan you can act on, whether you hire us or not.</p>
              <a className="home-button home-button--gold" href={brandWhatsapp}>Book your free call <ArrowRight size={16} /></a>
            </div>
            <div className="home-audit-checks">
              {[['Performance Marketing', 'Meta · Google · TikTok ads'], ['Marketing Consultation', 'Strategy & roadmaps'], ['SEO · AEO · GEO', 'Google & AI search'], ['ROAS', 'Return on ad spend']].map(([name, detail]) => (
                <div className="sm" key={name}><b>{name}</b><span>{detail}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-wrap">
          <h2 className="home-section-title">What we <span>do best</span></h2>
          <p className="home-section-subtitle">Pick one service or let us run the full stack as one connected plan.</p>
          <div className="home-service-grid">
            {serviceOrder.map(([slug, title], index) => {
              const service = serviceDirectory[slug];
              return (
                <Link className="home-service-card" to={`/services/${slug}`} key={slug}>
                  <div className="home-service-card__image"><img src={serviceImages[slug]} alt={title} loading="lazy" /></div>
                  <div className="home-service-card__body">
                    <span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3>
                    <p>{service?.tagline}</p>
                    <div className="home-chips">{service?.tags.slice(0, 3).map((tag) => <b key={tag}>{tag}</b>)}</div>
                    <em>Learn more <ArrowRight size={14} /></em>
                  </div>
                </Link>
              );
            })}
            <div className="home-service-wide">
              <div><span>Full-service</span><h3>Need more than one? <b>That's our specialty.</b></h3><p>Most clients run strategy, content, ads and SEO with us as one connected plan, reported weekly.</p></div>
              <Link className="home-button home-button--gold" to="/contact">Talk to our team <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-wrap">
          <h2 className="home-section-title">What you <span>get</span></h2>
          <p className="home-section-subtitle">Every engagement comes with the same working standards.</p>
          <div className="home-benefits">
            <div className="home-benefits-image"><img src={teamImage} alt="The Social Entities team" loading="lazy" /></div>
            <div className="home-benefit-grid">
              {[
                [<Target key="target" />, 'Custom strategy', 'Built around your business, market and goals, never a copy-paste package.'],
                [<CalendarDays key="calendar" />, 'Flow calendar', 'A shared content and task calendar so everything ships on time.'],
                [<TrendingUp key="report" />, 'Weekly reports', 'Clear metrics every week, so you always know what your money is doing.'],
                [<SearchCheck key="ai" />, 'AI-search ready', 'Content structured to be found by Google and cited by AI assistants.'],
              ].map(([icon, title, text]) => (
                <article key={String(title)}><div>{icon}</div><h3>{title as string}</h3><p>{text as string}</p></article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-wrap">
          <div className="home-clients-panel">
            <h2 className="home-section-title">Trusted by <span>leading brands</span></h2>
            <p className="home-section-subtitle">National broadcasters, healthcare, retail fashion and enterprise clients across Pakistan and abroad.</p>
            <div className="home-logo-grid">{logos.map(([logo, name]) => <div key={name}><img src={logo} alt={`${name} logo`} loading="lazy" /></div>)}</div>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-wrap">
          <h2 className="home-section-title">How we <span>work</span></h2>
          <p className="home-section-subtitle">Four steps, repeated every month, getting sharper each cycle.</p>
          <div className="home-process-tabs" role="tablist">{processSteps.map((step, index) => <button type="button" role="tab" aria-selected={activeProcess === index} className={activeProcess === index ? 'is-active' : ''} onClick={() => setActiveProcess(index)} key={step.title}>{step.title}</button>)}</div>
          <div className="home-process-panel">
            <div className="home-process-image"><img src={processSteps[activeProcess].image} alt={processSteps[activeProcess].headline} /></div>
            <div className="home-process-body"><b>0{activeProcess + 1}</b><h3>{processSteps[activeProcess].headline}</h3><p>{processSteps[activeProcess].text}</p></div>
          </div>
        </div>
      </section>

      <section className="home-section home-results-section">
        <div className="home-wrap">
          <h2 className="home-section-title">Latest <span>results</span></h2>
          <p className="home-section-subtitle">A real growth story from one of our clients.</p>
          {latestStudy && (
            <article className="home-result-card">
              <Link className="home-result-image" to={`/case-studies/${latestStudy.slug}`}><img src={latestStudy.coverImage} alt={latestStudy.title} loading="lazy" /></Link>
              <div className="home-result-body">
                <div className="home-chips"><b>{latestStudy.category}</b><b>{latestStudy.industry}</b></div>
                <h3><Link to={`/case-studies/${latestStudy.slug}`}>{latestStudy.title}</Link></h3>
                <p>{latestStudy.summary}</p>
                <div className="home-result-metrics">{latestStudy.metrics.slice(0, 3).map((metric) => <div key={metric.label}><b>{metric.value}</b><span>{metric.label}</span></div>)}</div>
                <Link className="home-result-link" to={`/case-studies/${latestStudy.slug}`}>Read the full case study <ArrowRight size={15} /></Link>
              </div>
            </article>
          )}
          <div className="home-results-cta"><Link className="home-button home-button--line" to="/case-studies">See all case studies <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="home-section home-faq-section">
        <div className="home-wrap">
          <SectionTitle title={<>Common <Highlight>questions</Highlight></>} subtitle="Straight answers about who we are, where we work and how we get started." />
          <div className="contact-faq-list">
            {homeFaqs.map((faq, index) => (
              <div className={openFaq === index ? 'is-open' : ''} key={faq.question}>
                <button type="button" id={`home-faq-q-${index}`} aria-expanded={openFaq === index} aria-controls={`home-faq-a-${index}`} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                  <span>{faq.question}</span><ChevronDown size={18} />
                </button>
                {/* Always rendered so every answer is in the server HTML; closed ones are only hidden. */}
                <p id={`home-faq-a-${index}`} role="region" aria-labelledby={`home-faq-q-${index}`} hidden={openFaq !== index}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-closing-section">
        <div className="home-wrap"><div className="home-closing">
          <span className="home-eyebrow">Let's grow</span>
          <h2>Ready to be <span>impossible to ignore?</span></h2>
          <p>Tell us about your brand. We'll reply within one business day with ideas you can use right away.</p>
          <div className="home-hero-actions"><a className="home-button home-button--gold" href={brandWhatsapp}>Chat on WhatsApp <ArrowRight size={16} /></a><Link className="home-button home-button--ghost" to="/contact">Send a message</Link></div>
        </div></div>
      </section>
    </main>
  );
};
