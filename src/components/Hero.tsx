'use client';
import { useEffect, useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { contactConfig } from '../config/contact';

const DISPLAY_DURATION_MS = 5200;
const FADE_DURATION_MS = 1800;

export default function Hero() {
  const { t, getPath } = useLanguage();

  const results = t.hero.resultLinks;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || results.length <= 1) {
      return;
    }

    if (!isFadingOut) {
      const holdTimer = setTimeout(() => {
        setIsFadingOut(true);
      }, DISPLAY_DURATION_MS);
      return () => clearTimeout(holdTimer);
    }

    const switchTimer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % results.length);
      setIsFadingOut(false);
    }, FADE_DURATION_MS);

    return () => clearTimeout(switchTimer);
  }, [activeIndex, isFadingOut, isPaused, results.length]);

  return (
    <section className="relative pt-10 pb-14 lg:pt-16 lg:pb-20 overflow-hidden bg-nordible-bg dark:bg-gray-900">
      {/* Atmospheric subtle sky glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(56,189,248,0.14),rgba(20,91,255,0.04),transparent)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(14,165,233,0.12),rgba(13,43,117,0.15),transparent)] pointer-events-none"></div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        {/* Rotating External-Client Benefit Hero Statement */}
        <div
          className="mb-6 w-full max-w-3xl"
          onMouseEnter={() => {
            setIsPaused(true);
            setIsFadingOut(false);
          }}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => {
            setIsPaused(true);
            setIsFadingOut(false);
          }}
          onBlur={() => setIsPaused(false)}
        >
          <h1 className="grid grid-cols-1 items-center text-3xl sm:text-4xl lg:text-5xl font-extrabold text-nordible-dark dark:text-white leading-[1.18] tracking-tight font-heading">
            {results.map((item, index) => {
              const isActive = index === activeIndex;
              const showText = isActive && !isFadingOut;

              return (
                <Link
                  key={item.slug}
                  to={getPath(`/blog/${item.slug}`)}
                  aria-hidden={!showText}
                  aria-label={`${item.category}: ${item.label}`}
                  title={item.blogTitle}
                  tabIndex={showText ? 0 : -1}
                  className={`group col-start-1 row-start-1 block transition-all duration-[1800ms] ease-in-out motion-reduce:transition-none ${
                    showText
                      ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto z-10'
                      : isActive
                        ? 'opacity-0 -translate-y-2 scale-[0.99] pointer-events-none z-0'
                        : 'opacity-0 translate-y-2 scale-[0.99] pointer-events-none z-0'
                  }`}
                >
                  <span className="block text-xs sm:text-sm font-bold uppercase tracking-widest text-nordible-blue dark:text-blue-400 mb-3">
                    {item.category}
                  </span>
                  <span className="block group-hover:text-nordible-blue dark:group-hover:text-blue-400 transition-colors duration-300">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </h1>
        </div>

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
