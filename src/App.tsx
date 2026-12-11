import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Seo } from './components/Seo';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageLoader } from './components/PageLoader';
import { WhatsAppButton } from './components/WhatsAppButton';

import { Home } from './pages/Home';
import { ServicesIndex } from './pages/ServicesIndex';
import { ServiceDetail } from './pages/ServiceDetail';
import { LocationDetail } from './pages/LocationDetail';
import { ContactUs } from './components/ContactUs';
import { AboutUs } from './components/AboutUs';
import { CaseStudies } from './pages/CaseStudies';
import { CaseStudyDetail } from './pages/CaseStudyDetail';
import { Blogs } from './pages/Blogs';
import { BlogArticle } from './pages/BlogArticle';
import { AdminPortal } from './pages/admin/AdminPortal';
import { NotFound } from './pages/NotFound';

const LOADER_SEEN_KEY = 'se_loader_seen';
const LOADER_MAX_MS = 600;

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppContent() {
  // Starts false so the loader is never in the server HTML and hydration matches it.
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const location = useLocation();

  // Check if current route or query is for Admin
  const searchParams = new URLSearchParams(location.search);
  const isAdminParam = searchParams.get('admin') === 'true' || searchParams.get('portal') === 'admin';
  const isAdminPath =
    location.pathname.startsWith('/admin-se-portal') ||
    location.pathname.startsWith('/admin-portal') ||
    location.pathname.startsWith('/admin') ||
    (typeof window !== 'undefined' && window.location.hash.includes('admin'));

  const isAdminRoute = isAdminPath || isAdminParam;

  useEffect(() => {
    // Browser only: show the loader once per tab session, on the first public page, after the
    // prerendered content is already painted. Never during SSR, never in the admin.
    if (isAdminRoute) return;
    try {
      if (sessionStorage.getItem(LOADER_SEEN_KEY)) return;
      sessionStorage.setItem(LOADER_SEEN_KEY, '1');
    } catch {
      return; // Storage blocked: skip the loader rather than show it on every page.
    }
    setIsLoading(true);
    const cap = window.setTimeout(() => setIsLoading(false), LOADER_MAX_MS);
    return () => window.clearTimeout(cap);
    // Run once on mount: later route changes in the same tab never show it.
  }, []);

  return (
    <div
      className={`min-h-screen bg-white text-slate-900 font-sans flex flex-col justify-between overflow-x-hidden ${
        isAdminRoute ? 'selection:bg-[#596A4E]/20' : 'public-site selection:bg-[#D1BF97]/40'
      }`}
    >
      <ScrollToTop />
      {isAdminRoute && <Seo title="Admin Portal | Social Entities" noindex />}
      {/* Branded Social Entities Initial Loader */}
      {isLoading && !isAdminRoute && (
        <PageLoader
          duration={LOADER_MAX_MS}
          onComplete={() => setIsLoading(false)}
        />
      )}

      {/* Top Navigation - hidden in admin workspace */}
      {!isAdminRoute && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/about"
          element={
            <main className="flex-1">
              <Seo
                title="About Social Entities Agency | Our Team & Approach"
                description="Meet Social Entities Agency: a team of digital innovators, designers, strategists and developers creating impactful, user-centric digital experiences."
              />
              <AboutUs />
            </main>
          }
        />
        <Route path="/services" element={<ServicesIndex />} />
        <Route path="/services/:serviceId" element={<ServiceDetail />} />
        <Route path="/locations/:locationId" element={<LocationDetail />} />
        <Route
          path="/contact"
          element={
            <main className="flex-1">
              <Seo
                title="Contact Social Entities | Book a Free Call"
                description="Get in touch with Social Entities to discuss SEO, performance marketing, content, design or web development for your brand. Book a free call with our team."
              />
              <ContactUs />
            </main>
          }
        />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
        <Route path="/blogs" element={<Navigate to="/blog" replace />} />
        <Route path="/blog" element={<Blogs />} />
        <Route path="/blog/:slug" element={<BlogArticle />} />
        
        {/* Dedicated Admin Portal Routes */}
        <Route path="/admin-se-portal" element={<AdminPortal />} />
        <Route path="/admin-portal" element={<AdminPortal />} />
        <Route path="/admin" element={<AdminPortal />} />
        <Route path="/admin/*" element={<AdminPortal />} />
        
        {/* Fallback route */}
        <Route path="*" element={isAdminRoute ? <AdminPortal /> : <NotFound />} />
      </Routes>

      {/* Footer Section - hidden in admin workspace */}
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <WhatsAppButton />}
    </div>
  );
}

export default function App() {
  return <AppContent />;
}



