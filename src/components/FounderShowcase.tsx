'use client';
import { ArrowRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { contactConfig } from '../config/contact';

export default function FounderShowcase() {
  const { t, getPath } = useLanguage();

  const mottos = t.hero.rotatingTitles || [
    'Solve Bigger Problems',
    'Always talk to customers',
    'Build for the Long Term',
    'Always Have Fun',
    'Think 10 steps ahead',
  ];

  return (
    <section
      aria-labelledby="founder-showcase-heading"
      className="relative py-16 sm:py-20 bg-nordible-bg dark:bg-gray-900 border-t border-nordible-border dark:border-gray-800 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Founder Portrait Showcase */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <Link
              to={getPath('/founder')}
              className="relative w-full max-w-sm flex flex-col items-center select-none group"
              aria-label={`${t.hero.founderName} - ${t.hero.founderRole}`}
            >
              {/* Soft background depth glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-400/20 dark:bg-blue-600/15 blur-3xl rounded-full pointer-events-none" />

              {/* Animated Company Mottos Behind Founder Cutout */}
              <div
                className="absolute inset-x-[-80px] sm:inset-x-[-110px] top-4 bottom-4 z-0 flex flex-col justify-between py-2 overflow-hidden pointer-events-none select-none opacity-45 dark:opacity-35"
                style={{
                  maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
                  WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
                }}
                aria-hidden="true"
              >
                <div className="animate-behind-left whitespace-nowrap flex items-center gap-4 text-[9px] sm:text-[10px] font-bold font-heading tracking-[0.18em] uppercase text-nordible-blue/40 dark:text-blue-300/35">
                  {Array.from({ length: 8 }).map((_, idx) => (
                    <span key={`fs-m1-${idx}`} className="inline-flex items-center gap-4">
                      <span>{mottos[0]}</span>
                      <span className="text-nordible-orange text-[8px] select-none">✦</span>
                    </span>
                  ))}
                </div>

                <div className="animate-behind-right whitespace-nowrap flex items-center gap-4 text-[9px] sm:text-[10px] font-bold font-heading tracking-[0.18em] uppercase text-nordible-dark/30 dark:text-gray-300/25">
                  {Array.from({ length: 8 }).map((_, idx) => (
                    <span key={`fs-m2-${idx}`} className="inline-flex items-center gap-4">
                      <span>{mottos[1]}</span>
                      <span className="text-nordible-blue text-[8px] select-none">✦</span>
                    </span>
                  ))}
                </div>

                <div
                  className="animate-behind-left whitespace-nowrap flex items-center gap-4 text-[9px] sm:text-[10px] font-bold font-heading tracking-[0.18em] uppercase text-nordible-blue/40 dark:text-blue-300/35"
                  style={{ animationDuration: '30s' }}
                >
                  {Array.from({ length: 8 }).map((_, idx) => (
                    <span key={`fs-m3-${idx}`} className="inline-flex items-center gap-4">
                      <span>{mottos[2]}</span>
                      <span className="text-nordible-orange text-[8px] select-none">✦</span>
                    </span>
                  ))}
                </div>

                <div
                  className="animate-behind-right whitespace-nowrap flex items-center gap-4 text-[9px] sm:text-[10px] font-bold font-heading tracking-[0.18em] uppercase text-nordible-dark/30 dark:text-gray-300/25"
                  style={{ animationDuration: '34s' }}
                >
                  {Array.from({ length: 8 }).map((_, idx) => (
                    <span key={`fs-m4-${idx}`} className="inline-flex items-center gap-4">
                      <span>{mottos[3]}</span>
                      <span className="text-nordible-blue text-[8px] select-none">✦</span>
                    </span>
                  ))}
                </div>

                {mottos[4] && (
                  <div
                    className="animate-behind-left whitespace-nowrap flex items-center gap-4 text-[9px] sm:text-[10px] font-bold font-heading tracking-[0.18em] uppercase text-nordible-blue/40 dark:text-blue-300/35"
                    style={{ animationDuration: '38s' }}
                  >
                    {Array.from({ length: 8 }).map((_, idx) => (
                      <span key={`fs-m5-${idx}`} className="inline-flex items-center gap-4">
                        <span>{mottos[4]}</span>
                        <span className="text-nordible-orange text-[8px] select-none">✦</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Cutout Portrait */}
              <div className="relative z-10 flex justify-center select-none">
                <img
                  src="/images/founder-transparent.webp"
                  alt={`${t.hero.founderName} - ${t.hero.founderRole}`}
                  width={780}
                  height={932}
                  className="max-h-[300px] sm:max-h-[350px] lg:max-h-[380px] w-auto object-contain drop-shadow-xl transition-transform duration-300 group-hover:scale-[1.02] select-none"
                  loading="lazy"
                  draggable={false}
                />
              </div>
            </Link>
          </div>

          {/* Direct Founder Narrative & Conversion CTA */}
          <div className="lg:col-span-7 text-left space-y-5">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-nordible-blue/20 dark:border-blue-800/60 text-nordible-blue dark:text-blue-400 text-xs font-mono font-bold uppercase tracking-wider">
              {t.founderPage.badge}
            </span>

            <div>
              <h2
                id="founder-showcase-heading"
                className="text-2xl sm:text-4xl font-extrabold text-nordible-dark dark:text-white tracking-tight font-heading"
              >
                {t.hero.founderName}
              </h2>
              <p className="text-sm font-bold text-nordible-blue dark:text-blue-400 mt-1">
                {t.hero.founderRole} · Nordible Technologies
              </p>
            </div>

            <blockquote className="text-base sm:text-lg font-medium text-nordible-dark dark:text-gray-100 leading-relaxed border-l-4 border-nordible-blue pl-4">
              {t.founderPage.quote}
            </blockquote>

            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              {t.founderPage.introP1}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={contactConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs sm:text-sm px-6 py-3.5 shadow-lg shadow-blue-500/20 inline-flex items-center gap-2"
              >
                <Calendar className="h-4 w-4 shrink-0" />
                <span>{t.hero.ctaButton}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>

              <Link
                to={getPath('/founder')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white dark:bg-gray-800 border border-nordible-border dark:border-gray-700 text-xs sm:text-sm font-bold text-nordible-dark dark:text-white hover:border-nordible-blue dark:hover:border-blue-400 hover:text-nordible-blue transition-colors"
              >
                <span>{t.hero.readFounderStory}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
