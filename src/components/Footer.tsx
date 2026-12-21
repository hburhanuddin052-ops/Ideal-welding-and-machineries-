import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import type { NavigateFn } from '../types';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onNavigate: NavigateFn;
}

const FOOTER_CATEGORIES = [
  'Angle Grinders',
  'Welding Machines',
  'Electric Drills',
  'Demolition Hammers',
  'Air Compressors',
  'Cut-Off Saws',
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface border-t border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex flex-col gap-4">
          <ResilientImage
            src={SITE_CONFIG.images.logo}
            alt="Ideal Power Tools Official Logo"
            className="h-12 w-auto self-start object-contain rounded-sm bg-white p-1"
            fallbackLabel="IDEAL"
          />
          <p className="font-body text-body-md text-light-inverse-on-surface/80">
            Ideal Welding and Machineries — Power tools, welding equipment, and industrial machinery.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-title-md text-light-inverse-on-surface">Quick Links</h3>
          <ul className="flex flex-col gap-2 font-body text-body-md text-light-inverse-on-surface/80">
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home' })}
                className="hover:text-light-inverse-primary transition-colors cursor-pointer"
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'about' })}
                className="hover:text-light-inverse-primary transition-colors cursor-pointer"
              >
                About Us
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'products' })}
                className="hover:text-light-inverse-primary transition-colors cursor-pointer"
              >
                All Products
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'catalogue' })}
                className="hover:text-light-inverse-primary transition-colors cursor-pointer"
              >
                Digital Catalogues
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'blogs' })}
                className="hover:text-light-inverse-primary transition-colors cursor-pointer"
              >
                Blogs
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'contact' })}
                className="hover:text-light-inverse-primary transition-colors cursor-pointer"
              >
                Contact Us
              </button>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-title-md text-light-inverse-on-surface">
            Product Categories
          </h3>
          <ul className="flex flex-col gap-2 font-body text-body-md text-light-inverse-on-surface/80">
            {FOOTER_CATEGORIES.map((category) => (
              <li key={category}>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'products', category })}
                  className="hover:text-light-inverse-primary transition-colors cursor-pointer text-left"
                >
                  {category === 'Electric Drills' ? 'Electric & Impact Drills' : category}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-title-md text-light-inverse-on-surface">
            Contact Information
          </h3>
          <ul className="flex flex-col gap-2 font-body text-body-md text-light-inverse-on-surface/80">
            <li>Phone: {SITE_CONFIG.phoneDisplay}</li>
            <li>WhatsApp: {SITE_CONFIG.whatsappDisplay}</li>
            <li>Email: {SITE_CONFIG.emailDisplay}</li>
            <li>Hours: {SITE_CONFIG.businessHours}</li>
          </ul>
          <div className="flex items-center gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(
                'Hello Ideal Welding and Machineries, I would like to connect with your sales desk.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded bg-whatsapp text-on-whatsapp font-label text-label-sm hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'catalogue' })}
              className="px-3 py-1.5 rounded border border-dark-outline-variant font-label text-label-sm hover:bg-dark-surface-container transition-colors whitespace-nowrap cursor-pointer"
            >
              Catalogue
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="px-3 py-1.5 rounded border border-dark-outline-variant font-label text-label-sm hover:bg-dark-surface-container transition-colors whitespace-nowrap cursor-pointer"
            >
              Get Quote
            </button>
          </div>
        </div>
      </div>
      <div className="border-t border-dark-outline-variant py-4 text-center font-body text-body-md text-light-inverse-on-surface/70">
        © 2026 Ideal Welding and Machineries. All rights reserved.
      </div>
    </footer>
  );
}
