import { contactConfig } from '@/config/contact';
import { getLocalizedService, type ServiceItem } from '@/data/services';
import { getLocalizedPath, type Language } from '@/lib/i18n';

export function buildServiceSchemaGraph(service: ServiceItem, lang: Language) {
  const localized = getLocalizedService(service, lang);
  const serviceUrl = `${contactConfig.websiteUrl}${getLocalizedPath(`/services/${service.slug}`, lang)}`;
  const serviceName = localized.name;
  const quickAnswer = localized.quickAnswer;
  const faqs = localized.faqs;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${serviceUrl}#service`,
        name: serviceName,
        serviceType: serviceName,
        description: quickAnswer,
        url: serviceUrl,
        inLanguage: lang,
        provider: {
          '@type': 'ProfessionalService',
          '@id': `${contactConfig.websiteUrl}#organization`,
          name: contactConfig.company.name,
          url: contactConfig.websiteUrl,
        },
        areaServed: 'Frankfurt am Main, Rhein-Main, Deutschland & Worldwide',
      },
      {
        '@type': 'FAQPage',
        '@id': `${serviceUrl}#faq`,
        inLanguage: lang,
        mainEntity: faqs.map((faq) => ({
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
