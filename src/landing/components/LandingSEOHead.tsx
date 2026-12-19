import { useEffect } from 'react';

export interface SEOServiceOffer {
  name: string;
  description: string;
  price: string;
  priceCurrency?: string;
}

export interface SEOFaqItem {
  question: string;
  answer: string;
}

interface LandingSEOHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  serviceName: string;
  serviceDescription: string;
  ogImage?: string;
  keywords?: string;
  serviceTypes?: string[];
  offers?: SEOServiceOffer[];
  faqItems?: SEOFaqItem[];
}

const BASE_URL = 'https://www.justiopro.lv';

export default function LandingSEOHead({
  title,
  description,
  canonicalPath,
  serviceName,
  serviceDescription,
  ogImage = '/logo-share/logo_share.png',
  keywords,
  serviceTypes,
  offers,
  faqItems,
}: LandingSEOHeadProps) {
  const canonicalUrl = `${BASE_URL}${canonicalPath}`;
  const shareImageUrl = ogImage.startsWith('http') ? ogImage : `${BASE_URL}${ogImage}`;
  const fullTitle = title.includes('JustioPro') ? title : `${title} | JustioPro`;

  useEffect(() => {
    document.title = fullTitle;
    document.documentElement.lang = 'lv';

    const setMetaTag = (attrName: 'name' | 'property', attrValue: string, content: string) => {
      let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (element) {
        element.setAttribute('content', content);
      } else {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrValue);
        element.setAttribute('content', content);
        document.head.appendChild(element);
      }
    };

    // Indexable SEO tags (never noindex)
    setMetaTag('name', 'description', description);
    if (keywords) {
      setMetaTag('name', 'keywords', keywords);
    }
    setMetaTag(
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    // Open Graph metadata
    setMetaTag('property', 'og:site_name', 'JustioPro');
    setMetaTag('property', 'og:locale', 'lv_LV');
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:image', shareImageUrl);
    setMetaTag('property', 'og:image:secure_url', shareImageUrl);
    setMetaTag('property', 'og:image:alt', fullTitle);

    // Twitter Cards
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:url', canonicalUrl);
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', shareImageUrl);

    // Canonical Link
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (linkCanonical) {
      linkCanonical.setAttribute('href', canonicalUrl);
    } else {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      linkCanonical.setAttribute('href', canonicalUrl);
      document.head.appendChild(linkCanonical);
    }

    // Schema.org JSON-LD (Organization + LegalService + Service + optional FAQPage + BreadcrumbList)
    const organizationSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${BASE_URL}/#organization`,
      name: 'JustioPro',
      legalName: 'Juridisko pakalpojumu sniedzējs Mag.iur. Kaspars Linters',
      url: BASE_URL,
      logo: `${BASE_URL}/logo-share/Logo_new_landing.png`,
      email: 'info@justiopro.lv',
      telephone: '+371 26841758',
      founder: {
        '@type': 'Person',
        name: 'Kaspars Linters',
        honorificPrefix: 'Mag.iur.',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+371 26841758',
        email: 'info@justiopro.lv',
        contactType: 'customer service',
        availableLanguage: ['Latvian', 'Russian', 'English'],
      },
    };

    const legalServiceSchema = {
      '@context': 'https://schema.org',
      '@type': 'LegalService',
      '@id': `${BASE_URL}/#legalservice`,
      name: 'JustioPro',
      legalName: 'Juridisko pakalpojumu sniedzējs Mag.iur. Kaspars Linters',
      url: BASE_URL,
      image: shareImageUrl,
      logo: `${BASE_URL}/logo-share/Logo_new_landing.png`,
      telephone: '+371 26841758',
      email: 'info@justiopro.lv',
      parentOrganization: {
        '@id': `${BASE_URL}/#organization`,
      },
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'LV',
        addressLocality: 'Rīga',
        streetAddress: 'Brīvības iela 85',
        postalCode: 'LV-1001',
      },
      areaServed: {
        '@type': 'Country',
        name: 'Latvija',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '18:00',
        },
      ],
      availableLanguage: ['Latvian', 'Russian', 'English'],
    };

    const serviceSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: serviceName,
      description: serviceDescription,
      url: canonicalUrl,
      provider: {
        '@id': `${BASE_URL}/#legalservice`,
      },
      areaServed: {
        '@type': 'Country',
        name: 'Latvija',
      },
      ...(serviceTypes && serviceTypes.length > 0 ? { serviceType: serviceTypes } : {}),
      ...(offers && offers.length > 0
        ? {
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: `${serviceName} — fiksētās maksas piedāvājums`,
              itemListElement: offers.map((offer) => ({
                '@type': 'Offer',
                name: offer.name,
                description: offer.description,
                priceSpecification: {
                  '@type': 'PriceSpecification',
                  minPrice: offer.price,
                  priceCurrency: offer.priceCurrency || 'EUR',
                },
              })),
            },
          }
        : {}),
    };

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Sākums',
          item: BASE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: serviceName,
          item: canonicalUrl,
        },
      ],
    };

    const jsonLdData: Record<string, unknown>[] = [
      organizationSchema,
      legalServiceSchema,
      serviceSchema,
      breadcrumbSchema,
    ];

    if (faqItems && faqItems.length > 0) {
      jsonLdData.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    }

    let scriptTag = document.getElementById('json-ld-schema') as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'json-ld-schema';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(jsonLdData);
  }, [
    fullTitle,
    description,
    keywords,
    canonicalUrl,
    shareImageUrl,
    serviceName,
    serviceDescription,
    serviceTypes,
    offers,
    faqItems,
  ]);

  return null;
}
