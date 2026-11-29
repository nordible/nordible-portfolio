'use client';
import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  Calendar, 
  Layers, 
  Cpu, 
  TrendingUp, 
  Clock, 
  ShieldCheck, 
  UserCheck,
  ChevronDown,
  Video,
  MailCheck,
  HelpCircle,
  Building2,
  Sparkles
} from 'lucide-react';
import { getCity, getSuburb, getAdjacentSuburbs, City, Suburb } from '../data/locations';
import { useLanguage } from '../contexts/LanguageContext';
import Header from './Header';
import Footer from './Footer';
import NotFoundPage from './NotFoundPage';

const SERVICE_SLUG_MAP: Record<string, string> = {
  tech: 'web-app-entwicklung',
  ai: 'ki-agenten-automation',
  marketing: 'digital-marketing-seo',
  video: 'videobearbeitung-content',
  business: 'business-it-email',
};

export default function LocationLandingPage() {
  const { city: cityParam, suburb: suburbParam } = useParams<{ city: string; suburb?: string }>();
  const { t, getPath } = useLanguage();
  const ll = t.locationLandingPage;
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const cityData: City | undefined = cityParam ? getCity(cityParam) : undefined;
  const suburbData: Suburb | undefined = (cityParam && suburbParam) 
    ? getSuburb(cityParam, suburbParam)?.suburb 
    : undefined;

  // 404 handling if invalid city or invalid suburb requested
  const isInvalid = !cityData || (suburbParam && !suburbData);

  const displayName = suburbData 
    ? `${suburbData.name}, ${cityData?.name}` 
    : cityData?.name || '';

  const locationTitle = suburbData ? suburbData.name : cityData?.name;
  const postalCode = suburbData?.postalCode || (cityData?.slug === 'frankfurt' ? '60311' : '');
  const locationWithZip = postalCode ? `${locationTitle} (${postalCode})` : (locationTitle || '');
  const displayWithZip = postalCode ? `${displayName} (${postalCode})` : displayName;

  // Dynamic SEO meta tags & Page Title
  useEffect(() => {
    if (isInvalid) return;
    const titleText = `${ll.metaTitlePrefix}${locationWithZip}${ll.metaTitleSuffix}`;
    
    document.title = titleText;

    const metaDesc = document.querySelector('meta[name="description"]');
    const descContent = `${ll.metaDescPrefix}${displayWithZip}${ll.metaDescSuffix}`;

    if (metaDesc) {
      metaDesc.setAttribute('content', descContent);
    }
  }, [displayWithZip, locationWithZip, ll, isInvalid]);

  if (isInvalid) {
    return (
      <>
        <Header />
        <NotFoundPage />
        <Footer />
      </>
    );
  }

  const adjacentSuburbs = suburbParam 
    ? getAdjacentSuburbs(cityData.slug, suburbParam, 8)
    : cityData.suburbs.slice(0, 8);

  // Unified routing: Everything channels to the main page's canonical consultation section
  const goToConsultation = () => {
    navigate(getPath('/'));
    setTimeout(() => {
      document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Full Spectrum Services List shown directly in Hero
  const serviceMeta = [
    { id: 'tech', icon: Layers },
    { id: 'ai', icon: Cpu },
    { id: 'marketing', icon: TrendingUp },
    { id: 'video', icon: Video },
    { id: 'business', icon: MailCheck },
  ];
  const allServices = serviceMeta.map((meta, idx) => ({
    ...meta,
    ...ll.servicesList[idx],
  }));

  // Objection-Killing FAQs with Language Transparency
  const faqs = [
    { q: ll.faqLanguageQ, a: ll.faqLanguageA },
    { q: `${ll.faqServicesQPrefix}${locationTitle}${ll.faqServicesQSuffix}`, a: ll.faqServicesA },
    { q: ll.faqIpQ, a: ll.faqIpA },
    { q: ll.faqSpeedQ, a: ll.faqSpeedA },
    { q: ll.faqInPersonQ, a: ll.faqInPersonA },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-nordible-bg dark:bg-gray-900 text-gray-900 dark:text-gray-100 pt-28 pb-20 selection:bg-nordible-blue selection:text-white">
        
        {/* Breadcrumb Navigation - Ergonomic & SEO friendly */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
            <Link to={getPath('/')} className="hover:text-nordible-blue dark:hover:text-blue-400 transition-colors">
              {ll.breadcrumbHome}
            </Link>
            <span>/</span>
            <Link to={getPath('/standorte')} className="hover:text-nordible-blue dark:hover:text-blue-400 transition-colors">
              {ll.breadcrumbAreas}
            </Link>
            <span>/</span>
            <Link to={getPath(`/${cityData.slug}`)} className="hover:text-nordible-blue dark:hover:text-blue-400 transition-colors">
              {cityData.name}
            </Link>
            {suburbData && (
              <>
                <span>/</span>
                <span className="font-semibold text-gray-900 dark:text-white">{suburbData.name}</span>
              </>
            )}
          </nav>
        </div>

        {/* Hero Section: Local Zip Code + Full Service Spectrum */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="bg-gradient-to-br from-white via-white to-blue-50/40 dark:from-gray-800 dark:via-gray-800 dark:to-blue-950/20 border border-nordible-border dark:border-gray-700 rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
            
            {/* Top Local Micro-badge with Exact Zip Code */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-900/50 text-nordible-blue dark:text-blue-300 text-xs font-bold font-heading mb-6">
              <MapPin className="h-3.5 w-3.5 text-nordible-blue dark:text-blue-400" />
              <span>
                {displayName} {postalCode && `· PLZ ${postalCode}`} · {ll.regionBadge}
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight leading-tight text-gray-900 dark:text-white mb-4">
              {ll.heroTitlePrefix}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-nordible-blue to-blue-600 dark:from-blue-400 dark:to-cyan-300">
                {locationWithZip}
              </span>
            </h1>

            {/* Sub-headline: Exactly 1 concise sentence */}
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mb-8 leading-relaxed">
              {ll.heroDescPrefix}{locationWithZip}{ll.heroDescSuffix}
            </p>

            {/* Single Focal Conversion Trigger - Channels directly to main page */}
            <div className="mb-10 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={goToConsultation}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-nordible-blue hover:bg-blue-600 active:scale-[0.98] text-white font-bold text-sm shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
              >
                <Calendar className="h-4 w-4" />
                <span>{ll.inquireBtn}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5 px-2">
                <Clock className="h-3.5 w-3.5 text-nordible-blue" />
                <span>{ll.responsePill}</span>
              </span>
            </div>

            {/* 3 Instant De-risking Proof Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10 pt-6 border-t border-gray-100 dark:border-gray-700/60">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700/60">
                <Clock className="h-5 w-5 text-nordible-blue dark:text-blue-400 flex-shrink-0" />
                <div>
                  <div className="text-xs font-bold text-gray-900 dark:text-white">{ll.stat1Title}</div>
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">{ll.stat1Sub}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700/60">
                <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                <div>
                  <div className="text-xs font-bold text-gray-900 dark:text-white">{ll.stat2Title}</div>
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">{ll.stat2Sub}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700/60">
                <UserCheck className="h-5 w-5 text-blue-600 dark:text-cyan-400 flex-shrink-0" />
                <div>
                  <div className="text-xs font-bold text-gray-900 dark:text-white">{ll.stat3Title}</div>
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">{ll.stat3Sub}</div>
                </div>
              </div>
            </div>

            {/* All 5 Services Displayed in the Hero (Zero fluff, visual pills) */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="h-4 w-4 text-nordible-blue dark:text-blue-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                  {ll.servicesOfferedPrefix}{locationTitle}{ll.servicesOfferedSuffix}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {allServices.map((srv) => {
                  const Icon = srv.icon;
                  const serviceSlug = SERVICE_SLUG_MAP[srv.id] || 'web-app-entwicklung';
                  const serviceLink = suburbData 
                    ? getPath(`/${cityData.slug}/${suburbData.slug}/${serviceSlug}`)
                    : getPath(`/${cityData.slug}/${cityData.suburbs[0]?.slug || 'zentrum'}/${serviceSlug}`);

                  return (
                    <div
                      key={srv.id}
                      className="p-4 rounded-2xl bg-white dark:bg-gray-900/70 border border-gray-200/80 dark:border-gray-700/80 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-900/40 text-nordible-blue dark:text-blue-400">
                            <Icon className="h-4 w-4" />
                          </div>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                            {srv.badge}
                          </span>
                        </div>

                        <h3 className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white mb-2">
                          {srv.title}
                        </h3>

                        <ul className="space-y-1">
                          {srv.points.map((p, idx) => (
                            <li key={idx} className="flex items-start gap-1.5 text-[11px] text-gray-600 dark:text-gray-400">
                              <CheckCircle2 className="h-3 w-3 mt-0.5 text-nordible-blue shrink-0" />
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Link
                        to={serviceLink}
                        className="mt-4 pt-2.5 border-t border-gray-100 dark:border-gray-800 text-[11px] font-bold text-nordible-blue dark:text-blue-400 hover:text-blue-600 flex items-center justify-between group cursor-pointer"
                      >
                        <span>{ll.detailsBtn}</span>
                        <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </section>

        {/* Local Credibility Section: Headquartered in Frankfurt am Main */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="bg-white dark:bg-gray-800 border border-nordible-border dark:border-gray-700 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2 max-w-xl">
              <div className="text-xs font-mono uppercase tracking-wider text-nordible-blue dark:text-blue-400 font-bold flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5" />
                <span>{ll.presenceBadge}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                {ll.presenceHeadingPrefix}{locationTitle}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                {ll.presenceDesc}
              </p>
            </div>

            <div className="flex-shrink-0">
              <button
                type="button"
                onClick={goToConsultation}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-nordible-blue hover:bg-blue-600 text-white text-xs font-bold transition-all cursor-pointer shadow-md shadow-blue-500/20"
              >
                <span>{ll.requestMeeting}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* FAQs Section (Hick's Law - Progressive Disclosure to Resolve Objections) */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="mb-6 flex items-center gap-2.5">
            <HelpCircle className="h-5 w-5 text-nordible-blue dark:text-blue-400" />
            <div>
              <h2 className="text-xl sm:text-2xl font-black font-heading text-gray-900 dark:text-white">
                {ll.faqHeading}
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {ll.faqSubtitle}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 border border-nordible-border dark:border-gray-700 rounded-2xl overflow-hidden shadow-sm transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-gray-50/70 dark:hover:bg-gray-700/40 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-nordible-blue dark:text-blue-400 transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 pt-1 text-xs text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-700/60 bg-blue-50/20 dark:bg-gray-900/30">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Single Conversion Funnel Section: Seamless handoff to Main Page's Consultation */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="bg-gradient-to-r from-blue-50/90 via-white to-blue-50/90 dark:from-gray-800 dark:via-gray-800 dark:to-gray-800 border-2 border-nordible-blue/30 dark:border-blue-500/30 rounded-3xl p-6 sm:p-10 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div className="space-y-2 max-w-xl">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-nordible-blue dark:text-blue-400">
                {ll.ctaBadge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black font-heading text-gray-900 dark:text-white">
                {ll.ctaHeadingPrefix}{locationTitle}{ll.ctaHeadingSuffix}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                {ll.ctaDesc}
              </p>
            </div>

            <button
              type="button"
              onClick={goToConsultation}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-nordible-blue hover:bg-blue-600 text-white font-bold text-sm shadow-lg shadow-blue-500/25 active:scale-95 transition-all cursor-pointer shrink-0"
            >
              <Calendar className="h-4 w-4" />
              <span>{ll.ctaBtn}</span>
            </button>
          </div>
        </section>

        {/* Neighboring Suburbs & Regions (Hick's Law navigation pills) */}
        {adjacentSuburbs.length > 0 && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="border-t border-nordible-border dark:border-gray-800 pt-8">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">
                {ll.moreDistrictsPrefix}{cityData.name}{ll.moreDistrictsSuffix}
              </h4>
              <div className="flex flex-wrap gap-2">
                {adjacentSuburbs.map((sub) => (
                  <Link
                    key={sub.slug}
                    to={getPath(`/${cityData.slug}/${sub.slug}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-blue-50 dark:bg-gray-800 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 text-xs font-medium text-gray-700 dark:text-gray-300 hover:text-nordible-blue dark:hover:text-blue-400 transition-colors"
                  >
                    <span>{sub.name}</span>
                    <span className="text-[10px] text-gray-400 font-mono">({sub.postalCode})</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

      </main>
      <Footer />
    </>
  );
}
