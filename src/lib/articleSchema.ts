import { contactConfig } from '@/config/contact';
import type { ArticleContent } from '@/data/blogContent';
import type { Language } from '@/lib/i18n';

export function buildArticleSchemaGraph(
  article: ArticleContent,
  lang: Language,
  canonicalPath: string
) {
  const pageUrl = `${contactConfig.websiteUrl}${canonicalPath}`;
  const imageUrl = article.heroImage.src.startsWith('http')
    ? article.heroImage.src
    : `${contactConfig.websiteUrl}${article.heroImage.src}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${pageUrl}#article`,
        inLanguage: lang,
        mainEntityOfPage: pageUrl,
        headline: article.title,
        description: article.tldr.slice(0, 260),
        author: {
          '@type': 'Organization',
          name: contactConfig.company.name,
          url: contactConfig.websiteUrl,
        },
        publisher: {
          '@type': 'Organization',
          name: contactConfig.company.name,
          logo: {
            '@type': 'ImageObject',
            url: `${contactConfig.websiteUrl}/images/logos/nordible-icon.png`,
          },
        },
        image: imageUrl,
        datePublished: '2026-09-16',
        dateModified: '2026-11-28',
        about: [article.badge, 'Nordible Case Study', 'B2B Technology'],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        inLanguage: lang,
        mainEntity: article.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };
}
