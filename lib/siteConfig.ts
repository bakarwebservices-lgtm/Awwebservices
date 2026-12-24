/**
 * Centralized site configuration and contact constants.
 * Standardized on automazio.com for uniform technical SEO canonicalization.
 */
export const SITE_URL = 'https://automazio.com';

export const SITE_NAME = 'Automazio';

/** One Organization entity for automazio.com and stores.automazio.com (same @id on both). */
export const ORG_ID = 'https://automazio.com/#organization';
export const INSTAGRAM_URL = 'https://www.instagram.com/automazio';
export const FACEBOOK_URL = 'https://www.facebook.com/automazio';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/automazio-hq';
export const SAME_AS = [INSTAGRAM_URL, FACEBOOK_URL, LINKEDIN_URL, 'https://stores.automazio.com',
  'https://www.sortlist.com/agency/automazio',
  'https://clutch.co/profile/automazio',
  'https://techbehemoths.com/company/automazio',
  'https://www.youtube.com/@automaziohq',
  'https://www.google.com/maps?cid=8598996421380805036', // Google Business Profile, verified 24 Dec 2026
];
export const ORG_REF = { '@type': 'Organization', '@id': ORG_ID, name: 'Automazio', url: 'https://automazio.com' };

/** Author of the journal articles. Name and wording approved by Abu Bakr on 23 Dec 2026 (no photo). */
export const AUTHOR = {
  name: 'Abu Bakr',
  role: 'co-founder of Automazio',
  bio: 'Abu Bakr is a co-founder of Automazio and builds online stores for Pakistani brands.',
};
export const AUTHOR_REF = { '@type': 'Person', '@id': 'https://automazio.com/#abu-bakr', name: AUTHOR.name, jobTitle: 'Co-founder', description: AUTHOR.bio, worksFor: ORG_REF };

export const WHATSAPP_NUMBER = '03172366676';
export const WHATSAPP_INTL = '+92 317 2366676';
export const WHATSAPP_LINK = 'https://wa.me/923172366676';
export const WHATSAPP_INQUIRY_LINK =
  'https://wa.me/923172366676?text=Hi%20Automazio,%20I%20would%20like%20to%20inquire%20about%20your%20services';

export const STORE_INQUIRY_LINK =
  'https://wa.me/923172366676?text=Hi%20Automazio,%20I%20would%20like%20my%20own%20online%20store.';

export const CONTACT_EMAIL = 'bakarwebservices@gmail.com';

/** Free 2-hour store admin demo (lead form). The page itself is noindex. */
export const DEMO_URL = 'https://try.automazio.com';
