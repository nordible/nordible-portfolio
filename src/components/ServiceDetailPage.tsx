'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Cpu,
  ExternalLink,
  HelpCircle,
  Layers,
  MailCheck,
  TrendingUp,
  Video,
  Workflow,
  Award,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { translations, type Language } from '../lib/i18n';
import { contactConfig } from '../config/contact';
import { getAllServices, getLocalizedService, getLocalizedServiceProof, getService, ServiceItem } from '../data/services';
import NotFoundPage from './NotFoundPage';

const ICON_MAP: Record<ServiceItem['iconName'], React.ComponentType<{ className?: string }>> = {
  TrendingUp,
  Video,
  Cpu,
  Layers,
  Workflow,
  MailCheck,
};

export default function ServiceDetailPage({ slug, lang }: { slug: string; lang?: Language }) {
  const { language, getPath } = useLanguage();
  const activeLang = lang ?? language;
  const sd = translations[activeLang].serviceDetailPage;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const service = getService(slug);
  if (!service) {
    return <NotFoundPage />;
  }

  const ServiceIcon = ICON_MAP[service.iconName] || Layers;
  const localized = getLocalizedService(service, activeLang);
  const serviceName = localized.name;
  const heroTagline = localized.heroTagline;
  const overviewParagraphs = localized.overview;
  const outcomes = localized.outcomes;
  const deliverables = localized.deliverables;
  const features = localized.features;
  const faqs = localized.faqs;
  const otherServices = getAllServices().filter((s) => s.slug !== service.slug);

  return (
    <main className="min-h-screen bg-nordible-bg dark:bg-gray-900 text-gray-900 dark:text-gray-100 pt-10 sm:pt-14 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Top Breadcrumb */}
        <div className="flex items-center justify-between border-b border-nordible-border dark:border-gray-800 pb-4">
          <Link
            to={`${getPath('/')}#services`}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 hover:text-nordible-blue dark:hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{sd.allServices}</span>
          </Link>

          <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
            Nordible Technologies · {localized.badge}
          </span>
        </div>

        {/* Hero Section */}
        <section className="space-y-6 text-left">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-200/70 dark:border-blue-800 text-nordible-blue dark:text-blue-300 text-xs font-bold font-mono uppercase tracking-wider">
            <ServiceIcon className="h-4 w-4" />
            <span>{localized.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-nordible-dark dark:text-white tracking-tight leading-[1.15] font-heading">
            {serviceName}
          </h1>

          <p className="text-base sm:text-xl text-gray-700 dark:text-gray-200 font-medium leading-relaxed max-w-3xl">
            {heroTagline}
          </p>

          <div
            aria-label={sd.quickAnswerLabel}
            className="rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-nordible-blue/25 dark:border-blue-800/60 p-5 sm:p-6 max-w-3xl text-left"
          >
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-nordible-blue dark:text-blue-400 mb-1.5">
              {sd.quickAnswerLabel}
            </div>
            <p className="text-sm sm:text-base text-nordible-dark dark:text-gray-100 font-medium leading-relaxed">
              {localized.quickAnswer}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={contactConfig.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs sm:text-sm px-7 py-4 shadow-lg shadow-blue-500/20 inline-flex items-center gap-2"
            >
              <Calendar className="h-4 w-4" />
              <span>{sd.bookStrategyCall}</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            {service.externalProductUrl && (
              <a
                href={service.externalProductUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs sm:text-sm px-6 py-4 inline-flex items-center gap-2"
              >
                <span>{sd.visitLivePlatform}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </section>

        {/* Measurable Business Outcomes */}
        <section className="grid sm:grid-cols-3 gap-5 text-left">
          {outcomes.map((item, idx) => (
            <div
              key={idx}
              className="card-premium p-6 rounded-2xl bg-white dark:bg-gray-800/80 border border-nordible-border dark:border-gray-700"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-nordible-blue dark:text-blue-400 font-heading mb-1">
                {item.metric}
              </div>
              <div className="text-sm font-extrabold text-nordible-dark dark:text-white mb-2">
                {item.label}
              </div>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </section>

        {/* Strategic Overview */}
        <section className="rounded-3xl bg-white dark:bg-gray-800/70 border border-nordible-border dark:border-gray-700 p-6 sm:p-8 space-y-4 text-left shadow-sm">
          <h2 className="text-xl sm:text-2xl font-extrabold text-nordible-dark dark:text-white font-heading">
            {localized.overviewQuestion}
          </h2>
          <div className="space-y-3 text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
            {overviewParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </section>

        {/* Deliverables & Capabilities */}
        <section className="grid md:grid-cols-2 gap-6 text-left">
          <div className="card-premium p-6 sm:p-8 space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-nordible-dark dark:text-white font-heading">
              {sd.includedPrefix}{serviceName}{sd.includedSuffix}
            </h2>
            <ul className="space-y-3">
              {deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="h-4 w-4 text-nordible-blue dark:text-blue-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-premium p-6 sm:p-8 space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-nordible-dark dark:text-white font-heading">
              {sd.standardsHeading}
            </h2>
            <ul className="space-y-3">
              {features.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Proven Work & Real Case Studies */}
        <section className="space-y-6 text-left">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-nordible-blue dark:text-blue-400">
              <Award className="h-4 w-4" />
              <span>{sd.trackRecordBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-nordible-dark dark:text-white font-heading">
              {sd.builtPrefix}{serviceName}{sd.builtSuffix}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {service.proofItems.map((proof, idx) => (
              <div
                key={idx}
                className="card-premium p-6 flex flex-col justify-between space-y-4 hover:border-nordible-blue/40 transition-all"
              >
                <div className="space-y-2">
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-nordible-blue dark:text-blue-400">
                    {proof.client}
                  </div>
                  <h3 className="text-lg font-extrabold text-nordible-dark dark:text-white font-heading leading-snug">
                    {getLocalizedServiceProof(proof, activeLang).title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {getLocalizedServiceProof(proof, activeLang).impact}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-nordible-border dark:border-gray-800">
                  {proof.caseStudySlug && (
                    <Link
                      to={getPath(`/blog/${proof.caseStudySlug}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-nordible-blue dark:text-blue-400 hover:underline"
                    >
                      <span>{sd.readCaseStudy}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}

                  {proof.externalUrl && (
                    <a
                      href={proof.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 hover:underline"
                    >
                      <span>{getLocalizedServiceProof(proof, activeLang).externalLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-5 text-left">
          <div className="flex items-center gap-2 text-nordible-dark dark:text-white">
            <HelpCircle className="h-5 w-5 text-nordible-blue" />
            <h2 className="text-xl sm:text-2xl font-extrabold font-heading">
              {sd.faqPrefix}{serviceName}{sd.faqSuffix}
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white dark:bg-gray-800 border border-nordible-border dark:border-gray-700 overflow-hidden"
                >
                  <button
                    id={`service-faq-btn-${idx}`}
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-nordible-dark dark:text-white cursor-pointer"
                    aria-expanded={isOpen}
                    aria-controls={`service-faq-panel-${idx}`}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-gray-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-nordible-blue' : ''
                      }`}
                    />
                  </button>
                  <div
                    id={`service-faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`service-faq-btn-${idx}`}
                    className={`grid transition-all duration-200 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100 visible' : 'grid-rows-[0fr] opacity-0 invisible'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 pb-5 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed border-t border-nordible-border/60 dark:border-gray-700/60 pt-3">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Other Services Navigation */}
        <section className="space-y-4 text-left pt-4 border-t border-nordible-border dark:border-gray-800">
          <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            {sd.exploreOtherServices}
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                to={getPath(`/services/${other.slug}`)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-gray-800 border border-nordible-border dark:border-gray-700 text-xs font-bold text-nordible-dark dark:text-gray-200 hover:border-nordible-blue hover:text-nordible-blue dark:hover:text-blue-400 transition-colors"
              >
                <span>{getLocalizedService(other, activeLang).name}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-3xl p-8 sm:p-10 bg-nordible-dark text-white text-center space-y-4 shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading">
            {sd.readyPrefix}{serviceName}{sd.readySuffix}
          </h2>
          <p className="text-sm text-blue-100/85 max-w-2xl mx-auto">
            {sd.readyDesc}
          </p>
          <div className="pt-2">
            <a
              href={contactConfig.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary bg-white text-nordible-dark hover:bg-blue-50 text-xs sm:text-sm px-8 py-4 inline-flex items-center gap-2 shadow-lg"
            >
              <Calendar className="h-4 w-4" />
              <span>{sd.bookOnCalCom}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
