'use client';
import { ArrowLeft, ArrowRight, Zap, Award, ShieldCheck, Target, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useNavigate } from '@/lib/router-compat';
import { Mascot } from './Mascot';

interface WhyChooseUsPageProps {
  onBack?: () => void;
  onBookConsultation?: () => void;
}

export default function WhyChooseUsPage({ onBack, onBookConsultation }: WhyChooseUsPageProps) {
  const navigate = useNavigate();
  const { t, getPath } = useLanguage();
  const bb = t.businessBenefits;
  const wc = t.whyChooseUsPage;

  const handleBack = onBack || (() => navigate(getPath('/')));
  const handleConsultation = onBookConsultation || (() => {
    navigate(getPath('/'));
    setTimeout(() => {
      document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  });

  const benefitIcons = [Zap, Award, ShieldCheck, Target, CheckCircle2];

  const differentiators = wc.differentiators;

  return (
    <article className="min-h-screen bg-nordible-bg dark:bg-gray-900 text-gray-900 dark:text-gray-100 pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Top Back Navigation */}
        <div className="flex items-center justify-between border-b border-nordible-border dark:border-gray-800 pb-5">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 hover:text-nordible-blue dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t.founderPage.backToHome}</span>
          </button>

          <span className="text-xs font-mono text-gray-400 dark:text-gray-500">
            Nordible Technologies · {wc.breadcrumbTag}
          </span>
        </div>

        {/* Header Block */}
        <div className="space-y-4 text-left">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-nordible-dark dark:text-white tracking-tight leading-[1.15] font-heading">
            {bb.title}
          </h1>

          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 font-medium leading-relaxed max-w-3xl">
            {wc.subtitle}
          </p>
        </div>

        {/* 5 Core Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {bb.items.map((benefit, index) => {
            const Icon = benefitIcons[index % benefitIcons.length];
            return (
              <div key={index} className="card-premium group relative overflow-hidden flex flex-col justify-between p-8 hover:border-nordible-blue/30 transition-all">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center mb-6 transition-transform group-hover:scale-110">
                    <Icon className="h-7 w-7 text-nordible-blue dark:text-blue-400" />
                  </div>
                  
                  <h3 className="text-2xl font-extrabold text-nordible-dark dark:text-white mb-3 font-heading">
                    {benefit.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed font-medium text-sm sm:text-base">
                    {benefit.description}
                  </p>
                </div>
                
                <div className="text-xl font-extrabold text-nordible-blue dark:text-blue-400 tracking-tight flex items-center font-heading pt-4 border-t border-nordible-border dark:border-gray-800">
                  <span className="mr-2 opacity-50">{' → '}</span>
                  {benefit.metric}
                </div>
              </div>
            );
          })}
        </div>

        {/* Why Nordible Differentiators */}
        <div className="space-y-6 text-left">
          <h2 className="text-xl sm:text-2xl font-extrabold text-nordible-dark dark:text-white font-heading tracking-tight">
            {wc.advantageHeading}
          </h2>

          <div className="grid sm:grid-cols-3 gap-6">
            {differentiators.map((diff, index) => (
              <div key={index} className="card-premium group p-6 flex flex-col hover:border-nordible-blue/30 transition-all">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center mb-4 text-nordible-blue dark:text-blue-400 group-hover:scale-110 transition-transform">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="font-extrabold text-lg text-nordible-dark dark:text-white mb-2 font-heading">
                  {diff.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium leading-relaxed">
                  {diff.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* High-Impact Mascot Strategy Callout */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-900/10 via-blue-800/5 to-transparent border border-nordible-border dark:border-blue-800/40 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 drop-shadow-md">
              <Mascot variant="celebrate" alt="Nordible Mascot Celebration" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-nordible-dark dark:text-white font-heading">
                {wc.calloutTitle}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1 max-w-xl">
                {wc.calloutDesc}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleConsultation}
            className="btn-primary shrink-0 text-xs px-7 py-3.5 shadow-md shadow-blue-500/20"
          >
            <span>{t.nav.getStarted}</span>
            <ArrowRight className="h-4 w-4 ml-1" />
          </button>
        </div>

        {/* Action Controls at Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-nordible-border dark:border-gray-800">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 hover:text-nordible-blue dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t.founderPage.backToHome}</span>
          </button>

          <button
            type="button"
            onClick={handleConsultation}
            className="btn-primary w-full sm:w-auto text-xs px-7 py-3"
          >
            <span>{t.nav.getStarted}</span>
            <ArrowRight className="h-4 w-4 ml-1" />
          </button>
        </div>

      </div>
    </article>
  );
}
