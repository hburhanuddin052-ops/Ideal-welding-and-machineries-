import { useMemo, useState, useEffect, type MouseEvent } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import { CATEGORIES, CATEGORY_COUNTS, PRODUCTS, type ProductType } from '../data/catalogue';
import type { NavigateFn, RouteState } from '../types';
import { getCategorySlug } from '../utils/routes';
import { ProductCard } from '../components/ProductCard';

interface ProductsPageProps {
  route: RouteState;
  onNavigate: NavigateFn;
}

const PRODUCT_TYPES: ('All' | ProductType)[] = [
  'All',
  'Power Tools',
  'Welding Equipment',
  'Air & Lifting',
  'Accessories',
];

export function ProductsPage({ route, onNavigate }: ProductsPageProps) {
  const [searchTerm, setSearchTerm] = useState(route.query ?? '');
  const [selectedType, setSelectedType] = useState<'All' | ProductType>(
    (route.productType as ProductType) || 'All'
  );
  const [selectedCategory, setSelectedCategory] = useState(route.category ?? 'All');

  useEffect(() => {
    setSearchTerm(route.query ?? '');
    setSelectedType((route.productType as ProductType) || 'All');
    setSelectedCategory(route.category ?? 'All');
  }, [route.query, route.productType, route.category]);

  const availableCategories = useMemo(() => {
    if (selectedType === 'All') return CATEGORIES;
    return CATEGORIES.filter((cat) => cat.type === selectedType);
  }, [selectedType]);

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesType = selectedType === 'All' || product.type === selectedType;
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.model.toLowerCase().includes(q) ||
        product.part.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.specs.some((s) => s.value.toLowerCase().includes(q));
      return matchesType && matchesCategory && matchesQuery;
    });
  }, [searchTerm, selectedType, selectedCategory]);

  const handleReset = () => {
    setSearchTerm('');
    setSelectedType('All');
    setSelectedCategory('All');
    onNavigate({ page: 'products' });
  };

  const activeCategoryObj = useMemo(
    () =>
      selectedCategory !== 'All'
        ? CATEGORIES.find((c) => c.name === selectedCategory)
        : undefined,
    [selectedCategory]
  );

  const handleBreadcrumbClick = (event: MouseEvent<HTMLAnchorElement>, next: RouteState) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(next);
  };

  return (
    <main className="flex-1 bg-light-surface">
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="bg-light-surface-container-low border-b border-light-outline-variant py-3"
      >
        <ol className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-wrap items-center gap-2 text-body-md text-light-on-surface-variant">
          <li>
            <a
              href="/"
              onClick={(e) => handleBreadcrumbClick(e, { page: 'home' })}
              className="hover:text-light-primary transition-colors"
            >
              Home
            </a>
          </li>
          <li aria-hidden="true">/</li>
          {selectedCategory !== 'All' ? (
            <>
              <li>
                <a
                  href="/products"
                  onClick={(e) => handleBreadcrumbClick(e, { page: 'products' })}
                  className="hover:text-light-primary transition-colors"
                >
                  Products
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-light-on-surface font-medium">
                {selectedCategory}
              </li>
            </>
          ) : (
            <li aria-current="page" className="text-light-on-surface font-medium">
              Products
            </li>
          )}
        </ol>
      </nav>

      {/* Page Banner */}
      <section className="bg-light-inverse-surface text-light-inverse-on-surface border-b border-dark-outline-variant py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-3">
          <span className="font-label text-label-sm text-light-inverse-primary tracking-wider">
            Ideal Welding and Machineries Catalogue
          </span>
          <h1 className="font-headline text-headline-lg-mobile lg:text-display-lg-mobile text-light-inverse-on-surface">
            {selectedCategory !== 'All'
              ? selectedCategory
              : selectedType !== 'All'
                ? selectedType
                : 'All Machinery & Power Tools'}
          </h1>
          <p className="font-body text-body-lg text-light-inverse-on-surface/80 max-w-2xl">
            {activeCategoryObj
              ? `${activeCategoryObj.desc} Compare technical specifications, model numbers, and part references available in Mumbai.`
              : 'Browse welding machines, industrial machinery, and power tools by category, tool line, model code, or part number.'}
          </p>
        </div>
      </section>

      {/* Filter Toolbar */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-5">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-4">
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            <div className="relative flex-1 max-w-2xl">
              <Search
                className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search model (e.g. ID DW8-100), part no., or category..."
                aria-label="Filter products"
                className="w-full pl-11 pr-4 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <select
                value={selectedCategory}
                onChange={(e) => {
                  const nextCat = e.target.value;
                  setSelectedCategory(nextCat);
                  if (nextCat === 'All') {
                    onNavigate({
                      page: 'products',
                      productType: selectedType === 'All' ? undefined : selectedType,
                      query: searchTerm.trim() || undefined,
                    });
                  } else {
                    onNavigate({
                      page: 'products',
                      category: nextCat,
                      categorySlug: getCategorySlug(nextCat),
                      query: searchTerm.trim() || undefined,
                    });
                  }
                }}
                aria-label="Select product category"
                className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm focus:border-light-primary focus:outline-none"
              >
                <option value="All">All {availableCategories.length} Categories</option>
                {availableCategories.map((cat) => (
                  <option key={cat.name} value={cat.name}>
                    {cat.name} ({CATEGORY_COUNTS[cat.name] ?? 0})
                  </option>
                ))}
              </select>

              {(searchTerm || selectedType !== 'All' || selectedCategory !== 'All') && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm hover:bg-light-surface-container transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {PRODUCT_TYPES.map((type) => {
              const active = selectedType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setSelectedType(type);
                    setSelectedCategory('All');
                    onNavigate({
                      page: 'products',
                      productType: type === 'All' ? undefined : type,
                      query: searchTerm.trim() || undefined,
                    });
                  }}
                  className={`px-3.5 py-1.5 rounded font-label text-label-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  {type}
                </button>
              );
            })}
            <span className="ml-auto text-body-md text-light-on-surface-variant whitespace-nowrap tabular-nums pl-3">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'model' : 'models'}
            </span>
          </div>
        </div>
      </section>

      {/* Catalogue Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          {filteredProducts.length === 0 ? (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-10 text-center flex flex-col items-center gap-4">
              <p className="font-headline text-title-lg text-light-on-surface">
                No matching models found
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                Try clearing your search term or selecting a different category from the {CATEGORIES.length} equipment lines.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.model}
                  product={product}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
