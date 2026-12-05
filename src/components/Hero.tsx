'use client';

import { ArrowRight, Calendar } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { contactConfig } from '../config/contact';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 overflow-hidden bg-nordible-bg dark:bg-gray-900">
      {/* Atmospheric subtle sky glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(56,189,248,0.14),rgba(20,91,255,0.04),transparent)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(14,165,233,0.12),rgba(13,43,117,0.15),transparent)] pointer-events-none"></div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        {/* Static Outcome-First Hero Headline */}
        <h1 className="mb-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-nordible-dark dark:text-white leading-[1.12] tracking-tight font-heading">
          <span className="block">{t.hero.titlePart1.trim()}</span>
          <span className="block mt-2 text-nordible-blue dark:text-blue-400">
            {t.hero.titleHighlight}
          </span>
        </h1>

        <div className="mb-8 w-full max-w-3xl rounded-2xl bg-white/85 dark:bg-gray-800/80 backdrop-blur-sm border border-nordible-border dark:border-gray-700 p-5 sm:p-6 shadow-sm text-left sm:text-center">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-nordible-blue dark:text-blue-400 mb-1.5">
            {t.hero.answerFirstBadge}
          </div>
          <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-200 leading-relaxed font-medium">
            {t.hero.answerFirstSummary}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center w-full sm:w-auto">
          <a
            href={contactConfig.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm px-8 py-4 text-center shadow-lg shadow-blue-500/20 inline-flex items-center justify-center gap-2"
          >
            <Calendar className="h-4 w-4 shrink-0" />
            <span>{t.hero.ctaButton}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
