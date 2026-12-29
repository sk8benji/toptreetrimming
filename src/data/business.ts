// Verified business configuration for Top Tree Trimming (toptreetrimming.com).
// HARD RULES (PROMPT-ANTIGRAVITY.md):
// - Canonical NAP is 21125 Saticoy St, Canoga Park, CA 91304 — NEVER use 8533 Columbus Ave, North Hills.
// - Maintain only existing verified claims: Since 1985, 25+ years experience, ISA Certified Arborists,
//   Licensed / Bonded / Insured, OSHA & ANSI Z133.1 safety compliance, 24/7 emergency service, free estimates.
// - Do NOT invent license numbers, customer reviews, star counts, or fixed prices.

export const BUSINESS_CONFIG = {
  name: 'Top Tree Trimming',
  legalName: 'Top Tree Trimming',
  tagline: 'Tree Service in San Fernando Valley & Los Angeles County',
  siteUrl: 'https://toptreetrimming.com',
  domain: 'toptreetrimming.com',
  canonicalId: 'https://toptreetrimming.com/#localbusiness',
  websiteId: 'https://toptreetrimming.com/#website',
  foundedYear: '1985',
  yearsExperienceLabel: '25+ Years of Arborist Experience (Serving SFV Since 1985)',

  // Canonical Main GBP (Canoga Park / Saticoy)
  phone: '(818) 390-9264',
  phoneTel: '8183909264',
  phoneE164: '+1-818-390-9264',
  streetAddress: '21125 Saticoy St',
  city: 'Canoga Park',
  state: 'CA',
  postalCode: '91304',
  country: 'US',
  fullAddress: '21125 Saticoy St, Canoga Park, CA 91304',

  // Geo & Official Profiles
  geo: {
    latitude: 34.20832,
    longitude: -118.59314,
  },
  googleCid: '17339836740351657199',
  hasMapUrl: 'https://www.google.com/maps?cid=17339836740351657199',
  mapEmbedQueryUrl:
    'https://maps.google.com/maps?q=21125%20Saticoy%20St%2C%20Canoga%20Park%2C%20CA%2091304&t=&z=13&ie=UTF8&iwloc=&output=embed',
  facebookPageId: '109631287535700',
  facebookUrl: 'https://www.facebook.com/109631287535700',

  // Service availability (TODO: confirm exact office hours with Abraham before adding openingHoursSpecification)
  availabilityLabel: '24/7 Emergency Tree Response • Free On-Site Estimates',

  // Verified credentials only — do not add license numbers
  credentials: [
    'Servicing San Fernando Valley Since 1985',
    'ISA Certified Arborists',
    'OSHA & ANSI Z133.1 Safety Standards',
    'Licensed, Bonded & Insured',
    '24/7 Emergency Tree Service',
    'Free Written On-Site Estimates',
  ],

  // Brand color palette derived from original brand + uploaded Top Tree Trimming Los Angeles logo
  theme: {
    primary: '#0E5A2A',      // Deep Forest Arborist Green
    primaryDark: '#083D1B',  // Dark Evergreen Hover
    accent: '#65B817',       // Vibrant Leaf Lime Green
    secondary: '#072312',    // Deep Pine Charcoal (Header top bar, Hero overlay, Footer)
    surface: '#FFFFFF',
    slateBg: '#F3F7F4',
    textHeading: '#0B1F13',
    textBody: '#334155',
  },

  // Tracking placeholders — DO NOT invent IDs. Replace once Abraham confirms live IDs.
  tracking: {
    gtmId: '',       // TODO: Set real GTM-XXXXXXX when confirmed by Abraham
    ga4Id: '',       // TODO: Set real G-XXXXXXXXXX when confirmed by Abraham
    metaPixelId: '', // TODO: Set real Meta Pixel ID when confirmed by Abraham
    turnstileSiteKey: '', // TODO: Set Cloudflare Turnstile Site Key when provided by Abraham
  },
} as const;

export function formatPhoneToTel(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 ? `+1${digits}` : `+${digits}`;
}

export function formatPhoneToE164(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) {
    return `+1-${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return phone;
}
