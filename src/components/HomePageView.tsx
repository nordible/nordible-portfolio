import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TrustSignals from '@/components/TrustSignals';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import Testimonials from '@/components/Testimonials';
import BlogTeaser from '@/components/BlogTeaser';
import HomeFaq from '@/components/HomeFaq';
import FounderShowcase from '@/components/FounderShowcase';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { translations, type Language } from '@/lib/i18n';

export default function HomePageView({ lang }: { lang: Language }) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: translations[lang].homeFaq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
        }}
      />
      <Header />
      <main>
        <Hero />
        <TrustSignals />
        <Services />
        <Portfolio />
        <Testimonials />
        <BlogTeaser />
        <HomeFaq lang={lang} />
        <FounderShowcase />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
