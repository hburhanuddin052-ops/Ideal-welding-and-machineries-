import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blogs';
import { PRODUCTS } from '../data/catalogue';
import type { NavigateFn } from '../types';
import { ResilientImage } from '../components/ResilientImage';
import { ProductCard } from '../components/ProductCard';

interface BlogsPageProps {
  articleSlug?: string;
  onNavigate: NavigateFn;
}

export function BlogsPage({ articleSlug, onNavigate }: BlogsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    if (articleSlug) setSelectedCategory('All');
  }, [articleSlug]);

  const categories = ['All', ...Array.from(new Set(BLOG_ARTICLES.map((a) => a.category)))];
  const activeArticle = articleSlug
    ? BLOG_ARTICLES.find((a) => a.slug === articleSlug)
    : undefined;

  if (activeArticle) {
    const recommendedProducts = PRODUCTS.filter((p) =>
      activeArticle.recommendedModels.includes(p.model)
    );

    return (
      <main className="flex-1 bg-light-surface">
        <div className="bg-light-surface-container-low border-b border-light-outline-variant py-4">
          <div className="max-w-4xl mx-auto px-4 lg:px-6 flex items-center gap-2 text-body-md text-light-on-surface-variant">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'blogs' })}
              className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-primary hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All Technical Guides</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="truncate">{activeArticle.category}</span>
          </div>
        </div>

        <article className="py-12 max-w-4xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <header className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-label-sm font-label text-light-on-surface-variant">
              <span className="text-light-secondary">{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.date}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>
            <h1 className="font-headline text-headline-lg-mobile lg:text-display-lg-mobile text-light-on-surface text-balance">
              {activeArticle.title}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              {activeArticle.excerpt}
            </p>
          </header>

          <ResilientImage
            src={activeArticle.img}
            alt={activeArticle.title}
            className="w-full h-72 md:h-96 object-cover rounded-md border border-light-outline-variant"
            fallbackLabel={activeArticle.category}
          />

          <div className="flex flex-col gap-6">
            {activeArticle.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-2">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {section.heading}
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant leading-relaxed">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </article>

        {recommendedProducts.length > 0 && (
          <section className="py-12 bg-light-surface-container-low border-t border-light-outline-variant">
            <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-6">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Models Referenced in This Guide
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {recommendedProducts.map((product) => (
                  <ProductCard
                    key={product.model}
                    product={product}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    );
  }

  const visibleArticles =
    selectedCategory === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <main className="flex-1 bg-light-surface">
      <section className="bg-light-inverse-surface text-light-inverse-on-surface border-b border-dark-outline-variant py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-3">
          <span className="font-label text-label-sm text-light-inverse-primary tracking-wider">
            Technical Guides
          </span>
          <h1 className="font-headline text-headline-lg-mobile lg:text-display-lg-mobile text-light-inverse-on-surface">
            Workshop &amp; Equipment Guides
          </h1>
          <p className="font-body text-body-lg text-light-inverse-on-surface/80 max-w-2xl">
            Practical buying guides covering welding machines, angle grinders, rotary hammers, air compressors, and site safety.
          </p>
        </div>
      </section>

      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-4">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleArticles.map((article) => (
            <article
              key={article.slug}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between"
            >
              <div>
                <ResilientImage
                  src={article.img}
                  alt={article.title}
                  className="w-full h-48 object-cover"
                  fallbackLabel={article.category}
                />
                <div className="p-5 flex flex-col gap-2">
                  <div className="flex items-center gap-2 font-label text-label-sm text-light-on-surface-variant">
                    <span className="text-light-secondary">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-headline text-title-lg text-light-on-surface">
                    {article.title}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {article.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'blogs', article: article.slug })}
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline cursor-pointer"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
