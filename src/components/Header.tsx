import { useState, type MouseEvent } from 'react';
import { Mail, Menu, MessageCircle, Phone, Search, X } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import type { NavigateFn, RouteState } from '../types';
import { routeToPath } from '../utils/routes';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  route: RouteState;
  onNavigate: NavigateFn;
}

const NAV_ITEMS: { label: string; route: RouteState; match: (r: RouteState) => boolean }[] = [
  { label: 'Home', route: { page: 'home' }, match: (r) => r.page === 'home' },
  { label: 'About Us', route: { page: 'about' }, match: (r) => r.page === 'about' },
  {
    label: 'Products',
    route: { page: 'products' },
    match: (r) => r.page === 'products' && !r.category && !r.productType,
  },
  {
    label: 'Welding Machines',
    route: { page: 'products', productType: 'Welding Equipment' },
    match: (r) => r.page === 'products' && r.productType === 'Welding Equipment',
  },
  {
    label: 'Power Tools',
    route: { page: 'products', productType: 'Power Tools' },
    match: (r) => r.page === 'products' && r.productType === 'Power Tools',
  },
  { label: 'Catalogue', route: { page: 'catalogue' }, match: (r) => r.page === 'catalogue' },
  { label: 'Blog', route: { page: 'blogs' }, match: (r) => r.page === 'blogs' },
  { label: 'Contact Us', route: { page: 'contact' }, match: (r) => r.page === 'contact' },
];

export function Header({ route, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, next: RouteState) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(next);
  };

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-light-inverse-surface text-light-inverse-on-surface border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-label-sm">
          <span className="font-label text-label-sm">
            {SITE_CONFIG.companyName} — {SITE_CONFIG.tagline}
          </span>
          <div className="flex items-center gap-4">
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, { page: 'contact' })}
              className="inline-flex items-center gap-1.5 hover:text-light-inverse-primary transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={SITE_CONFIG.emailHref}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-light-inverse-primary transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{SITE_CONFIG.emailDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant shadow-sm">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, { page: 'home' })}
            className="flex items-center gap-3 shrink-0 text-left"
          >
            <ResilientImage
              src={SITE_CONFIG.images.logo}
              alt="Ideal Welding and Machineries logo"
              loading="eager"
              width={72}
              height={40}
              className="h-10 w-auto object-contain rounded-sm border border-light-outline-variant bg-white"
              fallbackLabel="IDEAL"
            />
            <div className="hidden sm:flex flex-col">
              <span className="font-headline text-title-md text-light-on-surface leading-tight whitespace-nowrap">
                {SITE_CONFIG.shortNameTop}
              </span>
              <span className="font-label text-label-sm text-light-secondary tracking-wider whitespace-nowrap">
                {SITE_CONFIG.shortNameBottom}
              </span>
            </div>
          </a>

          <nav className="hidden xl:flex items-center gap-5" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const active = item.match(route);
              return (
                <a
                  key={item.label}
                  href={routeToPath(item.route)}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  className={`font-label text-label-lg whitespace-nowrap shrink-0 py-1 transition-colors ${
                    active
                      ? 'text-light-primary border-b-2 border-light-secondary'
                      : 'text-light-on-surface hover:text-light-primary'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="/products"
              onClick={(e) => handleLinkClick(e, { page: 'products' })}
              aria-label="Search Products"
              className="inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors"
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </a>
            <a
              href={buildWhatsAppUrl(
                'Hello Ideal Welding and Machineries, I would like to enquire about welding machines and power tools.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded bg-whatsapp text-on-whatsapp font-label text-label-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span className="hidden md:inline">WhatsApp</span>
            </a>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-4 py-4">
            <nav className="grid grid-cols-2 gap-2" aria-label="Mobile Navigation">
              {NAV_ITEMS.filter((item) => item.label !== 'Contact Us').map((item) => {
                const active = item.match(route);
                return (
                  <a
                    key={item.label}
                    href={routeToPath(item.route)}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    className={`px-3 py-2.5 rounded text-left font-label text-label-lg transition-colors ${
                      active
                        ? 'bg-light-surface-container-low text-light-primary'
                        : 'text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, { page: 'contact' })}
                className="col-span-2 px-3 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg text-center"
              >
                Contact Us
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
