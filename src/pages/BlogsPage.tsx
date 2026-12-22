import { useState, useEffect, type MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blogs';
import { PRODUCTS } from '../data/catalogue';
import type { NavigateFn, RouteState } from '../types';
import { getCategoryBySlug } from '../utils/routes';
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

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, next: RouteState) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(next);
  };

  const categories = ['All', ...Array.from(new Set(BLOG_ARTICLES.map((a) => a.category)))];
  const activeArticle = articleSlug
    ? BLOG_ARTICLES.find((a) => a.slug === articleSlug)
    : undefined;

  if (activeArticle) {
    const recommendedProducts = PRODUCTS.filter((p) =>
      activeArticle.recommendedModels.includes(p.model)
    );
    const relatedCategories = activeArticle.relatedCategorySlugs
      .map((slug) => ({ slug, category: getCategoryBySlug(slug) }))
      .filter((item): item is { slug: string; category: NonNullable<typeof item.category> } =>
        Boolean(item.category)
      );

    return (
      <main className="flex-1 bg-light-surface">
        <nav
          aria-label="Breadcrumb"
          className="bg-light-surface-container-low border-b border-light-outline-variant py-4"
        >
          <ol className="max-w-4xl mx-auto px-4 lg:px-6 flex flex-wrap items-center gap-2 text-body-md text-light-on-surface-variant">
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
                href="/blog"
                onClick={(e) => handleNavClick(e, { page: 'blogs' })}
                className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Blog</span>
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="truncate text-light-on-surface font-medium">
              {activeArticle.category}
            </li>
          </ol>
        </nav>

        <article className="py-12 max-w-4xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <header className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-label-sm font-label text-light-on-surface-variant">
              <span className="text-light-secondary">{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={activeArticle.isoDate}>{activeArticle.date}</time>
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
            alt={activeArticle.imgAlt}
            width={960}
            height={540}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="w-full h-72 md:h-96 object-cover rounded-md border border-light-outline-variant"
            fallbackLabel={activeArticle.category}
          />

          <div className="flex flex-col gap-6">
            {activeArticle.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-2.5">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {section.heading}
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant leading-relaxed">
                  {section.body}
                </p>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc pl-6 flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {relatedCategories.length > 0 && (
            <section className="border-t border-light-outline-variant pt-6 flex flex-col gap-3">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Related Equipment Categories
              </h2>
              <div className="flex flex-wrap gap-2">
                {relatedCategories.map(({ slug, category }) => (
                  <a
                    key={slug}
                    href={`/products/${slug}`}
                    onClick={(e) =>
                      handleNavClick(e, {
                        page: 'products',
                        category: category.name,
                        categorySlug: slug,
                      })
                    }
                    className="px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-light-primary font-label text-label-sm hover:border-light-primary transition-colors"
                  >
                    {category.name}
                  </a>
                ))}
              </div>
            </section>
          )}

          {activeArticle.externalRefs && activeArticle.externalRefs.length > 0 && (
            <section className="border-t border-light-outline-variant pt-6 flex flex-col gap-2.5">
              <h2 className="font-headline text-title-md text-light-on-surface">
                Helpful Safety &amp; Technical References
              </h2>
              <ul className="flex flex-col gap-2">
                {activeArticle.externalRefs.map((ref) => (
                  <li key={ref.url}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-body text-body-md text-light-primary hover:underline"
                    >
                      <span>{ref.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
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
      <nav
        aria-label="Breadcrumb"
        className="bg-light-surface-container-low border-b border-light-outline-variant py-3"
      >
        <ol className="max-w-7xl mx-auto px-4 lg:px-6 flex items-center gap-2 text-body-md text-light-on-surface-variant">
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
          <li aria-current="page" className="text-light-on-surface font-medium">
            Blog
          </li>
        </ol>
      </nav>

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
                  alt={article.imgAlt}
                  width={480}
                  height={270}
                  loading="lazy"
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
                <a
                  href={`/blog/${article.slug}`}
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
          ))}
        </div>
      </section>
    </main>
  );
}
