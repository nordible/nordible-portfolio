'use client';
import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  MessageCircle, 
  ArrowRight, 
  MapPin, 
  Navigation, 
  ExternalLink, 
  QrCode, 
  Download
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { contactConfig } from '../config/contact';

export default function Contact() {
  const { t, getPath } = useLanguage();
  const navigate = useNavigate();
  const c = t.contact;
  const ce = t.contactExtra;

  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<NodeJS.Timeout | null>(null);

  const mottos = t.hero.rotatingTitles || [
    'Solve Bigger Problems',
    'Always talk to customers',
    'Build for the Long Term',
    'Always Have Fun',
    'Think 10 steps ahead',
  ];

  const handleFounderClick = () => {
    clickCountRef.current += 1;
    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current);
    }

    if (clickCountRef.current >= 3) {
      clickCountRef.current = 0;
      navigate(getPath('/founder'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      clickTimerRef.current = setTimeout(() => {
        clickCountRef.current = 0;
      }, 1200);
    }
  };

  useEffect(() => {
    return () => {
      if (clickTimerRef.current) {
        clearTimeout(clickTimerRef.current);
      }
    };
  }, []);

  const whatsappUrl = contactConfig.whatsapp.chatUrl;

  return (
    <section id="contact" className="relative py-16 sm:py-20 bg-nordible-section-bg dark:bg-gray-800 overflow-hidden scroll-mt-20">
      <div id="consultation" className="absolute top-0 pointer-events-none scroll-mt-20" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Direct Contact Header + Founder Cutout */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-12">
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/80 dark:bg-blue-900/30 text-nordible-blue dark:text-blue-300 text-xs font-bold font-heading mb-4">
              <Mail className="h-3.5 w-3.5" />
              <span>{ce.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-nordible-dark dark:text-white tracking-tight font-heading">
              <span>{c.title} <span className="text-nordible-blue">{c.titleHighlight}</span></span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-xl mx-auto lg:mx-0">
              {c.subtitle}
            </p>
          </div>

          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div
              className="relative w-full max-w-xs sm:max-w-sm flex flex-col items-center select-none cursor-default group"
              onClick={handleFounderClick}
            >
              {/* Soft background depth glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 bg-blue-400/20 dark:bg-blue-600/15 blur-3xl rounded-full pointer-events-none" />

              {/* Animated Company Mottos Behind Founder Cutout */}
              <div
                className="absolute inset-x-[-60px] sm:inset-x-[-90px] top-4 bottom-4 z-0 flex flex-col justify-between py-2 overflow-hidden pointer-events-none select-none opacity-45 dark:opacity-35"
                style={{
                  maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
                  WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
                }}
                aria-hidden="true"
              >
                <div className="animate-behind-left whitespace-nowrap flex items-center gap-4 text-[9px] sm:text-[10px] font-bold font-heading tracking-[0.18em] uppercase text-nordible-blue/40 dark:text-blue-300/35">
                  {Array.from({ length: 8 }).map((_, idx) => (
                    <span key={`ct-m1-${idx}`} className="inline-flex items-center gap-4">
                      <span>{mottos[0]}</span>
                      <span className="text-nordible-orange text-[8px] select-none">✦</span>
                    </span>
                  ))}
                </div>

                <div className="animate-behind-right whitespace-nowrap flex items-center gap-4 text-[9px] sm:text-[10px] font-bold font-heading tracking-[0.18em] uppercase text-nordible-dark/30 dark:text-gray-300/25">
                  {Array.from({ length: 8 }).map((_, idx) => (
                    <span key={`ct-m2-${idx}`} className="inline-flex items-center gap-4">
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
                    <span key={`ct-m3-${idx}`} className="inline-flex items-center gap-4">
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
                    <span key={`ct-m4-${idx}`} className="inline-flex items-center gap-4">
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
                      <span key={`ct-m5-${idx}`} className="inline-flex items-center gap-4">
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
                  className="max-h-[260px] sm:max-h-[300px] lg:max-h-[340px] w-auto object-contain drop-shadow-xl select-none"
                  loading="lazy"
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Direct Channels: 3-column row */}
        <div className="space-y-4 mb-12">

          <div className="grid sm:grid-cols-3 gap-4 text-left">
            {/* WhatsApp Direct */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-premium p-5 rounded-2xl border border-emerald-500/20 dark:border-emerald-500/30 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md hover:border-emerald-500/50 transition-all flex flex-col justify-between group cursor-pointer"
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20 shrink-0 group-hover:scale-105 transition-transform">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-nordible-dark dark:text-white font-heading">
                    {ce.whatsappTitle}
                  </h4>
                  <div className="text-[11px] text-gray-500 dark:text-gray-400 font-mono">
                    {contactConfig.phone.display}
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-300 mb-2 leading-snug">
                {ce.whatsappDesc}
              </p>
              <div className="flex items-center text-xs font-bold text-emerald-700 dark:text-emerald-400 pt-1">
                <span>{ce.whatsappCta}</span>
                <ArrowRight className="h-3 w-3 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>

            {/* Phone Call */}
            <a
              href={contactConfig.phone.telHref}
              className="card-premium p-5 rounded-2xl border border-blue-500/20 dark:border-blue-500/30 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md hover:border-nordible-blue/50 transition-all flex flex-col justify-between group cursor-pointer"
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-nordible-blue text-white flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-nordible-dark dark:text-white font-heading">
                    {ce.phoneLabel}
                  </h4>
                  <div className="text-[11px] text-gray-500 dark:text-gray-400 font-mono">
                    {contactConfig.phone.display}
                  </div>
                </div>
              </div>
              <div className="flex items-center text-xs font-bold text-nordible-blue dark:text-blue-400 pt-1">
                <span>{ce.callDirectly}</span>
                <ArrowRight className="h-3 w-3 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>

            {/* Email */}
            <a
              href={`mailto:${contactConfig.email.general}?subject=Project%20Inquiry%20-%20Nordible%20Technologies`}
              className="card-premium p-5 rounded-2xl border border-indigo-500/20 dark:border-indigo-500/30 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md hover:border-indigo-500/50 transition-all flex flex-col justify-between group cursor-pointer"
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20 shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-nordible-dark dark:text-white font-heading">
                    E-Mail
                  </h4>
                  <div className="text-[11px] text-gray-500 dark:text-gray-400 font-mono">
                    {contactConfig.email.general}
                  </div>
                </div>
              </div>
              <div className="flex items-center text-xs font-bold text-indigo-600 dark:text-indigo-400 pt-1">
                <span>{ce.sendEmail}</span>
                <ArrowRight className="h-3 w-3 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          </div>

          {/* Digital Business Card / vCard CTA */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-50/80 via-indigo-50/50 to-white dark:from-slate-800/80 dark:via-blue-950/40 dark:to-slate-900 border border-blue-200/60 dark:border-blue-800/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-left shadow-sm">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#145BFF] text-white flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0">
                <QrCode className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white">
                  {ce.vcardTitle}
                </div>
                <div className="text-[11px] sm:text-xs text-gray-600 dark:text-gray-300">
                  {ce.vcardDesc}
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto shrink-0">
              <a
                href={contactConfig.vcardDownloadUrl}
                download="Nordible-Technologies.vcf"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#145BFF] hover:bg-blue-600 text-xs font-bold text-white shadow-md shadow-blue-500/20 active:scale-95 transition-all text-center"
                title={ce.vcardDownloadTitle}
              >
                <Download className="h-3.5 w-3.5" />
                <span>{ce.vcardDownloadBtn}</span>
              </a>

              <a
                href="/card"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-sm active:scale-95 transition-all text-center"
              >
                <span>{ce.vcardViewBtn}</span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Office Location & Interactive Google Map */}
        <div className="card-premium p-6 sm:p-8 rounded-2xl bg-white dark:bg-gray-900 border border-nordible-border dark:border-gray-700 shadow-sm text-left">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Office Info & CTA */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-nordible-blue dark:text-blue-400 text-xs font-bold font-heading">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{ce.officeBadge}</span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-nordible-dark dark:text-white font-heading tracking-tight">
                  {ce.officeTitle}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {ce.officeSubtitle}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-nordible-border/60 dark:border-gray-700/60 space-y-1.5 text-xs">
                <div className="font-bold text-gray-900 dark:text-gray-100">
                  {contactConfig.address.company}
                </div>
                <div className="text-gray-600 dark:text-gray-300">
                  {contactConfig.address.street}
                </div>
                <div className="text-gray-600 dark:text-gray-300">
                  {contactConfig.address.postalCode} {contactConfig.address.city}, {contactConfig.address.country}
                </div>
                {contactConfig.locations[1] && (
                  <div className="pt-2 border-t border-gray-200/60 dark:border-gray-700/60">
                    <div className="font-bold text-gray-900 dark:text-gray-100">
                      {ce.indiaLabel}
                    </div>
                    <a
                      href={contactConfig.locations[1].mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 dark:text-gray-300 hover:text-nordible-blue transition-colors"
                    >
                      {contactConfig.locations[1].formatted}
                    </a>
                  </div>
                )}
                <div className="pt-2 text-[11px] text-gray-500 dark:text-gray-400 border-t border-gray-200/60 dark:border-gray-700/60">
                  {ce.appointmentsNote}
                </div>
              </div>

              <div className="pt-1">
                <a
                  href={contactConfig.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold bg-nordible-blue hover:bg-blue-600 text-white rounded-xl shadow-md shadow-blue-500/20 transition-all cursor-pointer w-full sm:w-auto"
                >
                  <Navigation className="h-4 w-4" />
                  <span>{ce.directionsBtn}</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </a>
              </div>
            </div>

            {/* Embedded Interactive Google Map */}
            <div className="lg:col-span-7 h-64 sm:h-80 w-full rounded-xl overflow-hidden border border-nordible-border dark:border-gray-800 shadow-inner relative bg-gray-100 dark:bg-gray-800">
              <iframe
                title="Nordible Technologies Google Maps Location"
                src={contactConfig.address.embedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
