import type { Metadata } from 'next';
import RouteClientWrapper from '@/components/RouteClientWrapper';
import FaqPage from '@/components/FaqPage';
import { translations } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Häufig gestellte Fragen (FAQ) | Nordible Technologies',
  description:
    'Antworten auf die wichtigsten Fragen zu datengetriebener Kundengewinnung, KI-Sichtbarkeit, ROI-Tracking, Preisen und dem Start in 30 Tagen.',
  alternates: {
    canonical: '/faq',
    languages: {
      de: '/faq',
      en: '/en/faq',
    },
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: translations.de.homeFaq.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
        }}
      />
      <RouteClientWrapper>
        <FaqPage />
      </RouteClientWrapper>
    </>
  );
}
