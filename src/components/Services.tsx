'use client';

import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Video,
  Cpu,
  Layers,
  Workflow,
  MailCheck,
  ArrowRight,
  BarChart3,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getAllServices, getLocalizedService, ServiceItem } from '../data/services';

const ICON_MAP: Record<ServiceItem['iconName'], React.ComponentType<{ className?: string }>> = {
  TrendingUp,
  Video,
  Cpu,
  Layers,
  Workflow,
  MailCheck,
};

interface OutcomeCard {
  slug: string;
  badgeEn: string;
  badgeDe: string;
  titleEn: string;
  titleDe: string;
  descEn: string;
  descDe: string;
  ctaEn: string;
  ctaDe: string;
  icon: React.ComponentType<{ className?: string }>;
  accentBg: string;
}

const CORE_OUTCOMES: OutcomeCard[] = [
  {
    slug: 'digital-marketing-seo',
    badgeEn: '01 · High-Intent Discovery',
    badgeDe: '01 · Kaufbereite Sichtbarkeit',
    titleEn: 'Be the #1 Answer When Buyers Search',
    titleDe: 'Die #1-Antwort bei jeder Kaufanfrage',
    descEn:
      'Capture ready-to-buy customers across Google and AI assistants with data-driven positioning, measurable pipeline tracking, and zero guesswork.',
    descDe:
      'Gewinnen Sie kaufbereite Kunden über Google und KI-Assistenten – mit datengetriebener Positionierung und klarem Pipeline-Tracking statt Bauchgefühl.',
    ctaEn: 'See growth proof',
    ctaDe: 'Wachstums-Ergebnisse',
    icon: TrendingUp,
    accentBg: 'bg-blue-600',
  },
  {
    slug: 'videobearbeitung-content',
    badgeEn: '02 · Authority & Conversion',
    badgeDe: '02 · Vertrauen & Abschluss',
    titleEn: 'Turn Attention Into Booked Calls',
    titleDe: 'Aufmerksamkeit in Termine verwandeln',
    descEn:
      'High-converting brand assets and video storytelling engineered to pre-sell decision-makers before they ever step onto a discovery call.',
    descDe:
      'Überzeugende Markenauftritte und Video-Storytelling, die Entscheider bereits vor dem ersten Gespräch von Ihrer Lösung überzeugen.',
    ctaEn: 'See conversion proof',
    ctaDe: 'Conversion-Ergebnisse',
    icon: Video,
    accentBg: 'bg-purple-600',
  },
  {
    slug: 'ki-agenten-automation',
    badgeEn: '03 · Data-Driven Scale',
    badgeDe: '03 · Datengetrieben skalieren',
    titleEn: 'Scale With AI Agents & Custom Apps',
    titleDe: 'Skalieren mit KI-Agenten & Apps',
    descEn:
      'We deploy internal AI agents, custom growth apps, and live analytics dashboards so every campaign compounds predictably and proves ROI.',
    descDe:
      'Wir nutzen eigene KI-Agenten, maßgeschneiderte Growth-Apps und Live-Analysen, damit jede Kampagne messbar skaliert und klaren ROI liefert.',
    ctaEn: 'See AI & app proof',
    ctaDe: 'KI- & App-Ergebnisse',
    icon: Cpu,
    accentBg: 'bg-indigo-600',
  },
];

const CORE_SLUGS = new Set(CORE_OUTCOMES.map((o) => o.slug));

export default function Services() {
  const { t, language, getPath } = useLanguage();
  const isDe = language === 'de';
  const supportingServices = getAllServices().filter((s) => !CORE_SLUGS.has(s.slug));

  return (
    <section
      id="services"
      className="relative py-16 sm:py-20 bg-nordible-section-bg dark:bg-gray-800 scroll-mt-20"
    >
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-200/70 dark:border-blue-800 text-nordible-blue dark:text-blue-300 text-[11px] font-mono font-bold uppercase tracking-wider">
            <BarChart3 className="h-3.5 w-3.5" />
            <span>
              {isDe ? 'Datengetriebenes Wachstumssystem' : 'Data-Driven Growth System'}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-nordible-dark dark:text-white tracking-tight font-heading">
            {t.services.title}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
            {isDe
              ? 'Klare Ergebnisse statt Bauchladen – messbar optimiert auf mehr qualifizierte Kundenanfragen.'
              : 'Clear, scalable outcomes—measured by real pipeline data so you always know what drives revenue.'}
          </p>
        </div>

        {/* Static 3-Column Outcome Grid — All Core Offers Visible at Once */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CORE_OUTCOMES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.slug}
                to={getPath(`/services/${item.slug}`)}
                className="group flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white dark:bg-gray-900 border border-nordible-border dark:border-gray-700 shadow-sm hover:border-nordible-blue/60 hover:shadow-lg transition-all duration-200 text-left"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`${item.accentBg} w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform`}
                    >
                      <Icon className="h-5 w-5 text-white" />
                    </span>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-nordible-blue dark:text-blue-400">
                      {isDe ? item.badgeDe : item.badgeEn}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-nordible-dark dark:text-white font-heading leading-snug group-hover:text-nordible-blue dark:group-hover:text-blue-400 transition-colors">
                    {isDe ? item.titleDe : item.titleEn}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {isDe ? item.descDe : item.descEn}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-nordible-border/70 dark:border-gray-800 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-nordible-blue dark:text-blue-400">
                  <span>{isDe ? item.ctaDe : item.ctaEn}</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Supporting Infrastructure — Compact Static Strip */}
        {supportingServices.length > 0 && (
          <div className="mt-8 pt-6 border-t border-nordible-border/70 dark:border-gray-700/70 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              {isDe ? 'Ergänzend auf Anfrage:' : 'Supporting infrastructure (on request):'}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {supportingServices.map((service) => {
                const Icon = ICON_MAP[service.iconName] || Layers;
                const title = getLocalizedService(service, language).name;
                return (
                  <Link
                    key={service.slug}
                    to={getPath(`/services/${service.slug}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/90 dark:bg-gray-900 border border-nordible-border dark:border-gray-700 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:border-nordible-blue hover:text-nordible-blue dark:hover:text-blue-400 transition-colors"
                  >
                    <Icon className="h-3.5 w-3.5 text-nordible-blue dark:text-blue-400 shrink-0" />
                    <span>{title}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
