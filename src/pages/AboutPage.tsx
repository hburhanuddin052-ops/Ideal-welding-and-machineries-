import { ArrowRight, BadgeCheck, Cog, Factory, Headset, Store, Wrench } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalogue';
import { SITE_CONFIG } from '../data/siteConfig';
import type { NavigateFn } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: NavigateFn;
}

const HIGHLIGHTS = [
  {
    icon: Store,
    title: 'Wide Selection of Power Tools',
    desc: 'Supplying authentic Ideal Power Tools models with catalogued model codes and spare part references.',
  },
  {
    icon: BadgeCheck,
    title: 'Industrial-Grade Selection',
    desc: 'Equipment chosen for construction contractors, metal fabricators, woodworking shops, and plant maintenance teams.',
  },
  {
    icon: Headset,
    title: 'Direct Model Matching Support',
    desc: 'Straightforward assistance matching motor wattage, disc diameter, duty cycle, and air tank capacity to your site workload.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <main className="flex-1 bg-light-surface">
      <section className="bg-light-inverse-surface text-light-inverse-on-surface border-b border-dark-outline-variant py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-3">
          <span className="font-label text-label-sm text-light-inverse-primary tracking-wider">
            About Us
          </span>
          <h1 className="font-headline text-headline-lg-mobile lg:text-display-lg-mobile text-light-inverse-on-surface">
            {SITE_CONFIG.companyName}
          </h1>
          <p className="font-body text-body-lg text-light-inverse-on-surface/80 max-w-2xl">
            Supplying reliable Ideal Power Tools, welding machines, air compressors, and workshop equipment across industrial and contracting sectors.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex justify-center bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8">
            <ResilientImage
              src={SITE_CONFIG.images.logo}
              alt="Ideal Power Tools Official Logo"
              className="w-full max-w-xs h-auto object-contain rounded"
              fallbackLabel="IDEAL POWER TOOLS"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-label-sm text-light-secondary tracking-wider">
              Our Commitment
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Built Around Practical Machinery Sourcing
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              At {SITE_CONFIG.companyName}, we make industrial equipment sourcing straightforward. Whether you are equipping a new steel fabrication yard, replacing a site rotary hammer, or specifying welding machines for heavy duty cycles, our catalogue organizes every model with exact part references and core technical ratings.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-3">
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-4">
                <p className="font-headline text-headline-md text-light-primary tabular-nums">
                  {CATEGORIES.length}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Equipment Categories
                </p>
              </div>
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-4">
                <p className="font-headline text-headline-md text-light-primary tabular-nums">
                  {PRODUCTS.length}+
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Catalogued Models
                </p>
              </div>
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-4 col-span-2 sm:col-span-1">
                <p className="font-headline text-headline-md text-light-primary tabular-nums">
                  2
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Official Catalogues
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-3"
              >
                <Icon className="w-6 h-6 text-light-primary" aria-hidden="true" />
                <h3 className="font-headline text-title-lg text-light-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex items-center gap-3">
              <Factory className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
              <span className="font-headline text-title-md text-light-on-surface">
                Industrial Manufacturing
              </span>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex items-center gap-3">
              <Cog className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
              <span className="font-headline text-title-md text-light-on-surface">
                Engineering Workshops
              </span>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex items-center gap-3">
              <Wrench className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
              <span className="font-headline text-title-md text-light-on-surface">
                Maintenance &amp; Repair
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'products' })}
              className="inline-flex items-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <span>Explore Our Products</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="px-6 py-3 rounded border border-light-outline-variant text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
