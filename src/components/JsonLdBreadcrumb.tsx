import React from 'react';
import { SITE_URL, toJsonLd } from '../data/brand';

export interface BreadcrumbJsonLdItem {
  name: string;
  path: string;
}

export function buildBreadcrumbListJsonLd(items: BreadcrumbJsonLdItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.path, SITE_URL).href,
    })),
  };
}

export const JsonLdBreadcrumb: React.FC<{ items: BreadcrumbJsonLdItem[] }> = ({ items }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: toJsonLd({
      '@context': 'https://schema.org',
      ...buildBreadcrumbListJsonLd(items),
    }) }}
  />
);
