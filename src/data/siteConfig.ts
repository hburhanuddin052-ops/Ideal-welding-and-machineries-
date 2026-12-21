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
    heroWorkshop:
      'https://lh3.googleusercontent.com/aida/ALJJyrAUHVOh6c8I57T33mXyFh9dt3FbgwB6ibhC4Nl_cBPKeWMSIOfT_laAmV6dZjfowJzZWYPrj2PLQjlt2zlZRcj9f3LMcQuvRIjf3F0IeLS2AQozdD_LvN85xkmVuiphHp5XYjOQfXWdAjx-F_JDTT_rom0wM5SVLHM74p9VDnF00-mhwJq7bd32gY32NV19VDsk3lgA4kCC0maVGR6dpkeRgaeL6vCYgGD49KDP-so7bu8OeJrPEQ',
    appConstruction:
      'https://lh3.googleusercontent.com/aida/ALJJyrCmNf-_JkPf_soKwSdjO87tVBgeWQ7aJQyWe0hDM-DH-QVx6vSjTK7U1awOlNrdKQSyBmivaqpYkzecQ93jFBJFF6QS8O7SvHYCbiOc1EpNLc1FzRraaGmTFjWuEzJiGfXCi5WhvUdcetSKBc7GWbBaQj1TQnw0ahq1HDdqYdcZ7CpiTtFYmLR2j8f7-4YPdsyfn0qXatSPPc94THo7XOOn0ErNhJUZWVHYx5N7Xxrr6yBVgflypz1KVCU',
    appFabrication:
      'https://lh3.googleusercontent.com/aida/ALJJyrDwalihz_lvjmUrpHvqOxY5gA39d9BZ0NT09jOhEJTcEEEDEDI7DzNVw0KoAT11eUbpjlM-HySrVdGYVsxlWZlA3ujVxoGevT0Z1asvawYZLWsbtvuhXfnfqSorm6SfxWyAqnx7W7vnKU4jK_gd8rkVPoxOc_CKfnbcIkWJLqeIYT-qhh4tL2ltT8P4UsjMMx2hxibYLpMRQZjxTK1YInpQUH8dMMdC1EJNCvirPINKPjMT1IDt7UrK',
    appWoodworking:
      'https://lh3.googleusercontent.com/aida/ALJJyrD4b4VrecVoB9yNtcUydJogI2cuYin4XrltNiU_2lIA2o-He507z-VlB6Xe1LH-o3ReQJG2XXocVdecmnSyQQT4IvF3lwoBM4f3EEKLwwdB7w8J625l_fG5Lr-M_A20PPhU41u5dl_Nzr4AhUbnzoxtMFvYbSIh7qOZ8DlbsBtvngUleBlJVnbiEzMjI-n1geYIZV5PctTSyi-OF-2lnjdOx-mMHnSZLCYSboElCvMpiRikVktd3As1',
    appAutomotive:
      'https://lh3.googleusercontent.com/aida/ALJJyrDPAsC9b0qTVQECFAK9FquF1r5Tl8-8eIqAwBEQmtcvDsbCokxBH3PxgxZ7aPJ1sKR9cl9cxb8I3vFLg68Z0Cm8E6P-s-33OGYSbSNI-SRaThlADKV2CYb9AVCXRLe38nKWo9CpDURPCVh8aEztNegiht_qHzOBIBaFlr0irmBR88_wb-lM7E5TK3_1uf1LoTM0IVrP3Zuwq1fuHwxTnsAb3mMZn3SbkrCHedxdPKnGd8fhtww4DrMU',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
