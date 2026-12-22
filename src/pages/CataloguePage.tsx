import { useState, type FormEvent, type MouseEvent } from 'react';
import { BookOpen, CheckCircle2, Download, ExternalLink, MessageCircle } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalogue';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import type { NavigateFn, RouteState } from '../types';

interface CataloguePageProps {
  onNavigate: NavigateFn;
}

const CATALOGUE_BOOKS = [
  {
    id: 'drill-range',
    title: 'Ideal Drilling Range Catalogue (Pages 01–04)',
    subtitle: 'Electric Drills, Angle Drills, Impact Drills, Hammer Drills & Rotary Hammers',
    counts: '4 Pages · Official PDF Scan',
    pdfUrl: '/assets/aistudio/drill_0b505dde.pdf',
    fileName: 'Ideal_Power_Tools_Drilling_Catalogue.pdf',
    highlights: [
      'Electric Drills (ID ED02-6RF, ED10AR, ED16A, DU10)',
      'Angle & Impact Drills (ID AD06-10, EID03-13, EID13RF)',
      'Hammer Drills (ID HD2-20SE, HD2-26SE, GBH7DE)',
      'Heavy-Duty Rotary Hammers (ID GSH388, RH38E)',
    ],
  },
  {
    id: 'general-machinery',
    title: 'Ideal Power Tools & Welding Catalogue (Pages 05–47)',
    subtitle: 'Grinders, Saws, Hammers, Compressors, Welding Machines, Hoists & Blades',
    counts: '35 Pages · Official PDF Scan',
    pdfUrl: '/assets/aistudio/ideal_112447de.pdf',
    fileName: 'Ideal_Power_Tools_General_Catalogue.pdf',
    highlights: [
      'Angle Grinders, Marble Cutters & Cut-Off Saws',
      'Demolition Hammers, Core Drills & Concrete Mixers',
      'Air Compressors, Spray Guns & Pneumatic Tools',
      'ARC, IGBT, MIG & Transformer Welding Machines',
    ],
  },
];

export function CataloguePage({ onNavigate }: CataloguePageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedEdition, setSelectedEdition] = useState('Both Catalogues');
  const [submitted, setSubmitted] = useState(false);

  const handleRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, next: RouteState) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(next);
  };

  return (
    <main className="flex-1 bg-light-surface">
      <nav
        aria-label="Breadcrumb"
        className="bg-light-surface-container-low border-b border-light-outline-variant py-3"
      >
        <ol className="max-w-7xl mx-auto px-4 lg:px-6 flex items-center gap-2 text-body-md text-light-on-surface-variant">
          <li>
            <a
              href="/"
              onClick={(e) => handleNavClick(e, { page: 'home' })}
              className="hover:text-light-primary transition-colors"
            >
              Home
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-light-on-surface font-medium">
            Catalogue
          </li>
        </ol>
      </nav>

      <section className="bg-light-inverse-surface text-light-inverse-on-surface border-b border-dark-outline-variant py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-3">
          <span className="font-label text-label-sm text-light-inverse-primary tracking-wider">
            Official Digital Catalogues
          </span>
          <h1 className="font-headline text-headline-lg-mobile lg:text-display-lg-mobile text-light-inverse-on-surface">
            Ideal Product Catalogues
          </h1>
          <p className="font-body text-body-lg text-light-inverse-on-surface/80 max-w-2xl">
            View or download both official PDF catalogues covering all {CATEGORIES.length} machinery categories and {PRODUCTS.length} Ideal Power Tools models.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {CATALOGUE_BOOKS.map((book) => (
            <article
              key={book.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-light-primary">
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                  <span className="font-label text-label-sm text-light-secondary">
                    {book.counts}
                  </span>
                </div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {book.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {book.subtitle}
                </p>
                <ul className="flex flex-col gap-2 border-t border-light-outline-variant pt-4 mt-1">
                  {book.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 font-body text-body-md text-light-on-surface"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-light-primary shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={book.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>View PDF</span>
                </a>
                <a
                  href={book.pdfUrl}
                  download={book.fileName}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-light-outline-variant text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${SITE_CONFIG.companyName}, I would like to enquire about models in the ${book.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-whatsapp text-on-whatsapp font-label text-label-lg hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 lg:px-6 pt-6">
          <a
            href="/products"
            onClick={(e) => handleNavClick(e, { page: 'products' })}
            className="font-label text-label-lg text-light-primary hover:underline"
          >
            Browse all searchable models online →
          </a>
        </div>
      </section>

      {/* Request Form */}
      <section className="py-12 bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-3xl mx-auto px-4 lg:px-6">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 lg:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Request Pricing Sheet or Bulk Quote
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Leave your contact details and our team at Ideal Welding and Machineries will share updated pricing for the catalogue edition you need.
              </p>
            </div>

            {submitted ? (
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-5 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-whatsapp font-headline text-title-md">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Catalogue Request Received</span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Thank you, {name}. We noted your request for <strong>{selectedEdition}</strong> to be sent to {email}. You can also message us on WhatsApp for immediate pricing.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                    }}
                    className="font-label text-label-sm text-light-primary hover:underline cursor-pointer"
                  >
                    Submit another request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRequest} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5 font-label text-label-sm text-light-on-surface">
                  <span>Full Name / Company</span>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name or business"
                    className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5 font-label text-label-sm text-light-on-surface">
                  <span>Email Address</span>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5 font-label text-label-sm text-light-on-surface md:col-span-2">
                  <span>Catalogue Edition</span>
                  <select
                    value={selectedEdition}
                    onChange={(e) => setSelectedEdition(e.target.value)}
                    className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  >
                    <option value="Both Catalogues">Both Catalogues (Drilling + Power Tools &amp; Welding)</option>
                    <option value="Ideal Drilling Range Catalogue">
                      Ideal Drilling Range Catalogue (Pages 01–04)
                    </option>
                    <option value="Ideal Power Tools & Welding Catalogue">
                      Ideal Power Tools &amp; Welding Catalogue (Pages 05–47)
                    </option>
                  </select>
                </label>
                <div className="md:col-span-2 pt-1">
                  <button
                    type="submit"
                    className="px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Send Pricing Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
