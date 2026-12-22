import { useState, type FormEvent, type MouseEvent } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  Cog,
  Factory,
  Headset,
  LayoutGrid,
  MessageCircle,
  Search,
  Store,
  Wrench,
} from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blogs';
import { CATEGORIES, CATEGORY_COUNTS, PRODUCTS, type ProductType } from '../data/catalogue';
import { HOME_FAQS } from '../data/faqs';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import type { NavigateFn, RouteState } from '../types';
import { getCategorySlug, routeToPath } from '../utils/routes';
import { CategoryCard } from '../components/CategoryCard';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: NavigateFn;
}

const WHY_CHOOSE_US = [
  {
    icon: Boxes,
    title: 'Wide Range of Industrial Equipment',
    desc: `Access ${CATEGORIES.length} separated machinery categories spanning drills, grinders, saws, welders, compressors, and lifting hoists.`,
  },
  {
    icon: Store,
    title: 'Complete Ideal Power Tools Range',
    desc: 'Browse our shop catalogue with exact model numbers and part references for every machine.',
  },
  {
    icon: BadgeCheck,
    title: 'Quality-Focused Product Selection',
    desc: 'Heavy-duty machines designed for demanding workshop, construction, and fabrication tasks.',
  },
  {
    icon: LayoutGrid,
    title: 'Multiple Machinery Categories',
    desc: 'Single-source procurement for electric, cordless, pneumatic, and welding equipment.',
  },
  {
    icon: Headset,
    title: 'Customer-Focused Assistance',
    desc: 'Clear guidance to help contractors and workshop owners match the right tool capacity to their job.',
  },
  {
    icon: MessageCircle,
    title: 'Easy Product Enquiries',
    desc: 'Direct WhatsApp and quote request workflows pre-filled with the exact model and part number.',
  },
];

const APPLICATIONS = [
  {
    title: 'Construction',
    desc: 'Core drills, demolition hammers, marble cutters, and concrete mixers.',
    img: SITE_CONFIG.images.appConstruction,
    category: 'Demolition Hammers',
  },
  {
    title: 'Fabrication & Metalworking',
    desc: 'IGBT & ARC welders, cut-off saws, angle grinders, and magnetic drills.',
    img: SITE_CONFIG.images.appFabrication,
    category: 'ARC Welding Machines',
  },
  {
    title: 'Woodworking',
    desc: 'Circular saws, jigsaws, electric planers, routers, and orbital sanders.',
    img: SITE_CONFIG.images.appWoodworking,
    category: 'Circular Saws',
  },
  {
    title: 'Automotive & Engineering Workshops',
    desc: 'Impact wrenches, air compressors, spray guns, and industrial polishers.',
    img: SITE_CONFIG.images.appAutomotive,
    category: 'Air Compressors',
  },
];

const CATEGORY_TABS: ('All' | ProductType)[] = [
  'All',
  'Power Tools',
  'Welding Equipment',
  'Air & Lifting',
  'Accessories',
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryType, setActiveCategoryType] = useState<'All' | ProductType>('All');
  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const visibleCategories =
    activeCategoryType === 'All'
      ? CATEGORIES
      : CATEGORIES.filter((cat) => cat.type === activeCategoryType);
  const featuredBlogs = BLOG_ARTICLES.slice(0, 3);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onNavigate({ page: 'products', query: searchQuery.trim() });
  };

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, next: RouteState) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(next);
  };

  return (
    <main className="flex-1">
      {/* A. Hero Section */}
      <section className="relative bg-light-inverse-surface text-light-inverse-on-surface overflow-hidden">
        <ResilientImage
          src={SITE_CONFIG.images.heroWorkshop}
          alt="Industrial metalworking workshop equipped with welding machines and power tools"
          width={1600}
          height={900}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#081425]/85 via-[#081425]/55 to-[#081425]/25"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 py-20 lg:py-28">
          <div className="max-w-3xl flex flex-col gap-6">
            <div className="inline-flex items-center self-start px-3 py-1.5 rounded-sm bg-light-primary-container text-light-on-primary-container">
              <span className="font-label text-label-sm tracking-wider">
                {SITE_CONFIG.heroKicker}
              </span>
            </div>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-inverse-on-surface text-balance uppercase">
              {SITE_CONFIG.heroTitle}
            </h1>
            <p className="font-body text-body-lg text-light-inverse-on-surface/90 max-w-2xl text-pretty">
              {SITE_CONFIG.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="/products"
                onClick={(e) => handleNavClick(e, { page: 'products' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={(e) => handleNavClick(e, { page: 'contact' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:bg-light-secondary-container transition-colors whitespace-nowrap"
              >
                <span>Get a Quote</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Search Strip */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-6">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <form
            onSubmit={handleSearch}
            className="flex flex-col md:flex-row items-stretch md:items-center gap-3"
          >
            <div className="relative flex-1">
              <Search
                className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by product name, model number (e.g. ID DW8-100), or part no. (e.g. 26809)..."
                aria-label="Search product catalogue"
                className="w-full pl-11 pr-4 py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors shrink-0 whitespace-nowrap cursor-pointer"
            >
              Search Catalogue
            </button>
          </form>
        </div>
      </section>

      {/* B. Complete Product Categories (All Separated Machine Sections) */}
      <section className="py-16 bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-light-outline-variant pb-5">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm text-light-secondary tracking-wider">
                Complete Equipment Range · {CATEGORIES.length} Categories · {PRODUCTS.length} Models
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                Product Categories
              </h2>
            </div>
            <a
              href="/products"
              onClick={(e) => handleNavClick(e, { page: 'products' })}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline self-start md:self-auto"
            >
              <span>Browse All {PRODUCTS.length} Models</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filter categories by equipment group"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategoryType === tab;
              const tabCount =
                tab === 'All'
                  ? CATEGORIES.length
                  : CATEGORIES.filter((cat) => cat.type === tab).length;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategoryType(tab)}
                  className={`px-4 py-2 rounded font-label text-label-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  {tab} ({tabCount})
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {visibleCategories.map((category) => (
              <CategoryCard
                key={category.name}
                category={category}
                count={CATEGORY_COUNTS[category.name]}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </section>

      {/* C. Featured Products */}
      <section className="py-16 bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm text-light-secondary tracking-wider">
                From the Ideal Power Tools Catalogues
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                Featured Machinery &amp; Power Tools
              </h2>
            </div>
            <a
              href="/products"
              onClick={(e) => handleNavClick(e, { page: 'products' })}
              className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-lg text-light-primary hover:bg-light-surface-container transition-colors self-start whitespace-nowrap"
            >
              View Full Catalogue
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.model}
                product={product}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </section>

      {/* D. Why Choose Us */}
      <section className="py-16 bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-10">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-secondary tracking-wider">
              {SITE_CONFIG.companyName}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Why Choose Us
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              Practical machinery sourcing backed by verified catalogue specifications and direct customer assistance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-3"
                >
                  <Icon className="w-6 h-6 text-light-primary" aria-hidden="true" />
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. Industrial Applications */}
      <section className="py-16 bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-secondary tracking-wider">
              Built for Real Workspaces
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Industrial Applications
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {APPLICATIONS.map((app) => {
              const catSlug = getCategorySlug(app.category);
              return (
                <a
                  key={app.title}
                  href={`/products/${catSlug}`}
                  onClick={(e) =>
                    handleNavClick(e, {
                      page: 'products',
                      category: app.category,
                      categorySlug: catSlug,
                    })
                  }
                  className="group text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col hover:border-light-primary transition-colors"
                >
                  <div className="overflow-hidden h-44 w-full">
                    <ResilientImage
                      src={app.img}
                      alt={`${app.title} equipment and industrial machinery in use`}
                      width={480}
                      height={270}
                      loading="lazy"
                      className="w-full h-44 object-cover transition-transform duration-200 group-hover:scale-105"
                      fallbackLabel={app.title}
                    />
                  </div>
                  <div className="p-4 flex flex-col gap-1">
                    <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                      {app.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">{app.desc}</p>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex items-center gap-3">
              <Factory className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
              <span className="font-headline text-title-md text-light-on-surface">
                Industrial Manufacturing
              </span>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex items-center gap-3">
              <Cog className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
              <span className="font-headline text-title-md text-light-on-surface">
                Engineering Workshops
              </span>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex items-center gap-3">
              <Wrench className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
              <span className="font-headline text-title-md text-light-on-surface">
                Maintenance &amp; Repair
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* F. Brand Showcase */}
      <section id="brands" className="py-16 bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex justify-center">
              <ResilientImage
                src={SITE_CONFIG.images.logo}
                alt="Ideal Welding and Machineries logo"
                width={320}
                height={180}
                loading="lazy"
                className="w-full max-w-xs h-auto object-contain rounded border border-light-outline-variant shadow-sm bg-white p-2"
                fallbackLabel="IDEAL WELDING"
              />
            </div>
            <div className="lg:col-span-8 flex flex-col gap-4">
              <span className="font-label text-label-sm text-light-secondary tracking-wider">
                Shop Overview · Mumbai, India
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                Ideal Welding and Machineries
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                Ideal Welding and Machineries brings together welding machines, power tools, air compressors, and workshop equipment in Mumbai for contractors, fabricators, and industrial buyers across India.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="/about"
                  onClick={(e) => handleNavClick(e, { page: 'about' })}
                  className="px-5 py-2.5 rounded border border-light-outline-variant text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
                >
                  About Us
                </a>
                <a
                  href="/products"
                  onClick={(e) => handleNavClick(e, { page: 'products' })}
                  className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
                >
                  Browse All Products
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G. Catalogue Promotion */}
      <section className="py-14 bg-light-primary text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-primary">
              Explore the Complete Ideal Product Catalogue
            </h2>
            <p className="font-body text-body-lg text-light-inverse-primary">
              Discover our extensive range of power tools, welding equipment and industrial machinery across both official PDF catalogues.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/products"
              onClick={(e) => handleNavClick(e, { page: 'products' })}
              className="px-5 py-3 rounded bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
            >
              Explore Products
            </a>
            <a
              href="/catalogue"
              onClick={(e) => handleNavClick(e, { page: 'catalogue' })}
              className="px-5 py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:bg-light-secondary-container transition-colors whitespace-nowrap"
            >
              Request Catalogue
            </a>
          </div>
        </div>
      </section>

      {/* H. Latest Blogs */}
      <section className="py-16 bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm text-light-secondary tracking-wider">
                Technical Guides
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                Latest Blogs
              </h2>
            </div>
            <a
              href="/blog"
              onClick={(e) => handleNavClick(e, { page: 'blogs' })}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline self-start md:self-auto"
            >
              <span>All {BLOG_ARTICLES.length} Technical Guides</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredBlogs.map((article) => {
              const blogHref = routeToPath({ page: 'blogs', article: article.slug });
              return (
                <article
                  key={article.slug}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <ResilientImage
                      src={article.img}
                      alt={article.imgAlt}
                      width={480}
                      height={270}
                      loading="lazy"
                      className="w-full h-48 object-cover"
                      fallbackLabel={article.category}
                    />
                    <div className="p-5 flex flex-col gap-2">
                      <span className="font-label text-label-sm text-light-secondary">
                        {article.category}
                      </span>
                      <h3 className="font-headline text-title-lg text-light-on-surface">
                        {article.title}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <a
                      href={blogHref}
                      onClick={(e) =>
                        handleNavClick(e, { page: 'blogs', article: article.slug })
                      }
                      className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* H2. Frequently Asked Questions (matches FAQPage JSON-LD schema) */}
      <section className="py-16 bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-secondary tracking-wider">
              Common Questions
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {HOME_FAQS.map((faq) => (
              <article
                key={faq.question}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-2"
              >
                <h3 className="font-headline text-title-md text-light-on-surface">
                  {faq.question}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* I. Final CTA */}
      <section className="py-16 bg-light-surface border-t border-light-outline-variant">
        <div className="max-w-4xl mx-auto px-4 lg:px-6 text-center flex flex-col items-center gap-5">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
            Looking for the Right Machine for Your Work?
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl">
            Our team is here to help you explore the right equipment for your requirements.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="/contact"
              onClick={(e) => handleNavClick(e, { page: 'contact' })}
              className="px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
            >
              Contact Us
            </a>
            <a
              href={buildWhatsAppUrl(
                'Hello Ideal Welding and Machineries, I need help choosing the right machine.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded bg-whatsapp text-on-whatsapp font-label text-label-lg hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
