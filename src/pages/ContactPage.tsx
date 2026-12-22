import { useState, useEffect, type FormEvent, type MouseEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import type { NavigateFn, RouteState } from '../types';

interface ContactPageProps {
  initialSubject?: string;
  onNavigate?: NavigateFn;
}

export function ContactPage({ initialSubject, onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(initialSubject ?? '');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialSubject) {
      setSubject(initialSubject);
      setSubmitted(false);
    }
  }, [initialSubject]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError('Please enter your name, phone number, and enquiry details.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappSummary = `Hello ${SITE_CONFIG.companyName}, my name is ${name || 'a customer'}. Enquiry: ${subject || 'General Machine Enquiry'}. ${message}`;

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, next: RouteState) => {
    if (!onNavigate) return;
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
            Contact Us
          </li>
        </ol>
      </nav>

      <section className="bg-light-inverse-surface text-light-inverse-on-surface border-b border-dark-outline-variant py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-3">
          <span className="font-label text-label-sm text-light-inverse-primary tracking-wider">
            Direct Sales &amp; Enquiries · Mumbai, India
          </span>
          <h1 className="font-headline text-headline-lg-mobile lg:text-display-lg-mobile text-light-inverse-on-surface">
            Contact Us &amp; Request a Quote
          </h1>
          <p className="font-body text-body-lg text-light-inverse-on-surface/80 max-w-2xl">
            Share your required model number, part reference, or project application for pricing and availability from Ideal Welding and Machineries in Mumbai.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Ideal Welding and Machineries
              </h2>
              <div className="flex flex-col gap-4 text-body-md text-light-on-surface">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-label text-label-sm text-light-on-surface-variant">Phone</p>
                    <p>{SITE_CONFIG.phoneDisplay}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-label text-label-sm text-light-on-surface-variant">Email</p>
                    <a href={SITE_CONFIG.emailHref} className="text-light-primary hover:underline">
                      {SITE_CONFIG.emailDisplay}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      Location
                    </p>
                    <p>{SITE_CONFIG.addressDisplay}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      Business Hours
                    </p>
                    <p>{SITE_CONFIG.businessHours}</p>
                  </div>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  'Hello Ideal Welding and Machineries, I would like to request a quote for industrial machinery.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-whatsapp text-on-whatsapp font-label text-label-lg hover:opacity-90 transition-opacity"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Start WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          {/* Quote Form Column */}
          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 lg:p-8 flex flex-col gap-6">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Send an Equipment Enquiry
            </h2>

            {submitted ? (
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-whatsapp font-headline text-title-lg">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Enquiry Ready &amp; Recorded</span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Thank you, <strong>{name}</strong>. Your enquiry regarding{' '}
                  <strong>{subject || 'Ideal Power Tools'}</strong> has been logged locally for this session. For the fastest quotation response, you can forward the pre-filled details directly on WhatsApp.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl(whatsappSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-whatsapp text-on-whatsapp font-label text-label-lg hover:opacity-90 transition-opacity"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setEmail('');
                      setSubject('');
                      setMessage('');
                    }}
                    className="px-5 py-2.5 rounded border border-light-outline-variant text-light-primary font-label text-label-lg hover:bg-light-surface-container transition-colors cursor-pointer"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4" noValidate>
                <label className="flex flex-col gap-1.5 font-label text-label-sm text-light-on-surface">
                  <span>Full Name *</span>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name or company"
                    className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5 font-label text-label-sm text-light-on-surface">
                  <span>Phone / WhatsApp *</span>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5 font-label text-label-sm text-light-on-surface">
                  <span>Email Address (Optional)</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5 font-label text-label-sm text-light-on-surface">
                  <span>Product / Model Reference</span>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. ID DW8-100 (Part 26809)"
                    className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5 font-label text-label-sm text-light-on-surface md:col-span-2">
                  <span>Enquiry Details *</span>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Quantity required, site application, or delivery location..."
                    className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </label>

                {error && (
                  <p role="alert" className="md:col-span-2 font-body text-body-md text-light-error">
                    {error}
                  </p>
                )}

                <div className="md:col-span-2 pt-1 flex flex-wrap gap-3">
                  <button
                    type="submit"
                    className="px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Submit Quote Request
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
