import React from 'react';
import { Seo } from '../components/Seo';
import { Button, Highlight, PageHero } from '../components/public/DesignSystem';

export const NotFound: React.FC = () => (
  <main className="flex-1 min-h-[60vh] px-4 sm:px-6 lg:px-12 py-12">
    <Seo title="Page Not Found | Social Entities" noindex />
    <PageHero
      centered
      title={<>Page not <Highlight>found</Highlight></>}
      intro="The page you're looking for doesn't exist or has moved."
      actions={<Button to="/">Back to home</Button>}
      className="max-w-[1240px] mx-auto"
    />
  </main>
);
