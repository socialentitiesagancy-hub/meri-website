// Only facts already shown on the site (Footer, Contact page). Don't add anything that isn't published there.
export const SITE_URL = 'https://socialentities.com/';
export const ORG_ID = `${SITE_URL}#organization`;
export const FOUNDER_ID = `${SITE_URL}about#founder`;
export const BRAND_NAME = 'Social Entities Agency';
export const BRAND_ALTERNATE_NAMES = ['Social Entities', 'socialentities.com'];
export const BRAND_LOGO = `${SITE_URL}logo.png`;
export const BRAND_EMAIL = 'socialentitiesagancy@gmail.com';
export const BRAND_PHONE_DISPLAY = '+92 302 4482639';
export const BRAND_PHONE_TEL = '+923024482639';
export const BRAND_WHATSAPP_URL = 'https://wa.me/923024482639';

export const OFFICE_ADDRESS = {
  streetAddress: 'House 346, Block H-1, Phase 2, Johar Town',
  addressLocality: 'Lahore',
  addressRegion: 'Punjab',
  postalCode: '54770',
  addressCountry: 'PK',
};
export const OFFICE_ADDRESS_TEXT = 'House 346, Block H-1, Phase 2, Johar Town, Lahore 54770, Pakistan';

export const SOCIAL_PROFILES = [
  'https://www.facebook.com/socialentities',
  'https://www.instagram.com/socialentities/',
  'https://www.tiktok.com/@socialentities',
  'https://www.linkedin.com/company/social-entities',
];

export const AREAS_SERVED = ['Pakistan', 'United Arab Emirates', 'United Kingdom', 'United States', 'Australia', 'Europe'];

export const postalAddress = { '@type': 'PostalAddress', ...OFFICE_ADDRESS };

export const toJsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');
