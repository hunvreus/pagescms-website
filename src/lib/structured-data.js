// schema.org JSON-LD builders. Describe only what the page visibly states:
// no invented ratings, review counts, or prices that differ from /pricing/.
export const origin = 'https://pagescms.org';
export const repository = 'https://github.com/hunvreus/pagescms';

const organizationId = `${origin}/#organization`;

export const organization = () => ({
  '@type': 'Organization',
  '@id': organizationId,
  name: 'Pages CMS',
  url: `${origin}/`,
  logo: `${origin}/assets/apple-touch-icon.png`,
  sameAs: [repository, 'https://discord.com/invite/5UYD7CMZ6H'],
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': `${origin}/#website`,
  name: 'Pages CMS',
  url: `${origin}/`,
  publisher: { '@id': organizationId },
});

// Keep in sync with the plans on src/pages/pricing.astro.
export const softwareApplication = () => ({
  '@type': 'SoftwareApplication',
  '@id': `${origin}/#software`,
  name: 'Pages CMS',
  url: `${origin}/`,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web',
  description: 'An open-source CMS that edits the Markdown, YAML, JSON and TOML files in your GitHub repository. Every save is a Git commit.',
  license: 'https://opensource.org/licenses/MIT',
  codeRepository: repository,
  publisher: { '@id': organizationId },
  offers: [
    { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD', url: `${origin}/pricing/` },
    {
      '@type': 'Offer',
      name: 'Pro',
      price: '29',
      priceCurrency: 'USD',
      url: `${origin}/pricing/`,
      priceSpecification: { '@type': 'UnitPriceSpecification', price: '29', priceCurrency: 'USD', unitText: 'per project per month' },
    },
  ],
});

const plain = (text) => String(text).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/`([^`]+)`/g, '$1').trim();

export const faqPage = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(({ question, answer }) => ({
    '@type': 'Question',
    name: plain(question),
    acceptedAnswer: { '@type': 'Answer', text: plain(answer) },
  })),
});

/** Parse `### Question` + paragraph pairs from a Markdown FAQ. */
export const faqFromMarkdown = (markdown) =>
  [...markdown.matchAll(/^###\s+(.+)\n+([\s\S]+?)(?=\n+###\s|\s*(?![\s\S]))/gm)].map(([, question, answer]) => ({ question, answer: answer.replace(/\s*\n\s*/g, ' ') }));

export const breadcrumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: new URL(path, origin).href })),
});

/** Serialize a list of nodes as one @graph, safe to inline in a <script> tag. */
export const toJsonLd = (nodes) => JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
