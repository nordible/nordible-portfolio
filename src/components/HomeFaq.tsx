'use client';

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, HelpCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations, type Language } from '@/lib/i18n';

export default function HomeFaq({ lang }: { lang?: Language }) {
  const { language, getPath } = useLanguage();
  const activeLang = lang ?? language;
  const content = translations[activeLang];
  const topFaqs = content.homeFaq.slice(0, 3);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="relative py-16 sm:py-20 bg-white dark:bg-gray-900 border-t border-nordible-border dark:border-gray-800 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-blue-50 dark:bg-blue-950/50 text-nordible-blue dark:text-blue-400 border border-nordible-blue/20 dark:border-blue-800/60 mb-4">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>{content.homeFaqSection.badge}</span>
          </span>
          <h2
            id="home-faq-heading"
            className="text-3xl sm:text-4xl font-extrabold text-nordible-dark dark:text-white tracking-tight font-heading"
          >
            {content.homeFaqSection.title}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-3 max-w-2xl mx-auto leading-relaxed">
            {content.homeFaqSection.subtitle}
          </p>
        </div>

        <div className="space-y-3">
          {topFaqs.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={item.q}
                className="rounded-2xl bg-nordible-bg/60 dark:bg-gray-800 border border-nordible-border dark:border-gray-700 overflow-hidden transition-colors"
              >
                <button
                  id={`home-faq-btn-${idx}`}
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`home-faq-panel-${idx}`}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-nordible-dark dark:text-white cursor-pointer hover:bg-white/80 dark:hover:bg-gray-700/40 transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-gray-500 dark:text-gray-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-nordible-blue dark:text-blue-400' : ''
                    }`}
                  />
                </button>
                <div
                  id={`home-faq-panel-${idx}`}
                  role="region"
                  aria-labelledby={`home-faq-btn-${idx}`}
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

        {content.homeFaq.length > 3 && (
          <div className="mt-8 text-center">
            <Link
              to={getPath('/faq')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-nordible-bg dark:bg-gray-800 border border-nordible-border dark:border-gray-700 text-xs sm:text-sm font-bold text-nordible-dark dark:text-white hover:border-nordible-blue hover:text-nordible-blue dark:hover:text-blue-400 transition-colors"
            >
              <span>{content.homeFaqSection.viewAllLabel} ({content.homeFaq.length})</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
