'use client';

import React, { useState } from 'react';
import {
  FileText,
  Download,
  ExternalLink,
  CheckCircle2,
  Mail,
  ArrowRight,
  TrendingUp,
  Clock,
  Cpu,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { contactConfig } from '../config/contact';
import { sendContactEmail } from '../services/emailService';
import { downloadBrochurePdf } from '../lib/downloadBrochure';

export default function BrochurePage() {
  const { language, t } = useLanguage();
  const bp = t.brochurePage;

  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const brochureAsset = contactConfig.brochureAssets[language];
  const downloadUrl = brochureAsset.pdfUrl;
  const downloadFileName = brochureAsset.fileName;
  const webVersionUrl = brochureAsset.webUrl;

  const benefitIcons = [Clock, TrendingUp, Cpu, ShieldCheck];
  const businessBenefits = bp.benefitsItems.map((item, idx) => ({
    icon: benefitIcons[idx % benefitIcons.length],
    ...item,
  }));

  const handleDownloadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setError(bp.emailError);
      return;
    }

    setError(null);
    setIsSubmitting(true);

    const downloaded = await downloadBrochurePdf(downloadUrl, downloadFileName);
    if (!downloaded) {
      setIsSubmitting(false);
      setError(bp.downloadError);
      return;
    }

    try {
      await sendContactEmail({
        fullName: company.trim() || trimmedEmail.split('@')[0],
        email: trimmedEmail,
        phone: '',
        projectType: bp.dispatchProjectType,
        budget: bp.dispatchBudget,
        description: `${bp.dispatchDescriptionPrefix} ${company.trim() || bp.dispatchCompanyFallback}`,
        brochureDownload: true,
        language,
        to: contactConfig.leadTestRecipients,
      });
    } catch (err) {
      console.error('Lead submission failed:', err);
    } finally {
      setIsSubmitted(true);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-nordible-bg dark:bg-gray-950 py-12 sm:py-20 text-nordible-dark dark:text-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/40 border border-blue-200/70 dark:border-blue-800/60 text-nordible-blue dark:text-blue-300 text-xs font-bold font-mono uppercase tracking-wider mb-4">
            <FileText className="h-3.5 w-3.5" />
            <span>{bp.headerBadge}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-nordible-dark dark:text-white font-heading tracking-tight">
            {bp.title}{' '}
            <span className="text-nordible-blue dark:text-blue-400">2026</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {bp.subtitle}
          </p>
        </div>

        {/* Organized 2-Column Layout: Business Benefits Overview + ONE Download Section */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Organized Business Benefits & Brochure Highlights */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 shadow-lg overflow-hidden text-left">
              <div className="h-1.5 bg-gradient-to-r from-nordible-blue via-indigo-600 to-emerald-500" />

              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-nordible-blue dark:text-blue-400">
                    {bp.benefitsBadge}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold font-heading text-nordible-dark dark:text-white">
                    {bp.benefitsHeading}
                  </h2>
                </div>

                {/* 4 Business Benefit Pillars */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {businessBenefits.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-xl bg-slate-50 dark:bg-gray-800/60 border border-slate-200/80 dark:border-gray-700/60 p-4 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <div className="w-8 h-8 rounded-lg bg-blue-100/80 dark:bg-blue-900/40 text-nordible-blue dark:text-blue-400 flex items-center justify-center">
                            <Icon className="h-4 w-4" />
                          </div>
                          <span className="text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded">
                            {item.metric}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold font-heading text-nordible-dark dark:text-white leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Clean 6-Page Structure Preview + Inline Web Preview Link */}
                <div className="pt-4 border-t border-slate-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {bp.includesSummary}
                  </div>
                  <a
                    href={webVersionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-nordible-blue dark:text-blue-400 hover:underline"
                  >
                    <span>{bp.previewInBrowser}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: ONE Unified Download Section */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 p-6 sm:p-8 shadow-xl text-left space-y-5">
              <div className="space-y-1.5">
                <h2 className="text-xl sm:text-2xl font-bold font-heading text-nordible-dark dark:text-white">
                  {bp.formTitle}
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {bp.formSubtitle}
                </p>
              </div>

              {isSubmitted ? (
                <div className="p-5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-3">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-emerald-500 text-white shadow-md">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                    {bp.successTitle}
                  </h3>
                  <p className="text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed">
                    {bp.successSubtitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => downloadBrochurePdf(downloadUrl, downloadFileName)}
                    className="btn-primary w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    <span>{bp.downloadAgain}</span>
                  </button>
                </div>
              ) : (
                <form noValidate onSubmit={handleDownloadSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="brochure-email"
                      className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider"
                    >
                      {bp.emailLabel}
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                      <input
                        id="brochure-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={bp.emailPlaceholder}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-nordible-blue"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="brochure-company"
                      className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider"
                    >
                      {bp.companyLabel}
                    </label>
                    <input
                      id="brochure-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={bp.companyPlaceholder}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-nordible-blue"
                    />
                  </div>

                  {error && (
                    <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full py-4 px-6 rounded-xl font-bold text-sm shadow-lg shadow-blue-500/20 active:scale-98 transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50"
                  >
                    <Download className="h-4 w-4" />
                    <span>
                      {isSubmitting ? bp.submittingBtn : bp.submitBtn}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <p className="text-[11px] text-gray-500 dark:text-gray-400 text-center">
                    {bp.privacyNote}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
