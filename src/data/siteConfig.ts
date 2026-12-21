export const SITE_CONFIG = {
  companyName: 'Ideal Welding and Machineries',
  shortNameTop: 'IDEAL WELDING',
  shortNameBottom: '& MACHINERIES',
  tagline: 'Power Tools, Welding Machines & Industrial Machinery',
  heroKicker: 'Powering Every Project with Precision',
  heroTitle: 'POWERING INDUSTRY. BUILDING POSSIBILITIES.',
  heroSubtitle:
    'Explore a wide range of professional power tools, welding machines and industrial equipment from Ideal Power Tools.',
  phoneDisplay: 'Enquiry Line',
  phoneHref: '#contact',
  whatsappDisplay: 'WhatsApp Enquiry Desk',
  emailDisplay: 'sales@idealwelding.in',
  emailHref: 'mailto:sales@idealwelding.in',
  addressDisplay: 'Ideal Welding and Machineries Showroom',
  businessHours: 'Monday – Saturday, 9:30 AM – 7:00 PM',
  whatsappBaseUrl: 'https://wa.me/',
  images: {
    logo: '/assets/ideal_logo.jpg',
    heroWorkshop: '/assets/images/hero_workshop.jpg',
    appConstruction: '/assets/images/app_construction.jpg',
    appFabrication: '/assets/images/app_fabrication.jpg',
    appWoodworking: '/assets/images/app_woodworking.jpg',
    appAutomotive: '/assets/images/app_automotive.jpg',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
