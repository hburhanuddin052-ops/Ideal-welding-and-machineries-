import type { MouseEvent } from 'react';
import { ArrowLeft, CheckCircle2, FileText, MessageCircle } from 'lucide-react';
import { PRODUCTS } from '../data/catalogue';
import { buildWhatsAppUrl } from '../data/siteConfig';
import type { NavigateFn, RouteState } from '../types';
import { getCategorySlug } from '../utils/routes';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';

interface ProductDetailPageProps {
  model?: string;
  onNavigate: NavigateFn;
}

export function ProductDetailPage({ model, onNavigate }: ProductDetailPageProps) {
  const product = PRODUCTS.find((p) => p.model === model) ?? PRODUCTS[0];
  const related = PRODUCTS.filter(
    (p) => p.model !== product.model && (p.type === product.type || p.featured)
  ).slice(0, 4);

  const categorySlug = getCategorySlug(product.category);
  const waMsg = `Hello Ideal Welding and Machineries, I would like pricing and availability for ${product.name} Model ${product.model} (Part No: ${product.part}).`;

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
        className="bg-light-surface-container-low border-b border-light-outline-variant py-4"
      >
        <ol className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-wrap items-center gap-2 text-body-md text-light-on-surface-variant">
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
          <li>
            <a
              href="/products"
              onClick={(e) => handleNavClick(e, { page: 'products' })}
              className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Products</span>
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <a
              href={`/products/${categorySlug}`}
              onClick={(e) =>
                handleNavClick(e, {
                  page: 'products',
                  category: product.category,
                  categorySlug,
                })
              }
              className="hover:text-light-primary transition-colors"
            >
              {product.category}
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-mono text-mono-sm text-light-on-surface">
            {product.model}
          </li>
        </ol>
      </nav>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Image Module */}
          <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 flex items-center justify-center min-h-[340px]">
            <ResilientImage
              src={product.img}
              alt={`${product.name} model ${product.model} (Part No. ${product.part})`}
              width={420}
              height={320}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="max-h-80 w-auto object-contain mix-blend-multiply"
              fallbackLabel={product.model}
            />
          </div>

          {/* Purchase / Spec Module */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2 border-b border-light-outline-variant pb-5">
              <div className="flex items-center gap-2 text-label-sm font-label text-light-secondary">
                <span>{product.category}</span>
                <span aria-hidden="true" className="text-light-outline">
                  ·
                </span>
                <span className="text-light-on-surface-variant">{product.type}</span>
              </div>
              <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                {product.name} — {product.model}
              </h1>
              <p className="font-mono text-mono-md text-light-primary tabular-nums">
                Part No: {product.part}
              </p>
              <p className="font-body text-body-lg text-light-on-surface-variant pt-1">
                {product.summary}
              </p>
            </div>

            {/* Technical Specifications Table */}
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
              <div className="px-5 py-3 bg-light-surface-container-low border-b border-light-outline-variant">
                <h2 className="font-headline text-title-md text-light-on-surface">
                  Technical Specifications
                </h2>
              </div>
              <dl className="divide-y divide-light-outline-variant">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="px-5 py-3 flex items-center justify-between gap-4 text-body-md"
                  >
                    <dt className="text-light-on-surface-variant">{spec.label}</dt>
                    <dd className="font-mono text-mono-md text-light-on-surface tabular-nums text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Typical Applications */}
            <div className="flex flex-col gap-2.5">
              <h2 className="font-headline text-title-md text-light-on-surface">
                Typical Workshop Applications
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {product.applications.map((app) => (
                  <li
                    key={app}
                    className="flex items-center gap-2 bg-light-surface-container-lowest border border-light-outline-variant rounded p-3 text-body-md text-light-on-surface"
                  >
                    <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-whatsapp text-on-whatsapp font-label text-label-lg hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    page: 'contact',
                    quoteSubject: `${product.name} — Model ${product.model} (Part No: ${product.part})`,
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Request Quote</span>
              </button>
              <a
                href="/catalogue"
                onClick={(e) => handleNavClick(e, { page: 'catalogue' })}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded border border-light-outline-variant text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Catalogue</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related Models */}
      <section className="py-12 bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Related Industrial Models
            </h2>
            <a
              href={`/products/${categorySlug}`}
              onClick={(e) =>
                handleNavClick(e, {
                  page: 'products',
                  category: product.category,
                  categorySlug,
                })
              }
              className="font-label text-label-lg text-light-primary hover:underline"
            >
              View all {product.category} →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {related.map((item) => (
              <ProductCard key={item.model} product={item} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
