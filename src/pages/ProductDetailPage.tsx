import { ArrowLeft, CheckCircle2, FileText, MessageCircle } from 'lucide-react';
import { PRODUCTS } from '../data/catalogue';
import { buildWhatsAppUrl } from '../data/siteConfig';
import type { NavigateFn } from '../types';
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

  const waMsg = `Hello Ideal Welding and Machineries, I would like pricing and availability for ${product.name} Model ${product.model} (Part No: ${product.part}).`;

  return (
    <main className="flex-1 bg-light-surface">
      <div className="bg-light-surface-container-low border-b border-light-outline-variant py-4">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-wrap items-center gap-2 text-body-md text-light-on-surface-variant">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'products' })}
            className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-primary hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Products</span>
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'products', category: product.category })}
            className="hover:text-light-primary transition-colors cursor-pointer"
          >
            {product.category}
          </button>
          <span aria-hidden="true">/</span>
          <span className="font-mono text-mono-sm text-light-on-surface">{product.model}</span>
        </div>
      </div>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Image Module */}
          <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 flex items-center justify-center min-h-[340px]">
            <ResilientImage
              src={product.img}
              alt={`${product.name} ${product.model}`}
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
              <button
                type="button"
                onClick={() => onNavigate({ page: 'catalogue' })}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded border border-light-outline-variant text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors whitespace-nowrap cursor-pointer"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Catalogue</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Related Models */}
      <section className="py-12 bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-6">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Related Ideal Models
          </h2>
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
