'use client';

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, ChevronDown, HelpCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations, type Language } from '@/lib/i18n';
import { contactConfig } from '@/config/contact';

export default function FaqPage({ lang }: { lang?: Language }) {
  const { language, getPath } = useLanguage();
  const activeLang = lang ?? language;
  const content = translations[activeLang];
  const isDe = activeLang === 'de';
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-nordible-bg dark:bg-gray-900 text-gray-900 dark:text-gray-100 pt-10 sm:pt-14 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex items-center justify-between border-b border-nordible-border dark:border-gray-800 pb-4">
          <Link
            to={getPath('/')}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 hover:text-nordible-blue dark:hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{isDe ? 'Zurück zur Startseite' : 'Back to Home'}</span>
          </Link>
          <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
            Nordible · {content.homeFaqSection.badge}
          </span>
        </div>

        <header className="text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-blue-50 dark:bg-blue-950/50 text-nordible-blue dark:text-blue-400 border border-nordible-blue/20 dark:border-blue-800/60">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>{content.homeFaqSection.badge}</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-nordible-dark dark:text-white tracking-tight font-heading">
            {content.homeFaqSection.title}
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {content.homeFaqSection.pageSubtitle}
          </p>
        </header>

        <div className="space-y-3">
          {content.homeFaq.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={item.q}
                className="rounded-2xl bg-white dark:bg-gray-800 border border-nordible-border dark:border-gray-700 overflow-hidden transition-colors shadow-sm"
              >
                <button
                  id={`faq-page-btn-${idx}`}
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-page-panel-${idx}`}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-nordible-dark dark:text-white cursor-pointer hover:bg-nordible-bg/50 dark:hover:bg-gray-700/40 transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-gray-500 dark:text-gray-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-nordible-blue dark:text-blue-400' : ''
                    }`}
                  />
                </button>
                <div
                  id={`faq-page-panel-${idx}`}
                  role="region"
                  aria-labelledby={`faq-page-btn-${idx}`}
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 visible' : 'grid-rows-[0fr] opacity-0 invisible'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-5 pt-3 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed border-t border-nordible-border/60 dark:border-gray-700/60">
                      {item.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <section className="rounded-3xl p-8 sm:p-10 bg-nordible-dark text-white text-center space-y-4 shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading">
            {isDe ? 'Noch eine konkrete Frage zu Ihrem Wachstum?' : 'Still have a question about your growth?'}
          </h2>
          <p className="text-sm text-blue-100/85 max-w-xl mx-auto">
            {isDe
              ? 'Sprechen Sie in einem kurzen 20-Minuten-Gespräch direkt über Ihre Ziele und die nächsten messbaren Schritte.'
              : 'Book a quick 20-minute strategy call to discuss your goals and the fastest data-driven path to more qualified leads.'}
          </p>
          <div className="pt-2">
            <a
              href={contactConfig.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary bg-white text-nordible-dark hover:bg-blue-50 text-xs sm:text-sm px-8 py-4 inline-flex items-center gap-2 shadow-lg"
            >
              <Calendar className="h-4 w-4" />
              <span>{content.hero.ctaButton}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
