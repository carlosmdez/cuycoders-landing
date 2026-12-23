type Schema = Record<string, unknown>;

/** Escape script terminators without changing the structured data. */
export function serializeJsonLd(schema: Schema): string {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}

export function breadcrumbSchema(
  trail: { name: string; href: string }[],
  site?: URL,
): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(({ name, href }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: new URL(href, site).href,
    })),
  };
}

interface PricedItem {
  name: string;
  price: number;
  /** Starting price instead of a fixed one. */
  from?: boolean;
  monthly?: boolean;
  annual?: boolean;
}

/** Service with its published prices, which already include taxes. */
export function serviceSchema(
  service: { name: string; type: string; description: string; path: string },
  items: PricedItem[],
  site?: URL,
): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    serviceType: service.type,
    url: new URL(service.path, site).href,
    areaServed: { '@type': 'Country', name: 'México' },
    provider: { '@type': 'Organization', name: 'Cuy Coders', url: site?.href },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: service.name,
      itemListElement: items.map(({ name, price, from, monthly, annual }) => ({
        '@type': 'Offer',
        name,
        priceSpecification: {
          '@type':
            monthly || annual ? 'UnitPriceSpecification' : 'PriceSpecification',
          [from ? 'minPrice' : 'price']: price,
          priceCurrency: 'MXN',
          valueAddedTaxIncluded: true,
          ...(monthly || annual ? { unitCode: annual ? 'ANN' : 'MON' } : {}),
        },
      })),
    },
  };
}
