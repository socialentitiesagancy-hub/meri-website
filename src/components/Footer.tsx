import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { serviceDirectory } from '../pages/ServiceDetail';
import {
  BRAND_EMAIL,
  BRAND_PHONE_DISPLAY,
  BRAND_PHONE_TEL,
  BRAND_WHATSAPP_URL,
  OFFICE_ADDRESS_TEXT,
} from '../data/brand';

const serviceLabelOverrides: Record<string, string> = {
  'search-engine-optimization': 'SEO · AEO · GEO',
  'graphic-designing': 'Graphics Designing',
};

const services = Object.entries(serviceDirectory).slice(0, 6);

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/social-entities',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/socialentities/',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.6" cy="6.7" r=".8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/socialentities',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 8V6.2c0-.8.2-1.2 1.4-1.2H17V2h-2.6C11.4 2 10.5 3.6 10.5 6v2H8v3h2.5v11H14V11h2.6l.4-3z" />
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@socialentities',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16.5 2h-3.3v13.2a2.8 2.8 0 1 1-2.8-2.8c.3 0 .6 0 .8.1V9.1a6.1 6.1 0 1 0 5.3 6V8.6a7.6 7.6 0 0 0 4.5 1.5V6.8a4.5 4.5 0 0 1-4.5-4.8z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: BRAND_WHATSAPP_URL,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z" />
      </svg>
    ),
  },
];

export const Footer: React.FC = () => (
  <footer className="public-footer w-full overflow-hidden">
    <div className="public-footer__grid w-full max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-12">
      <div>
        <Link to="/" className="public-footer__brand se-logo-light" aria-label="Social Entities Home">
          <Logo size="sm" variant="light" />
        </Link>
        <p className="max-w-md text-sm leading-relaxed">
          A full-service digital agency in Lahore helping brands in Pakistan, the USA and the UK grow through strategy, search, content and technology. Makes it happen.
        </p>
        <div className="public-footer__socials" aria-label="Social media">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      <div>
        <h2 className="public-footer__heading">Explore</h2>
        <ul className="public-footer__list">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/case-studies">Case Studies &amp; Results</Link></li>
          <li><Link to="/blog">LinkedIn Blogs &amp; Articles</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
        </ul>
      </div>

      <div>
        <h2 className="public-footer__heading">Services</h2>
        <ul className="public-footer__list">
          {services.map(([serviceId, service]) => (
            <li key={serviceId}>
              <Link to={`/services/${serviceId}`}>
                {serviceLabelOverrides[serviceId] ?? service.title}
              </Link>
            </li>
          ))}
          <li><Link to="/services">All services</Link></li>
        </ul>
      </div>

      <div>
        <h2 className="public-footer__heading">Contact</h2>
        <ul className="public-footer__list">
          <li>{OFFICE_ADDRESS_TEXT}</li>
          <li><a href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a></li>
          <li><a href={`tel:${BRAND_PHONE_TEL}`}>{BRAND_PHONE_DISPLAY}</a></li>
        </ul>
      </div>
    </div>

    <div className="public-footer__bottom w-full max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-12">
      <span>© 2026 Social Entities Agency. All rights reserved.</span>
      <Link to="/admin-se-portal" className="public-footer__admin">Admin portal</Link>
    </div>
  </footer>
);