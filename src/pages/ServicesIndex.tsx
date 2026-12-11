import React from 'react';
import { Seo } from '../components/Seo';
import { ServicesDirectory } from '../components/ServicesDirectory';
import { JsonLdBreadcrumb } from '../components/JsonLdBreadcrumb';

export const ServicesIndex: React.FC = () => {
  return (
    <> 
      <JsonLdBreadcrumb items={[{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]} />
      <Seo
        title="Digital Marketing & IT Services | Social Entities"
        description="From strategy and SEO to content, design and IT solutions, Social Entities offers everything your brand needs to grow, digitally and beyond. Explore services."
      />
      <ServicesDirectory />
    </>
  );
};
