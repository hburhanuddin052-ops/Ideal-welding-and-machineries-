import { useEffect } from 'react';
import { BLOG_ARTICLES } from '../data/blogs';
import { CATEGORIES, PRODUCTS } from '../data/catalogue';
import { HOME_FAQS } from '../data/faqs';
import { SITE_CONFIG } from '../data/siteConfig';
import type { RouteState } from '../types';
import { getCategorySlug, getProductSlug } from '../utils/routes';

interface SeoHeadProps {
  route: RouteState;
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel: string, href: string, extraAttrs?: Record<string, string>) {
  const selector = extraAttrs?.hreflang
    ? `link[rel="${rel}"][hreflang="${extraAttrs.hreflang}"]`
    : `link[rel="${rel}"]`;
  let el = document.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (extraAttrs) {
      Object.entries(extraAttrs).forEach(([k, v]) => el!.setAttribute(k, v));
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function getBaseOrigin(): string {
  // Always canonicalize to the primary production origin so deployment preview URLs
  // never compete with or duplicate the main domain in search engines.
  return SITE_CONFIG.siteOrigin;
}

function buildSeoPayload(route: RouteState) {
  const origin = getBaseOrigin();
  const categoryCount = CATEGORIES.length;
  const productCount = PRODUCTS.length;

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.companyName,
    url: origin,
    logo: `${origin}${SITE_CONFIG.images.logoOg}`,
    email: SITE_CONFIG.emailDisplay,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE_CONFIG.city,
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    description: `Ideal Welding and Machineries offers ${productCount} welding machines, industrial machinery, air compressors, and power tools across ${categoryCount} categories in Mumbai, India.`,
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_CONFIG.companyName,
    url: origin,
    image: `${origin}${SITE_CONFIG.images.ogCover}`,
    logo: `${origin}${SITE_CONFIG.images.logoOg}`,
    email: SITE_CONFIG.emailDisplay,
    areaServed: {
      '@type': 'City',
      name: SITE_CONFIG.city,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE_CONFIG.city,
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    openingHours: 'Mo-Sa 09:30-19:00',
    description: `Welding machines, power tools, air compressors, and industrial machinery across ${categoryCount} categories in Mumbai, India.`,
  };

  let title = 'Ideal Welding and Machineries | Welding & Power Tools';
  let description = `Explore ${productCount} welding machines, industrial machinery, and power tools across ${categoryCount} categories in Mumbai at Ideal Welding and Machineries. Request a quote today.`;
  let path = '/';
  let ogType = 'website';
  let ogImage = `${origin}${SITE_CONFIG.images.ogCover}`;
  let ogImageAlt =
    'Ideal Welding and Machineries welding equipment and industrial power tools in Mumbai';
  let robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  let schemas: Record<string, unknown>[] = [];

  if (route.page === 'home') {
    path = '/';
    schemas = [
      orgSchema,
      localBusinessSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_CONFIG.companyName,
        url: origin,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${origin}/products?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      },
    ];
  } else if (route.page === 'about') {
    title = 'About Us | Ideal Welding and Machineries';
    description = `Learn about Ideal Welding and Machineries in Mumbai — our ${categoryCount} categories and ${productCount} models of welding machines, power tools, air compressors, and workshop equipment.`;
    path = '/about';
    schemas = [
      orgSchema,
      localBusinessSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'About Us', item: `${origin}/about` },
        ],
      },
    ];
  } else if (route.page === 'catalogue') {
    title = 'PDF Catalogues | Ideal Welding and Machineries';
    description = `View or download both official PDF catalogues covering all ${categoryCount} categories and ${productCount} power tools, drills, grinders, hammers, compressors, and welding machines.`;
    path = '/catalogue';
    schemas = [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Catalogue', item: `${origin}/catalogue` },
        ],
      },
    ];
  } else if (route.page === 'contact') {
    title = 'Contact Us & Quote | Ideal Welding and Machineries';
    description =
      'Request quotes for welding machines, power tools, and industrial machinery from Ideal Welding and Machineries in Mumbai via form or WhatsApp.';
    path = '/contact';
    schemas = [
      localBusinessSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Contact Us', item: `${origin}/contact` },
        ],
      },
    ];
  } else if (route.page === 'products') {
    if (route.category) {
      const cat = CATEGORIES.find((c) => c.name === route.category);
      const slug = getCategorySlug(route.category);
      const catProducts = PRODUCTS.filter((p) => p.category === route.category);
      title = `${route.category} | Ideal Welding and Machineries`;
      description = cat
        ? `Browse ${catProducts.length} ${cat.name.toLowerCase()} models at Ideal Welding and Machineries. ${cat.desc} Compare specs, part numbers, and enquire today.`
        : `Browse ${route.category} models and technical specifications at Ideal Welding and Machineries.`;
      path = `/products/${slug}`;
      if (cat) {
        ogImage = `${origin}${cat.img}`;
        ogImageAlt = `${cat.name} models at Ideal Welding and Machineries`;
      }
      schemas = [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Products', item: `${origin}/products` },
            { '@type': 'ListItem', position: 3, name: route.category, item: `${origin}${path}` },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: `${route.category} — Ideal Welding and Machineries`,
          numberOfItems: catProducts.length,
          itemListElement: catProducts.map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${p.name} ${p.model}`,
            url: `${origin}/product/${getProductSlug(p.model)}`,
          })),
        },
      ];
    } else if (route.productType) {
      const typeProducts = PRODUCTS.filter((p) => p.type === route.productType);
      title = `${route.productType} | Ideal Welding and Machineries`;
      description = `Explore ${typeProducts.length} industrial ${route.productType.toLowerCase()} models including specifications, part numbers, and quick quote enquiries at Ideal Welding and Machineries.`;
      path = '/products';
      schemas = [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Products', item: `${origin}/products` },
          ],
        },
      ];
    } else {
      title = 'Products Catalogue | Ideal Welding and Machineries';
      description = `Search ${productCount} models across ${categoryCount} categories of welding machines, angle grinders, die grinders, drills, hammers, compressors, and saws.`;
      path = '/products';
      schemas = [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Products', item: `${origin}/products` },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'All Machinery & Power Tools — Ideal Welding and Machineries',
          url: `${origin}/products`,
          description: `Complete catalogue of ${productCount} industrial models across ${categoryCount} separated categories.`,
        },
      ];
    }
    if (route.query) {
      robots = 'noindex, follow';
    }
  } else if (route.page === 'product-detail') {
    const product = PRODUCTS.find((p) => p.model === route.model) ?? PRODUCTS[0];
    const slug = getProductSlug(product.model);
    title = `${product.name} ${product.model} | Ideal Welding`;
    description = `${product.name} Model ${product.model} (Part No. ${product.part}). ${product.summary.slice(0, 105)} Enquire now.`;
    path = `/product/${slug}`;
    ogType = 'product';
    ogImage = `${origin}${product.img}`;
    ogImageAlt = `${product.name} ${product.model} (Part No. ${product.part})`;
    schemas = [
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: `${product.name} ${product.model}`,
        sku: product.part,
        mpn: product.model,
        category: product.category,
        description: product.summary,
        image: `${origin}${product.img}`,
        url: `${origin}${path}`,
        additionalProperty: product.specs.map((s) => ({
          '@type': 'PropertyValue',
          name: s.label,
          value: s.value,
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Products', item: `${origin}/products` },
          {
            '@type': 'ListItem',
            position: 3,
            name: product.category,
            item: `${origin}/products/${getCategorySlug(product.category)}`,
          },
          { '@type': 'ListItem', position: 4, name: product.model, item: `${origin}${path}` },
        ],
      },
    ];
  } else if (route.page === 'blogs') {
    if (route.article) {
      const article = BLOG_ARTICLES.find((a) => a.slug === route.article);
      if (article) {
        title = article.seoTitle;
        description = article.metaDescription;
        path = `/blog/${article.slug}`;
        ogType = 'article';
        ogImage = `${origin}${article.img}`;
        ogImageAlt = article.imgAlt;
        schemas = [
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: article.title,
            description: article.metaDescription,
            datePublished: article.isoDate,
            dateModified: article.isoDate,
            image: `${origin}${article.img}`,
            mainEntityOfPage: `${origin}${path}`,
            keywords: [article.primaryKeyword, ...article.secondaryKeywords].join(', '),
            author: {
              '@type': 'Organization',
              name: SITE_CONFIG.companyName,
            },
            publisher: {
              '@type': 'Organization',
              name: SITE_CONFIG.companyName,
              logo: {
                '@type': 'ImageObject',
                url: `${origin}${SITE_CONFIG.images.logoOg}`,
              },
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog` },
              { '@type': 'ListItem', position: 3, name: article.title, item: `${origin}${path}` },
            ],
          },
        ];
      }
    } else {
      title = 'Equipment Guides & Blog | Ideal Welding and Machineries';
      description = `Read ${BLOG_ARTICLES.length} practical guides covering welding machines, angle grinders, electric vs impact drills, IGBT welders, air compressors, safety, and tool care.`;
      path = '/blog';
      schemas = [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog` },
          ],
        },
      ];
    }
  } else if (route.page === 'not-found') {
    title = 'Page Not Found | Ideal Welding and Machineries';
    description =
      'The requested page could not be found. Browse welding machines, power tools, and industrial machinery at Ideal Welding and Machineries.';
    path = window.location.pathname;
    robots = 'noindex, follow';
  }

  return {
    title,
    description,
    canonical: `${origin}${path}`,
    ogType,
    ogImage,
    ogImageAlt,
    robots,
    schemas,
  };
}

export function SeoHead({ route }: SeoHeadProps) {
  useEffect(() => {
    const seo = buildSeoPayload(route);
    document.title = seo.title;
    setMeta('name', 'description', seo.description);
    setMeta('name', 'robots', seo.robots);
    setMeta('name', 'googlebot', seo.robots);
    setLink('canonical', seo.canonical);
    setLink('alternate', seo.canonical, { hreflang: 'en-IN' });
    setLink('alternate', seo.canonical, { hreflang: 'x-default' });

    setMeta('property', 'og:locale', 'en_IN');
    setMeta('property', 'og:type', seo.ogType);
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    setMeta('property', 'og:url', seo.canonical);
    setMeta('property', 'og:image', seo.ogImage);
    setMeta('property', 'og:image:alt', seo.ogImageAlt);
    setMeta('property', 'og:site_name', SITE_CONFIG.companyName);

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', seo.title);
    setMeta('name', 'twitter:description', seo.description);
    setMeta('name', 'twitter:image', seo.ogImage);
    setMeta('name', 'twitter:image:alt', seo.ogImageAlt);

    // Replace dynamic JSON-LD schemas cleanly
    document
      .querySelectorAll('script[data-dynamic-seo-schema="true"]')
      .forEach((node) => node.remove());

    seo.schemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-dynamic-seo-schema', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [route]);

  return null;
}
