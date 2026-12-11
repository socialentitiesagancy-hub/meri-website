import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import { setServerInitialData, type InitialData } from './services/initialData';
import { serviceDirectory } from './pages/ServiceDetail';
import { locationDirectory } from './pages/LocationDetail';
import { hasOnSiteArticle } from './utils/blogPost';
import {
  AREAS_SERVED,
  FOUNDER_ID,
  OFFICE_ADDRESS_TEXT,
  BRAND_EMAIL,
  BRAND_PHONE_DISPLAY,
  BRAND_PHONE_TEL,
  BRAND_NAME,
  SITE_URL,
} from './data/brand';

export const serviceIds = Object.keys(serviceDirectory);
export const locationIds = Object.keys(locationDirectory);

export const serviceDirectoryData = serviceIds.map((id) => {
  const service = serviceDirectory[id];
  return {
    id,
    title: service.seoName ?? service.title,
    description: service.tagline,
  };
});

export const llmsFacts = {
  brandName: BRAND_NAME,
  siteUrl: SITE_URL,
  founderName: 'Makhdoom Ahmad',
  founderUrl: `${SITE_URL}about`,
  founderLinkedInUrl: 'https://www.linkedin.com/in/makhdoomahmad',
  founderId: FOUNDER_ID,
  officeAddress: OFFICE_ADDRESS_TEXT,
  phoneDisplay: BRAND_PHONE_DISPLAY,
  phoneTel: BRAND_PHONE_TEL,
  email: BRAND_EMAIL,
  areasServed: AREAS_SERVED,
  stats: {
    clients: '270+',
    years: '7+',
    projects: '23+',
  },
};

export function getRouteStatus(url: string, data: InitialData): number {
  if (url.startsWith('/case-studies/')) {
    const slug = url.split('/').at(-1)?.toLowerCase();
    const study = (data.caseStudies ?? []).find(
      (item) => item.isPublished && item.slug.toLowerCase() === slug
    );
    return study ? 200 : 404;
  }

  if (url.startsWith('/blog/')) {
    const slug = url.split('/').at(-1)?.toLowerCase();
    const post = (data.blogs ?? []).find(
      (item) => item.isPublished && hasOnSiteArticle(item) && item.slug.toLowerCase() === slug
    );
    return post ? 200 : 404;
  }

  if (url === '/__not-found') return 404;
  return 200;
}

export function render(url: string, data: InitialData): string {
  setServerInitialData(data);
  return renderToString(
    <StrictMode>
      <HelmetProvider>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>
  );
}
