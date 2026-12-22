import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Category } from '../data/catalogue';
import type { NavigateFn } from '../types';
import { getCategorySlug } from '../utils/routes';
import { ResilientImage } from './ResilientImage';

interface CategoryCardProps {
  category: Category;
  count?: number;
  onNavigate: NavigateFn;
}

export function CategoryCard({ category, count, onNavigate }: CategoryCardProps) {
  const slug = getCategorySlug(category.name);
  const href = `/products/${slug}`;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate({ page: 'products', category: category.name, categorySlug: slug });
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="group text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 shadow-sm hover:border-light-primary hover:shadow-md transition-all flex flex-col justify-between gap-3"
    >
      <div className="flex flex-col gap-3 w-full">
        <div className="h-28 bg-light-surface-container-low rounded flex items-center justify-center p-2 overflow-hidden">
          <ResilientImage
            src={category.img}
            alt={`${category.name} for industrial and workshop applications`}
            width={220}
            height={112}
            loading="lazy"
            className="max-h-full w-auto object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-105"
            fallbackLabel={category.name}
          />
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
            {category.name}
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant">{category.desc}</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 pt-1">
        <span className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary">
          <span>View Models</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
        {typeof count === 'number' && (
          <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
            {count} {count === 1 ? 'model' : 'models'}
          </span>
        )}
      </div>
    </a>
  );
}
