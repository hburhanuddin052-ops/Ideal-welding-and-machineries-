import { ArrowLeft, Search } from 'lucide-react';
import { CATEGORIES } from '../data/catalogue';
import type { NavigateFn } from '../types';
import { getCategorySlug } from '../utils/routes';

interface NotFoundPageProps {
  onNavigate: NavigateFn;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const quickCategories = CATEGORIES.slice(0, 6);

  return (
    <main className="flex-1 bg-light-surface py-20">
      <div className="max-w-3xl mx-auto px-4 lg:px-6 text-center flex flex-col items-center gap-6">
        <span className="font-mono text-mono-md text-light-secondary tracking-wider">
          HTTP 404
        </span>
        <h1 className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface">
          Page Not Found
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-xl">
          The page or product URL you requested does not exist on Ideal Welding and Machineries. Browse our main sections or popular equipment categories below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'home' });
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </a>
          <a
            href="/products"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'products' });
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-light-outline-variant text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>Browse All Products</span>
          </a>
        </div>

        <div className="w-full border-t border-light-outline-variant pt-8 mt-4">
          <h2 className="font-headline text-title-md text-light-on-surface mb-4">
            Popular Equipment Categories
          </h2>
          <div className="flex flex-wrap justify-center gap-2">
            {quickCategories.map((cat) => (
              <a
                key={cat.name}
                href={`/products/${getCategorySlug(cat.name)}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({
                    page: 'products',
                    category: cat.name,
                    categorySlug: getCategorySlug(cat.name),
                  });
                }}
                className="px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm hover:border-light-primary hover:text-light-primary transition-colors"
              >
                {cat.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
