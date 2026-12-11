import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'ghost' | 'line';

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  to?: string;
  href?: string;
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  className = '',
  to,
  href,
  target,
  rel,
  type = 'button',
  disabled,
  onClick,
}) => {
  const classes = `se-button se-button--${variant} ${className}`.trim();

  if (to) {
    return <Link className={classes} to={to} onClick={onClick}>{children}</Link>;
  }

  if (href) {
    return <a className={classes} href={href} target={target} rel={rel} onClick={onClick}>{children}</a>;
  }

  return <button className={classes} type={type} disabled={disabled} onClick={onClick}>{children}</button>;
};

export const Eyebrow: React.FC<React.PropsWithChildren<{ className?: string }>> = ({
  children,
  className = '',
}) => <span className={`se-eyebrow ${className}`.trim()}>{children}</span>;

export const Highlight: React.FC<React.PropsWithChildren> = ({ children }) => (
  <span className="se-highlight">{children}</span>
);

interface SectionTitleProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  className?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, className = '' }) => (
  <header className={className}>
    <h2 className="se-section-title">{title}</h2>
    {subtitle && <p className="se-section-subtitle">{subtitle}</p>}
  </header>
);

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeroProps {
  title: React.ReactNode;
  intro: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  eyebrow?: React.ReactNode;
  actions?: React.ReactNode;
  image?: string;
  imageAlt?: string;
  centered?: boolean;
  className?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  title,
  intro,
  breadcrumbs = [],
  eyebrow,
  actions,
  image,
  imageAlt = '',
  centered = false,
  className = '',
}) => (
  <ScrollReveal className={className}>
    <section className={`se-page-hero${centered ? ' se-page-hero--center' : ''}`}>
      <div className="se-page-hero__copy">
        {breadcrumbs.length > 0 && (
          <nav className="se-page-hero__crumbs" aria-label="Breadcrumb">
            {breadcrumbs.map((item, index) => (
              <React.Fragment key={`${item.label}-${index}`}>
                {index > 0 && <span aria-hidden="true"> / </span>}
                {item.to ? <Link to={item.to}>{item.label}</Link> : <span>{item.label}</span>}
              </React.Fragment>
            ))}
          </nav>
        )}
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1>{title}</h1>
        <p className="se-page-hero__intro">{intro}</p>
        {actions && <div className="se-page-hero__actions">{actions}</div>}
      </div>
      {image && (
        <div className="se-page-hero__image">
          <Polaroid src={image} alt={imageAlt} />
        </div>
      )}
    </section>
  </ScrollReveal>
);

export const Card: React.FC<React.PropsWithChildren<{ className?: string }>> = ({
  children,
  className = '',
}) => <div className={`se-card ${className}`.trim()}>{children}</div>;

export const Chip: React.FC<React.PropsWithChildren<{ className?: string }>> = ({
  children,
  className = '',
}) => <span className={`se-chip ${className}`.trim()}>{children}</span>;

export const Polaroid: React.FC<{ src: string; alt: string; className?: string }> = ({
  src,
  alt,
  className = '',
}) => (
  <div className={`se-polaroid ${className}`.trim()}>
    <img src={src} alt={alt} loading="lazy" />
  </div>
);

export const ScrollReveal: React.FC<React.PropsWithChildren<{ className?: string }>> = ({
  children,
  className = '',
}) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    element.closest('.public-site')?.classList.add('se-reveal-enabled');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      element.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add('is-visible');
        observer.unobserve(element);
      }
    }, { threshold: 0.12 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={elementRef} className={`se-reveal ${className}`.trim()}>{children}</div>;
};