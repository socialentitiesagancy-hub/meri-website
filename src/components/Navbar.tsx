import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from './Logo';
import { Button } from './public/DesignSystem';
import { BRAND_WHATSAPP_URL } from '../data/brand';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', href: '/', active: location.pathname === '/' },
    { name: 'Services', href: '/services', active: location.pathname.startsWith('/services') },
    { name: 'Case Studies', href: '/case-studies', active: location.pathname.startsWith('/case-studies') },
    { name: 'Blogs', href: '/blog', active: location.pathname.startsWith('/blog') },
    { name: 'About Us', href: '/about', active: location.pathname === '/about' },
    { name: 'Contact Us', href: '/contact', active: location.pathname === '/contact' },
  ];

  const closeMenu = () => setMobileMenuOpen(false);

  // Close drawer whenever the route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileMenuOpen]);

  // Close on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="public-nav">
      <nav className="public-nav__inner" aria-label="Main">
        <Link
          to="/"
          onClick={closeMenu}
          className="public-nav__logo se-logo-dark"
          aria-label="Social Entities Home"
        >
          <Logo size="sm" variant="dark" />
        </Link>

        <ul className={`public-nav__links${mobileMenuOpen ? ' is-open' : ''}`} id="public-nav-links">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.href}
                onClick={closeMenu}
                aria-current={link.active ? 'page' : undefined}
                className={link.active ? 'active' : undefined}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <Button
          href={BRAND_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="public-nav__cta"
        >
          Book a free call
        </Button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="public-nav__burger"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="public-nav-links"
        >
          {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
};
