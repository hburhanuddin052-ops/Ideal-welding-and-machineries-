export const SITE_CONFIG = {
  companyName: 'Ideal Welding and Machineries',
  shortNameTop: 'IDEAL WELDING',
  shortNameBottom: '& MACHINERIES',
  siteOrigin: 'https://ideal-welding-and-machineries-drab.vercel.app',
  tagline: 'Welding Machines, Industrial Machinery & Power Tools',
  heroKicker: 'Powering Every Project with Precision',
  heroTitle: 'POWERING INDUSTRY. BUILDING POSSIBILITIES.',
  heroSubtitle:
    'Explore welding machines, industrial machinery, and professional power tools at Ideal Welding and Machineries.',
  city: 'Mumbai',
  country: 'India',
  phoneDisplay: 'Enquiry Line',
  phoneHref: '/contact',
  whatsappDisplay: 'WhatsApp Enquiry Desk',
  emailDisplay: 'sales@idealwelding.in',
  emailHref: 'mailto:sales@idealwelding.in',
  addressDisplay: 'Ideal Welding and Machineries Showroom, Mumbai, India',
  businessHours: 'Monday – Saturday, 9:30 AM – 7:00 PM',
  whatsappBaseUrl: 'https://wa.me/',
  images: {
    logo: '/assets/ideal_logo.webp',
    logoOg: '/assets/ideal_logo.jpg',
    ogCover: '/assets/images/og_cover.jpg',
    heroWorkshop: '/assets/images/hero_workshop.webp',
    appConstruction: '/assets/images/app_construction.webp',
    appFabrication: '/assets/images/app_fabrication.webp',
    appWoodworking: '/assets/images/app_woodworking.webp',
    appAutomotive: '/assets/images/app_automotive.webp',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
