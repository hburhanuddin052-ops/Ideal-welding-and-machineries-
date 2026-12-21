import { ArrowRight } from 'lucide-react';
import type { Category } from '../data/catalogue';
import type { NavigateFn } from '../types';
import { ResilientImage } from './ResilientImage';

interface CategoryCardProps {
  category: Category;
  onNavigate: NavigateFn;
}

export function CategoryCard({ category, onNavigate }: CategoryCardProps) {
  return (
    <button
      type="button"
      onClick={() => onNavigate({ page: 'products', category: category.name })}
      className="group text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 shadow-sm hover:border-light-primary hover:shadow-md transition-all flex flex-col justify-between gap-3 cursor-pointer"
    >
      <div className="flex flex-col gap-3 w-full">
        <div className="h-28 bg-light-surface-container-low rounded flex items-center justify-center p-2 overflow-hidden">
          <ResilientImage
            src={category.img}
            alt={category.name}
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
      <span className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary">
        <span>View Products</span>
        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
    </button>
  );
}
