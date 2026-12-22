import type { MouseEvent } from 'react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import type { NavigateFn, RouteState } from '../types';
import { getCategorySlug, routeToPath } from '../utils/routes';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onNavigate: NavigateFn;
}

const FOOTER_CATEGORIES = [
  'Angle Grinders',
  'Die Grinders',
  'ARC Welding Machines',
  'IGBT Welding Machines',
  'Electric Drills',
  'Demolition Hammers',
  'Air Compressors',
  'Cut-Off Saws',
];

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (event: MouseEvent<HTMLAnchorElement>, next: RouteState) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(next);
  };

  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface border-t border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex flex-col gap-4">
          <ResilientImage
            src={SITE_CONFIG.images.logo}
            alt="Ideal Welding and Machineries logo"
            width={86}
            height={48}
            className="h-12 w-auto self-start object-contain rounded-sm bg-white p-1"
            fallbackLabel="IDEAL"
          />
          <p className="font-body text-body-md text-light-inverse-on-surface/80">
            Ideal Welding and Machineries — Welding machines, industrial machinery, and power tools in Mumbai, India.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-title-md text-light-inverse-on-surface">Quick Links</h3>
          <ul className="flex flex-col gap-2 font-body text-body-md text-light-inverse-on-surface/80">
            {[
              { label: 'Home', route: { page: 'home' } as RouteState },
              { label: 'About Us', route: { page: 'about' } as RouteState },
              { label: 'All Products', route: { page: 'products' } as RouteState },
              { label: 'Digital Catalogues', route: { page: 'catalogue' } as RouteState },
              { label: 'Equipment Guides', route: { page: 'blogs' } as RouteState },
              { label: 'Contact Us', route: { page: 'contact' } as RouteState },
            ].map((item) => (
              <li key={item.label}>
                <a
                  href={routeToPath(item.route)}
                  onClick={(e) => handleLink(e, item.route)}
                  className="hover:text-light-inverse-primary transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-title-md text-light-inverse-on-surface">
            Product Categories
          </h3>
          <ul className="flex flex-col gap-2 font-body text-body-md text-light-inverse-on-surface/80">
            {FOOTER_CATEGORIES.map((category) => {
              const slug = getCategorySlug(category);
              const next: RouteState = { page: 'products', category, categorySlug: slug };
              return (
                <li key={category}>
                  <a
                    href={routeToPath(next)}
                    onClick={(e) => handleLink(e, next)}
                    className="hover:text-light-inverse-primary transition-colors"
                  >
                    {category}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-title-md text-light-inverse-on-surface">
            Contact Information
          </h3>
          <ul className="flex flex-col gap-2 font-body text-body-md text-light-inverse-on-surface/80">
            <li>Location: {SITE_CONFIG.city}, {SITE_CONFIG.country}</li>
            <li>WhatsApp: {SITE_CONFIG.whatsappDisplay}</li>
            <li>
              Email:{' '}
              <a href={SITE_CONFIG.emailHref} className="hover:text-light-inverse-primary">
                {SITE_CONFIG.emailDisplay}
              </a>
            </li>
            <li>Hours: {SITE_CONFIG.businessHours}</li>
          </ul>
          <div className="flex items-center gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(
                'Hello Ideal Welding and Machineries, I would like to connect with your sales team.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded bg-whatsapp text-on-whatsapp font-label text-label-sm hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              WhatsApp
            </a>
            <a
              href="/catalogue"
              onClick={(e) => handleLink(e, { page: 'catalogue' })}
              className="px-3 py-1.5 rounded border border-dark-outline-variant font-label text-label-sm hover:bg-dark-surface-container transition-colors whitespace-nowrap"
            >
              Catalogue
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLink(e, { page: 'contact' })}
              className="px-3 py-1.5 rounded border border-dark-outline-variant font-label text-label-sm hover:bg-dark-surface-container transition-colors whitespace-nowrap"
            >
              Get Quote
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-dark-outline-variant py-4 text-center font-body text-body-md text-light-inverse-on-surface/70">
        © 2026 Ideal Welding and Machineries. All rights reserved.
      </div>
    </footer>
  );
}
