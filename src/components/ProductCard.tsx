import type { MouseEvent } from 'react';
import type { Product } from '../data/catalogue';
import { buildWhatsAppUrl } from '../data/siteConfig';
import type { NavigateFn } from '../types';
import { getProductSlug } from '../utils/routes';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  onNavigate: NavigateFn;
}

export function ProductCard({ product, onNavigate }: ProductCardProps) {
  const slug = getProductSlug(product.model);
  const href = `/product/${slug}`;
  const waMsg = `Hello Ideal Welding and Machineries, I would like to enquire about ${product.name} Model ${product.model} (Part No: ${product.part}).`;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate({ page: 'product-detail', model: product.model, modelSlug: slug });
  };

  return (
    <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-4">
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="font-label text-label-sm text-light-secondary block">
              {product.name}
            </span>
            <h3 className="font-headline text-title-lg text-light-on-surface truncate">
              {product.model}
            </h3>
          </div>
          <span className="font-mono text-mono-sm text-light-primary tabular-nums shrink-0 pt-0.5">
            Part: {product.part}
          </span>
        </div>

        <a
          href={href}
          onClick={handleClick}
          className="h-40 w-full bg-light-surface-container-low rounded flex items-center justify-center p-3 overflow-hidden group"
          aria-label={`View specifications for ${product.name} ${product.model}`}
        >
          <ResilientImage
            src={product.img}
            alt={`${product.name} model ${product.model} for workshop and industrial use`}
            width={240}
            height={160}
            loading="lazy"
            className="max-h-full w-auto object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-105"
            fallbackLabel={product.model}
          />
        </a>

        <div className="flex flex-col gap-1.5 border-t border-light-outline-variant pt-3">
          {product.specs.slice(0, 3).map((spec) => (
            <div key={spec.label} className="flex justify-between gap-2 text-body-md">
              <span className="text-light-on-surface-variant">{spec.label}</span>
              <span className="font-mono text-mono-sm text-light-on-surface tabular-nums text-right">
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <footer className="flex items-center gap-2 pt-1">
        <a
          href={href}
          onClick={handleClick}
          className="flex-1 text-center px-3 py-2 rounded border border-light-outline-variant text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
        >
          View Details
        </a>
        <a
          href={buildWhatsAppUrl(waMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center px-3 py-2 rounded bg-whatsapp text-on-whatsapp font-label text-label-lg hover:opacity-90 transition-opacity whitespace-nowrap"
        >
          WhatsApp
        </a>
      </footer>
    </article>
  );
}
