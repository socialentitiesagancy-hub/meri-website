import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_WHATSAPP_URL } from '../../data/brand';
import { CaseStudy } from '../../types/caseStudy';
import { getStoredCaseStudies } from '../../services/caseStudyStorage';
import { getInitialData } from '../../services/initialData';

export const CaseStudiesDirectory: React.FC = () => {
  const [initialStudies] = useState<CaseStudy[]>(
    () => (getInitialData().caseStudies ?? []).filter((study) => study.isPublished)
  );
  const [studies, setStudies] = useState<CaseStudy[]>(initialStudies);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    getStoredCaseStudies().then((items) => {
      const published = items.filter((study) => study.isPublished);
      if (published.length > 0 || initialStudies.length === 0) {
        setStudies(published);
      }
    });
  }, [initialStudies]);

  const categories = ['All', 'Performance Marketing', 'Search Engine Optimization', 'Digital Marketing', 'E-Commerce', 'IT Solutions', 'Brand Identity', 'Content Creation'];
  const filtered = activeCategory === 'All'
    ? studies
    : studies.filter((study) => study.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <main className="cs-page">
      <section className="cs-hero">
        <div className="cs-wrap">
          <div className="cs-hero-card">
            <nav className="cs-breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><span>Case Studies</span></nav>
            <h1>Case studies and <span>growth stories</span></h1>
            <p>Real numbers from real clients: how we build brands, scale media buying and turn followers into paying customers.</p>
          </div>
        </div>
      </section>

      <section className="cs-section">
        <div className="cs-wrap">
          <div className="cs-filter" role="tablist" aria-label="Filter case studies">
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
            <div className="cs-card-grid">
              {filtered.map((study) => (
                <article className="cs-card" key={study.id}>
                  <Link className="cs-card-image" to={`/case-studies/${study.slug}`}>
                    <img src={study.coverImage} alt={study.title} loading="lazy" />
                  </Link>
                  <div className="cs-card-body">
                    <div className="cs-card-chips"><span>{study.category}</span><span>{study.industry}</span></div>
                    <h2><Link to={`/case-studies/${study.slug}`}>{study.title}</Link></h2>
                    <p>{study.summary}</p>
                    <div className="cs-card-metrics">
                      {study.metrics.slice(0, 4).map((metric) => (
                        <div key={metric.label}><b>{metric.value}</b><span>{metric.label}</span></div>
                      ))}
                    </div>
                    <Link className="cs-card-link" to={`/case-studies/${study.slug}`}>Read the full case study <ArrowRight size={15} /></Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="cs-empty">No case studies published in this category yet.</div>
          )}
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
