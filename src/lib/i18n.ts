// TODO: Split translations into separate files per language (e.g. src/lib/locales/de.ts, src/lib/locales/en.ts) instead of one single file.

export const SUPPORTED_LANGUAGES = [
  { code: 'de', label: 'Deutsch', shortLabel: 'DE' },
  { code: 'en', label: 'English', shortLabel: 'EN' }
] as const;

export type Language = typeof SUPPORTED_LANGUAGES[number]['code'];
export const DEFAULT_LANGUAGE: Language = 'de';
export const NON_DEFAULT_LANGUAGES: Language[] = SUPPORTED_LANGUAGES
  .map(l => l.code)
  .filter((code): code is Language => code !== DEFAULT_LANGUAGE);

export function getLocaleFromPath(pathname: string): Language {
  if (NON_DEFAULT_LANGUAGES.length === 0) return DEFAULT_LANGUAGE;
  const match = pathname.match(/^\/([a-z]{2})(?:\/|$)/i);
  if (match) {
    const candidate = match[1].toLowerCase() as Language;
    if (NON_DEFAULT_LANGUAGES.includes(candidate)) {
      return candidate;
    }
  }
  return DEFAULT_LANGUAGE;
}

export function stripLocalePrefix(pathname: string): string {
  if (NON_DEFAULT_LANGUAGES.length === 0) return pathname;
  const prefixRegex = new RegExp(`^\\/(${NON_DEFAULT_LANGUAGES.join('|')})(?:\\/|$)`, 'i');
  const stripped = pathname.replace(prefixRegex, '/');
  return stripped.startsWith('/') ? stripped : `/${stripped}`;
}

export function getLocalizedPath(path: string, language: Language): string {
  const cleanPath = stripLocalePrefix(path);
  if (language === DEFAULT_LANGUAGE) {
    return cleanPath;
  }
  return cleanPath === '/' ? `/${language}` : `/${language}${cleanPath}`;
}

export interface Translations {
  nav: {
    home: string;
    services: string;
    portfolio: string;
    caseStudies: string;
    about: string;
    founderStory: string;
    consultation: string;
    getStarted: string;
    investmentModels: string;
    companyProfile: string;
    whyChooseUs: string;
    freeTools: string;
    freeInvoiceGenerator: string;
    freeBusinessDirectory: string;
    freeQrCodeGenerator: string;
  };
  hero: {
    rotatingTitles: string[];
    titlePart1: string;
    titleHighlight: string;
    capabilities: string;
    resultLinks: Array<{
      metric: string;
      label: string;
      category: string;
      blogTitle: string;
      slug: string;
    }>;
    readCaseStudy: string;
    subtitle: string;
    ctaButton: string;
    founderName: string;
    founderRole: string;
    readFounderStory: string;
    answerFirstBadge: string;
    answerFirstSummary: string;
  };
  trustSignals: {
    badge: string;
    title: string;
    subtitle: string;
    stats: Array<{
      number: string;
      label: string;
      description: string;
    }>;
    partnersLabel: string;
    clientsHeading: string;
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    tagGrowth?: string;
    tagTech?: string;
    visitProduct: string;
    inquireService: string;
    items: Array<{
      title: string;
      description: string;
      features: string[];
      link?: string;
    }>;
  };
  businessBenefits: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
      metric: string;
    }>;
  };
  portfolio: {
    badge: string;
    title: string;
    subtitle: string;
    viewLive: string;
    technologies: string;
    outcome: string;
    keyMetrics: string;
    of: string;
  };
  pricing: {
    badge: string;
    title: string;
    subtitle: string;
    mostPopular: string;
    ctaButton: string;
    teaserText: string;
    exploreModels: string;
    backToHome: string;
    timelineLabel: string;
    includedFeaturesLabel: string;
    customScopeTitle: string;
    customScopeDesc: string;
    tiers: Array<{
      name: string;
      duration: string;
      focus: string;
    }>;
    packages: Array<{
      name: string;
      duration: string;
      badge?: string;
      description: string;
      features: string[];
      popular: boolean;
    }>;
    guarantees: Array<{
      title: string;
      desc: string;
    }>;
  };
  testimonials: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      name: string;
      role: string;
      company: string;
      rating: number;
      text: string;
      avatar?: string;
      language?: string;
    }>;
  };
  process: {
    badge: string;
    title: string;
    subtitle: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  about: {
    badge: string;
    title: string;
    titleHighlight: string;
    desc1: string;
    desc2: string;
    stat1Number: string;
    stat1Label: string;
    stat2Number: string;
    stat2Label: string;
    qualities: Array<{
      title: string;
      description: string;
    }>;
    founderStoryLinkBadge: string;
    founderStoryLinkTitle: string;
    founderStoryLinkDesc: string;
    founderStoryLinkButton: string;
    pageBreadcrumb: string;
    coreValuesHeading: string;
    engineeringPillarsHeading: string;
    engineeringPillarsSubheading: string;
    engineeringPillars: Array<{
      badge: string;
      title: string;
      description: string;
    }>;
  };
  motto: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    items: Array<{
      tag: string;
      title: string;
      description: string;
    }>;
  };
  founderPage: {
    backToHome: string;
    badge: string;
    title: string;
    subtitle: string;
    quote: string;
    quoteAuthor: string;
    quoteRole: string;
    introTitle: string;
    introP1: string;
    introP2: string;
    introP3: string;
    milestonesTitle: string;
    milestonesSubtitle: string;
    milestones: Array<{
      period: string;
      role: string;
      company: string;
      description: string;
      tags: string[];
      highlights?: string[];
    }>;
    valuesTitle: string;
    values: Array<{
      title: string;
      description: string;
    }>;
    ctaHeading: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
  contact: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    methodsTitle: string;
    emailLabel: string;
    phoneLabel: string;
    headquartersLabel: string;
    headquartersValue: string;
    protocolTitle: string;
    protocolText: string;
    fullNameLabel: string;
    emailAddressLabel: string;
    phoneLabelForm: string;
    categoryLabel: string;
    categorySelect: string;
    budgetLabel: string;
    budgetSelect: string;
    briefLabel: string;
    briefPlaceholder: string;
    submitButton: string;
    submittingButton: string;
    privacyNotice: string;
    languageNotice: string;
  };
  footer: {
    tagline: string;
    expertiseTitle: string;
    companyTitle: string;
    founderStory: string;
    founderPortal: string;
    contactUs: string;
    pitchDeck: string;
    legalTitle: string;
    privacy: string;
    terms: string;
    rights: string;
    regionalHub: {
      title: string;
      subtitle: string;
      viewAll: string;
      coreServices: string;
      serviceLinks: Array<{ label: string; path: string }>;
    };
  };
  notFound: {
    badge: string;
    title: string;
    description: string;
    backHome: string;
    exploreServices: string;
    quickLinksTitle: string;
    links: {
      services: string;
      caseStudies: string;
      investmentModels: string;
      portfolio: string;
      contact: string;
      founderStory?: string;
      blog?: string;
    };
  };
  blogTeaser: {
    badge: string;
    exploreAll: string;
  };
  blogPost: {
    fullscreen: string;
    closeFullscreen: string;
    executiveTakeaway: string;
    whatYouSee: string;
    businessBenefit: string;
    exploreLiveWebsite: string;
    clientPracticePartner: string;
    shareArticle: string;
    linkCopied: string;
    copyCode: string;
    codeCopied: string;
    notFoundBadge: string;
    notFoundTitle: string;
    notFoundDesc: string;
    notFoundBackBtn: string;
  };
  homeFaqSection: {
    badge: string;
    title: string;
    subtitle: string;
    pageSubtitle: string;
    viewAllLabel: string;
  };
  homeFaq: Array<{ q: string; a: string }>;
  headerExtra: {
    whatsappMessage: string;
    brochureTitle: string;
    aboutSectionLabel: string;
    quickActionsLabel: string;
    callLabel: string;
    callShort: string;
    whatsappAiDesc: string;
    whatsappAiCta: string;
    aiChatShort: string;
    emailLabel: string;
    bookLabel: string;
    bookTooltip: string;
    bookShort: string;
    switchTargetCode: string;
  };
  floatingCta: {
    whatsappMessage: string;
    callDirect: string;
    callShort: string;
    callTitlePrefix: string;
    aiChatShort: string;
    whatsappAiDesc: string;
    whatsappAiCta: string;
    sendEmail: string;
    bookLabel: string;
    bookTooltip: string;
    bookShort: string;
  };
  footerExtra: {
    bannerBadge: string;
    bannerTitle: string;
    bannerDesc: string;
    bannerCta: string;
    mapsGermanyTitle: string;
    mapsIndiaTitle: string;
    vcardLink: string;
    expertiseLinks: {
      webApp: string;
      video: string;
      aiAgents: string;
      marketing: string;
      automation: string;
      portfolio: string;
    };
    toolsHeading: string;
    tools: {
      emailTitle: string;
      qrTitle: string;
      invoiceTitle: string;
      directoryTitle: string;
      nfcTitle: string;
      nfcLabel: string;
    };
    companyLinks: {
      companyProfile: string;
      whyChooseUs: string;
      areasServed: string;
      howWeWork: string;
      brochurePdf: string;
    };
    appointmentsNote: string;
    madeWithPrefix: string;
    madeWithSuffix: string;
  };
  contactExtra: {
    badge: string;
    whatsappTitle: string;
    whatsappDesc: string;
    whatsappCta: string;
    phoneLabel: string;
    callDirectly: string;
    sendEmail: string;
    vcardTitle: string;
    vcardDesc: string;
    vcardDownloadTitle: string;
    vcardDownloadBtn: string;
    vcardViewBtn: string;
    officeBadge: string;
    officeTitle: string;
    officeSubtitle: string;
    indiaLabel: string;
    appointmentsNote: string;
    directionsBtn: string;
  };
  blogPageExtra: {
    allInsights: string;
    noResults: string;
    resetFilters: string;
  };
  blogPostExtra: {
    defaultConsultationTopic: string;
    tldrAria: string;
    tldrBadge: string;
    visitLivePrefix: string;
    visitLiveFallback: string;
    visitLiveAction: string;
    visitLiveCompact: string;
    openSourceOnlyLabel: string;
    officialLinksLabel: string;
    githubRepoLabel: string;
    openLiveProject: string;
  };
  portfolioExtra: {
    readCaseStudy: string;
    exploreAllCaseStudies: string;
  };
  projectDetailPage: {
    backToPortfolio: string;
    copyMarkdownTitle: string;
    markdownCopied: string;
    forAiAgents: string;
    copyLinkTitle: string;
    copied: string;
    share: string;
    clientLabel: string;
    roleLabel: string;
    visitLiveProject: string;
    openSourceRepo: string;
    executiveSummaryHeading: string;
    readFullCaseStudy: string;
    bookStrategyCall: string;
    bottleneckBadge: string;
    challengesHeading: string;
    riskFooter: string;
    interventionBadge: string;
    executionHeading: string;
    outcomeFooter: string;
    techTrustHeading: string;
    ctaHeading: string;
    ctaDesc: string;
    readCaseStudyShort: string;
    bookCallShort: string;
  };
  founderPageExtra: {
    storyTag: string;
  };
  notFoundExtra: {
    pageTitle: string;
    goBackPrev: string;
    linkDescs: {
      services: string;
      investmentModels: string;
      caseStudies: string;
      portfolio: string;
      contact: string;
    };
  };
  whyChooseUsPage: {
    breadcrumbTag: string;
    subtitle: string;
    advantageHeading: string;
    differentiators: Array<{ title: string; desc: string }>;
    calloutTitle: string;
    calloutDesc: string;
  };
  stepQuestionnaire: {
    requiredFieldError: string;
    invalidEmailError: string;
    closeModalAria: string;
    sendError: string;
  };
  questionnaireConfigs: {
    caseStudyChips: {
      restaurant: string[];
      architecture: string[];
      seo: string[];
      default: string[];
    };
    brochure: {
      modalBadge: string;
      title: string;
      subtitle: string;
      emailLabel: string;
      emailPlaceholder: string;
      emailError: string;
      phoneLabel: string;
      companyLabel: string;
      companyPlaceholder: string;
      optionalHelper: string;
      submitLabel: string;
      submittingLabel: string;
      successTitle: string;
      successSubtitle: string;
      fallbackDownloadText: string;
      webVersionText: string;
      closeButtonText: string;
    };
    caseStudy: {
      modalBadge: string;
      headerBadge: string;
      title: string;
      subtitle: string;
      chipsTitle: string;
      projectLabel: string;
      projectPlaceholder: string;
      projectError: string;
      emailLabel: string;
      emailPlaceholder: string;
      emailError: string;
      companyLabel: string;
      companyPlaceholder: string;
      optionalHelper: string;
      submitLabel: string;
      submittingLabel: string;
      trustSignals: [string, string, string];
      successTitle: string;
      successSubtitle: string;
      closeButtonText: string;
      anotherRequestText: string;
    };
    contact: {
      modalBadge: string;
      headerBadge: string;
      title: string;
      subtitle: string;
      chipsTitle: string;
      projectLabel: string;
      projectPlaceholder: string;
      projectError: string;
      emailLabel: string;
      emailPlaceholder: string;
      emailError: string;
      companyLabel: string;
      companyPlaceholder: string;
      optionalHelper: string;
      submitLabel: string;
      submittingLabel: string;
      trustSignals: [string, string, string];
      successTitle: string;
      successSubtitle: string;
      closeButtonText: string;
      anotherRequestText: string;
    };
  };
  brochurePage: {
    headerBadge: string;
    title: string;
    titleYear: string;
    subtitle: string;
    cardBadge: string;
    cardBrand: string;
    cardTitle: string;
    cardDesc: string;
    cardMeta: string;
    cardFree: string;
    insideTitle: string;
    previewWeb: string;
    highlights: Array<{
      key: 'tech' | 'caseStudies' | 'pricing';
      title: string;
      desc: string;
    }>;
    benefitsBadge: string;
    benefitsHeading: string;
    benefitsItems: Array<{ metric: string; title: string; desc: string }>;
    includesSummary: string;
    previewInBrowser: string;
    formTitle: string;
    formSubtitle: string;
    emailError: string;
    downloadError: string;
    dispatchProjectType: string;
    dispatchBudget: string;
    dispatchDescriptionPrefix: string;
    dispatchCompanyFallback: string;
    successTitle: string;
    successSubtitle: string;
    downloadAgain: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    submittingBtn: string;
    submitBtn: string;
    privacyNote: string;
  };
  areasServedPage: {
    badge: string;
    titleMain: string;
    titleHighlight: string;
    subtitle: string;
    searchPlaceholder: string;
    districtsCovered: string;
    primaryHub: string;
    viewFrankfurt: string;
    citiesHeading: string;
    citiesSubtitle: string;
    districtsUnit: string;
    notListedBadge: string;
    dachHeading: string;
    dachDesc: string;
    goToConsultation: string;
  };
  locationLandingPage: {
    metaTitleSuffix: string;
    metaTitlePrefix: string;
    metaDescPrefix: string;
    metaDescSuffix: string;
    breadcrumbHome: string;
    breadcrumbAreas: string;
    regionBadge: string;
    heroTitlePrefix: string;
    heroDescPrefix: string;
    heroDescSuffix: string;
    inquireBtn: string;
    responsePill: string;
    stat1Title: string;
    stat1Sub: string;
    stat2Title: string;
    stat2Sub: string;
    stat3Title: string;
    stat3Sub: string;
    servicesOfferedPrefix: string;
    servicesOfferedSuffix: string;
    detailsBtn: string;
    presenceBadge: string;
    presenceHeadingPrefix: string;
    presenceDesc: string;
    requestMeeting: string;
    faqHeading: string;
    faqSubtitle: string;
    ctaBadge: string;
    ctaHeadingPrefix: string;
    ctaHeadingSuffix: string;
    ctaDesc: string;
    ctaBtn: string;
    moreDistrictsPrefix: string;
    moreDistrictsSuffix: string;
    servicesList: [
      { title: string; badge: string; points: [string, string, string] },
      { title: string; badge: string; points: [string, string, string] },
      { title: string; badge: string; points: [string, string, string] },
      { title: string; badge: string; points: [string, string, string] },
      { title: string; badge: string; points: [string, string, string] },
    ];
    faqLanguageQ: string;
    faqLanguageA: string;
    faqServicesQPrefix: string;
    faqServicesQSuffix: string;
    faqServicesA: string;
    faqIpQ: string;
    faqIpA: string;
    faqSpeedQ: string;
    faqSpeedA: string;
    faqInPersonQ: string;
    faqInPersonA: string;
  };
  serviceDetailPage: {
    allServices: string;
    quickAnswerLabel: string;
    bookStrategyCall: string;
    visitLivePlatform: string;
    includedPrefix: string;
    includedSuffix: string;
    standardsHeading: string;
    trackRecordBadge: string;
    builtPrefix: string;
    builtSuffix: string;
    readCaseStudy: string;
    faqPrefix: string;
    faqSuffix: string;
    exploreOtherServices: string;
    readyPrefix: string;
    readySuffix: string;
    readyDesc: string;
    bookOnCalCom: string;
  };
  serviceLocationLandingPage: {
    metaTitleIn: string;
    metaDescFor: string;
    breadcrumbHome: string;
    breadcrumbAreas: string;
    inquirePrefix: string;
    inquireSuffix: string;
    responsePill: string;
    stat1Title: string;
    stat1Sub: string;
    stat2Title: string;
    stat2Sub: string;
    stat3Title: string;
    stat3Sub: string;
    receivePrefix: string;
    receiveSuffix: string;
    whyChoosePrefix: string;
    whyChooseSuffix: string;
    enterpriseStdPrefix: string;
    presenceBadge: string;
    presenceHeadingPrefix: string;
    presenceDesc: string;
    requestMeeting: string;
    faqHeadingPrefix: string;
    faqSubPrefix: string;
    faqSubSuffix: string;
    ctaBadge: string;
    startProjectPrefix: string;
    startProjectSuffix: string;
    ctaDesc: string;
    ctaBtn: string;
    moreServicesPrefix: string;
    moreServicesSuffix: string;
    adjacentDistrictsSuffix: string;
  };
  qrCodeGeneratorPage: {
    nameEmailRequiredError: string;
    genericError: string;
    heroBadge: string;
    heroTitleBefore: string;
    heroTitleHighlight: string;
    heroTitleAfter: string;
    heroSubtitle: string;
    pillStatic: string;
    pillGdpr: string;
    pillPrintReady: string;
    tabUrl: string;
    tabVcard: string;
    tabWifi: string;
    tabEmail: string;
    tabText: string;
    contentHeading: string;
    contentSubtitle: string;
    targetUrlLabel: string;
    urlTip: string;
    fullNameLabel: string;
    companyLabel: string;
    phoneLabel: string;
    emailAddressLabel: string;
    ssidLabel: string;
    wifiPasswordLabel: string;
    encryptionLabel: string;
    encryptionOpen: string;
    recipientEmailLabel: string;
    subjectLabel: string;
    bodyLabel: string;
    plainTextLabel: string;
    plainTextPlaceholder: string;
    customizeHeading: string;
    fgColorLabel: string;
    pickCustomColorTitle: string;
    errorCorrectionLabel: string;
    eclLow: string;
    eclMedium: string;
    eclQuartile: string;
    eclHigh: string;
    livePreviewActive: string;
    scanTestHint: string;
    downloadSvgBtn: string;
    downloadPngBtn: string;
    freeNoAccountNote: string;
    whyTitle: string;
    whySubtitle: string;
    typicalHeading: string;
    typicalPoints: [string, string, string, string];
    nordibleHeading: string;
    nordiblePoints: [string, string, string, string];
    upsellBadge: string;
    upsellTitle: string;
    upsellDesc: string;
    upsellCta: string;
    upsellDeckBtn: string;
    faqHeading: string;
    faqs: Array<{ q: string; a: string }>;
    modalBadge: string;
    modalTitle: string;
    modalDesc: string;
    modalNameLabel: string;
    modalEmailLabel: string;
    modalPhoneLabel: string;
    modalCompanyLabel: string;
    modalUseCaseLabel: string;
    useCaseOptions: string[];
    submittingBtn: string;
    submitSvgBtn: string;
    modalPrivacyNote: string;
    successTitle: string;
    successDesc: string;
    successUpsellPrompt: string;
    successStrategyCta: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: "Home",
      services: "Services",
      portfolio: "Portfolio",
      caseStudies: "Case Studies",
      about: "About",
      founderStory: "Founder Story",
      consultation: "Consultation",
      getStarted: "Get Started",
      investmentModels: "Investment Models",
      companyProfile: "Company Profile",
      whyChooseUs: "Why Choose Us",
      freeTools: "Tools",
      freeInvoiceGenerator: "Free Invoice Generator",
      freeBusinessDirectory: "Free Business Directory",
      freeQrCodeGenerator: "Free QR Code Generator"
    },
    hero: {
      rotatingTitles: [
        "Solve Bigger Problems",
        "Always talk to customers",
        "Build for the Long Term",
        "Always Have Fun",
        "Think 10 steps ahead"
      ],
      titlePart1: "Win More Customers. ",
      titleHighlight: "Data-Driven Growth That Scales.",
      capabilities: "We turn high-intent buyer searches into booked sales calls through data-driven positioning, conversion-focused content, and internal AI agents & growth apps built to measure and scale your ROI.",
      readCaseStudy: "See how it works",
      resultLinks: [
        {
          metric: "-60% Bottlenecks",
          category: "General Electric Healthcare",
          label: "Slash manual data bottlenecks by 60% and accelerate workflows by 40% with custom software.",
          blogTitle: "View GE Healthcare CareIntellect Case Study",
          slug: "ge-healthcare-careintellect-oncology-case-study"
        },
        {
          metric: "$6B+ Scale",
          category: "NIUM Inc. · Instarem",
          label: "Scale high-volume payment platforms and pass strict PCI-DSS & regulatory audits with zero downtime.",
          blogTitle: "View NIUM / Instarem Fintech Case Study",
          slug: "nium-instarem-fintech-remittance-scale-case-study"
        },
        {
          metric: "-50% Downtime",
          category: "Vantive (Baxter International)",
          label: "Cut on-site field service costs and equipment downtime in half with secure IoT remote diagnostics.",
          blogTitle: "View Vantive / Baxter Remote Service Tool Case Study",
          slug: "vantive-baxter-healthcare-remote-diagnostics-case-study"
        },
        {
          metric: "130K+ Creators",
          category: "The Parent Inc. · TickleMedia",
          label: "Scale automated partner and creator marketing campaigns to 130,000+ partners without extra headcount.",
          blogTitle: "View The Parent Inc. Parents.VIP Case Study",
          slug: "parents-vip-influencer-creator-marketing-platform-case-study"
        },
        {
          metric: "-60% OpEx",
          category: "SmarTek21 · IntelliTek.ai",
          label: "Cut customer service costs by up to 60% with 24/7 AI agents that resolve 90% of inquiries instantly.",
          blogTitle: "View SmarTek21 Conversational AI Case Study",
          slug: "smartbothub-enterprise-conversational-ai-cost-reduction-case-study"
        },
        {
          metric: "40h/wk Saved",
          category: "NextServices · NextAuto",
          label: "Give your team 40+ hours back every week by automating up to 80% of repetitive manual workflows.",
          blogTitle: "View NextServices Workflow Automation Case Study",
          slug: "nextauto-enterprise-workflow-rpa-automation-case-study"
        },
        {
          metric: "+74% Revenue",
          category: "BUNS 069",
          label: "Turn online visitors into higher-value direct orders with 0% cancellations across digital channels.",
          blogTitle: "View BUNS 069 Delivery Growth Case Study",
          slug: "restaurant-delivery-growth-case-study"
        },
        {
          metric: "Google Page 1",
          category: "Shams Consult",
          label: "Reach Google Page 1 fast so high-value clients reach out to you directly without cold outreach.",
          blogTitle: "View Shams Consult B2B SEO Case Study",
          slug: "architecture-firm-seo-case-study"
        },
        {
          metric: "#1 ChatGPT",
          category: "Bombay Studio",
          label: "Get recommended #1 by ChatGPT and pre-qualify high-budget client inquiries automatically.",
          blogTitle: "View Bombay Studio GEO & ChatGPT Case Study",
          slug: "bombay-studio-luxury-interior-architecture-geo-case-study"
        }
      ],
      subtitle: "Your complete technology partner for every stage of business growth—whether you need to launch a new product, modernize legacy systems, or optimize operations.",
      ctaButton: "Schedule Free Consultation",
      founderName: "Kabeer Shah",
      founderRole: "Founder & Head of Client Success",
      readFounderStory: "Read founder's story →",
      answerFirstBadge: "Data-Driven Growth Partner",
      answerFirstSummary: "We help ambitious businesses get discovered first by ready-to-buy customers, turn attention into booked calls, and measure every euro of ROI—backed by data-driven tracking, custom growth apps, and AI agents built to scale."
    },
    trustSignals: {
      badge: "",
      title: "Proven Results Across Industries",
      subtitle: "",
      stats: [
        { number: "10x", label: "Delivery Velocity", description: "AI-native speed & precision" },
        { number: "50+", label: "Solutions Delivered", description: "Across web, mobile & cloud" },
        { number: "1M+", label: "Users Served", description: "Across global platforms" },
        { number: "24h", label: "Response Time", description: "Rapid Direct Sync" },
        { number: "100%", label: "Delivery Rate", description: "On-Time Excellence" },
        { number: "Direct", label: "Founder Lead", description: "No Middlemen" }
      ],
      partnersLabel: "",
      clientsHeading: "Trusted by Industry Leaders & Innovators"
    },
    services: {
      badge: "",
      title: "How We Empower Your Business",
      subtitle: "",
      tagGrowth: "🚀 Grow Your Business: Marketing & Social Media",
      tagTech: "💻 Build Your Product: Tech Solutions & Systems",
      visitProduct: "Visit Product",
      inquireService: "Discuss Solution",
      items: [
        {
          title: "Digital Marketing & Social Media Management",
          description: "We manage your social media channels, create engaging content, and optimize your presence so your business gets discovered by high-intent clients on Google, AI engines, and social platforms.",
          features: ["Social Media Channel Management", "AI Search & Google Visibility (GEO)", "Paid Campaigns & Lead Generation", "Brand Engagement & Growth"]
        },
        {
          title: "Video Editing & Content Production",
          description: "We edit professional videos for social media, marketing campaigns, presentations, and brand communication—clear, engaging, and tailored to your audience.",
          features: ["Short-form Social Videos", "Reels & Promotional Videos", "Subtitles, Captions & Motion Graphics", "Brand-focused Editing"]
        },
        {
          title: "AI Agent Implementation",
          description: "We implement practical AI agents that automate workflows, support teams, connect business tools, and help companies work faster and more efficiently.",
          features: ["Custom AI Agent Workflows", "Business Process Automation", "Tool & API Integrations", "AI Strategy and Deployment"]
        },
        {
          title: "Technology Solutions",
          description: "We design and build custom websites, web tools, and mobile apps tailored to your business needs—fast, reliable, and user-friendly on every device.",
          features: ["Custom Web & Mobile Apps", "Modern Websites & Portals", "Reliable & Scalable Software", "100% Code Ownership"]
        },
        {
          title: "Business Systems & Automation",
          description: "We connect your everyday software tools and automate repetitive tasks, saving your team countless hours and letting your business run smoothly on autopilot.",
          features: ["Workflow & Process Automation", "Tool & System Integrations", "Custom Dashboards & Portals", "Operational Time Savings"]
        },
        {
          title: "Business Email & Setup",
          description: "Get secure, branded company email (you@yourcompany.com) with custom domains, spam protection, and hassle-free setup.",
          features: ["Custom Branded Domains", "Advanced Spam & Security Defense", "Hassle-Free Migration", "24/7 Reliable Support"],
          link: "https://email.nordible.co/"
        }
      ]
    },
    businessBenefits: {
      badge: "",
      title: "Why High-Growth Companies Choose Nordible",
      subtitle: "",
      items: [
        {
          title: "Speedy Results",
          description: "Agile, rapid sprint cycles delivering functional prototypes and working systems in weeks, not months.",
          metric: "2–4 Wks MVP"
        },
        {
          title: "Proven Track Record",
          description: "Delivering high-impact digital platforms, revenue growth, and scalable technology solutions for global brands and growing businesses.",
          metric: "Proven Impact"
        },
        {
          title: "Complete Accountability",
          description: "Direct founder responsibility. No junior handoffs, no middle management—we take full ownership of your deliverables and success.",
          metric: "100% Ownership"
        },
        {
          title: "Results-Driven Focus",
          description: "Every decision is focused on driving customer acquisition, team productivity, and commercial return on investment.",
          metric: "Commercial Impact"
        },
        {
          title: "Reliability & Quality",
          description: "Highest German quality standards, clear communication, and an uncompromised 100% on-time delivery record.",
          metric: "100% On-Time"
        }
      ]
    },
    portfolio: {
      badge: "",
      title: "Client Results & Solutions",
      subtitle: "",
      viewLive: "View Live Project",
      technologies: "Technologies",
      outcome: "Measurable Outcome",
      keyMetrics: "Key Metrics",
      of: "of"
    },
    pricing: {
      badge: "",
      title: "How We Work Together",
      subtitle: "Flexible collaboration models engineered for rapid velocity, complete transparency, and 100% intellectual property ownership.",
      mostPopular: "Most Popular",
      ctaButton: "Select Scope",
      teaserText: "",
      exploreModels: "Explore How We Work Together",
      backToHome: "Back to Overview",
      timelineLabel: "Timeline",
      includedFeaturesLabel: "Included Capabilities:",
      customScopeTitle: "Have a custom project scope?",
      customScopeDesc: "We design custom architectures and flexible engagement frameworks tailored to your specific organizational goals.",
      tiers: [
        {
          name: "Rapid MVP",
          duration: "2-4 Weeks",
          focus: "Rapid Node.js & Next.js prototyping & market validation"
        },
        {
          name: "Production Platform",
          duration: "6-10 Weeks",
          focus: "Nearshore software development with German architecture & dedicated squads"
        },
        {
          name: "Enterprise Architecture",
          duration: "12+ Weeks",
          focus: "Enterprise Node.js microservices, multi-region cloud & compliance"
        }
      ],
      packages: [
        {
          name: "Rapid MVP",
          duration: "2-4 weeks",
          badge: "Fast-Track Launch",
          description: "Rapid development of high-impact prototypes and core products with modern Node.js, Next.js & TypeScript. Tailored to your specific budget and functional requirements.",
          features: [
            "Requirements & Architecture Discovery",
            "Modern Node.js & TypeScript Stack",
            "Science-Backed UX Core (Thumb-Zone Optimized)",
            "Cloud-Native Deployment (AWS / Vercel)",
            "Performance & Conversion Analytics",
            "Security & SSL Verification",
            "30 Days Post-Launch Support"
          ],
          popular: false
        },
        {
          name: "Production Platform",
          duration: "6-10 weeks",
          badge: "Nearshore Scaling",
          description: "Scalable nearshore software development paired with German project leadership. Full-lifecycle web, mobile, and cloud platforms built for high user concurrency.",
          features: [
            "End-to-End Product & Technical Strategy",
            "Scalable Nearshore Software Engineering Squads",
            "Node.js Microservices & API Orchestration",
            "Cross-Platform Mobile (iOS & Android) & Web",
            "High-Availability Cloud Architecture & CI/CD",
            "Infrastructure as Code (IaC) & Automated Tests",
            "90 Days Dedicated Operational Support"
          ],
          popular: true
        },
        {
          name: "Enterprise Architecture",
          duration: "12-24 weeks",
          badge: "Enterprise Mission-Critical",
          description: "Complex technology ecosystems for global industry leaders. High-concurrency Node.js systems, autonomous AI agent pipelines, and strict GDPR / ISO compliance.",
          features: [
            "Multi-Region Cloud Deployment & Failover",
            "Enterprise Node.js Backend & Custom APIs",
            "AI Agent Workflows & GEO Search Integration",
            "Enterprise Security & DSGVO/GDPR Stack",
            "High-Availability Clustering & Zero-Downtime Releases",
            "Full Data Sovereignty & 100% IP Ownership",
            "6 Months Priority Architecture Support"
          ],
          popular: false
        }
      ],
      guarantees: [
        {
          title: "100% IP Ownership",
          desc: "All source code, architectural assets, and intellectual property remain 100% yours with zero vendor lock-in."
        },
        {
          title: "Predictable Sprints",
          desc: "Structured sprint cycles with weekly demos, clear deliverables, and zero scope drift."
        },
        {
          title: "Enterprise Security",
          desc: "Built to European GDPR and enterprise security standards with automated compliance checks."
        }
      ]
    },
    testimonials: {
      badge: "",
      title: "What Business & Tech Leaders Say",
      subtitle: "",
      items: [
        {
          name: "Shams Consult",
          role: "Architecture & Urban Planning",
          company: "Google Review",
          rating: 5,
          text: "Für Shams Consult ist absolute Detailgenauigkeit entscheidend – das gilt auch für unsere digitale Infrastruktur. Die Zusammenarbeit mit Kabeer Shah hebt sich deutlich von klassischen Agenturen ab. Herr Shah hat nicht nur unseren Webauftritt optimiert und unsere regionalen Promotions sowie Videoschnitte koordiniert, sondern auch maßgeschneiderte KI-Agenten implementiert, die unsere täglichen Workflows entlasten. Besonders schätzen wir den direkten Zugang auf Gründerebene: Es gibt keine Reibungsverluste durch Zwischeninstanzen oder Juniormanager. Kabeer Shah agiert als echter, strategischer Partner, der unsere Geschäftsprozesse versteht und technische Lösungen mit Fokus auf eine nachhaltige, langfristige Zusammenarbeit liefert.",
          language: "de"
        },
        {
          name: "Amruth Jai",
          role: "Verified Client",
          company: "Google Review",
          rating: 5,
          text: "Die Zusammenarbeit mit Nordible Technologies hat mir sehr viel Spaß gemacht. Kabeer ist ein absolut professioneller und erfahrener Architekt für technische Lösungen. Ich würde Nordible Technologies jedem empfehlen, der in Frankfurt professionelle geschäftliche E-Mail-Lösungen, maßgeschneiderte Software, Social-Media-Management oder Marketing-Dienstleistungen sucht.",
          language: "de"
        },
        {
          name: "Vrishank Shete",
          role: "Senior Principal Engineer",
          company: "Vantive International (Baxter Healthcare) · LinkedIn",
          rating: 5,
          text: "I had the opportunity to work with Kabeer Shah at Vantive (Baxter Healthcare) on strategic initiatives for our Remote Service Tool platform. Kabeer consistently demonstrated exceptional product and engineering leadership, driving architectural direction, aligning cross-functional teams, and making decisions that significantly improved operational efficiency and business outcomes. His ability to combine technical strategy, stakeholder alignment, and execution clarity sets him apart. Kabeer thinks and operates like an executive leader, and any organization would benefit greatly from his vision, ownership, and strategic mindset.",
          language: "en"
        }
      ]
    },
    process: {
      badge: "",
      title: "How We Work With You",
      subtitle: "",
      steps: [
        { number: "01", title: "Discovery & Goals", description: "Understanding your business goals, target audience, and key operational needs." },
        { number: "02", title: "Strategy & Planning", description: "Mapping out a clear roadmap, intuitive user experience, and practical solutions before building." },
        { number: "03", title: "Rapid Execution", description: "Fast, focused sprints with frequent progress updates and working deliverables." },
        { number: "04", title: "Launch & Growth", description: "Smooth deployment, ongoing support, and proactive optimization to ensure sustained business growth." }
      ]
    },
    about: {
      badge: "Company Profile",
      title: "AI-Native Business Technology",
      titleHighlight: "Partner",
      desc1: "Nordible Technologies empowers businesses with technology and creative content. As an AI-native business technology partner, we deliver production-grade technology solutions, AI agent implementation, resilient cloud architectures, digital marketing, social media management, and professional video editing that drive measurable revenue.",
      desc2: "From rapid MVP and product builds to comprehensive enterprise software platforms and data-driven social media growth, we eliminate traditional agency bloat by pairing enterprise-grade systems architecture with autonomous AI workflows.",
      stat1Number: "10x",
      stat1Label: "Delivery Speed",
      stat2Number: "50+",
      stat2Label: "Solutions Shipped",
      qualities: [
        { title: "Empowering Businesses With Tech", description: "We build pragmatic, high-impact tech solutions and automated workflows tailored for commercial ROI." },
        { title: "AI-Native Velocity & Rigor", description: "Leveraging autonomous AI pipelines to build scalable technology solutions and manage social media channels at 10x speed." },
        { title: "Principal-Led Accountability", description: "Direct collaboration with founder Kabeer Shah—ensuring enterprise-grade architecture, zero junior handoffs, and 100% IP ownership." }
      ],
      founderStoryLinkBadge: "MEET THE FOUNDER",
      founderStoryLinkTitle: "Discover the Journey of Kabeer Shah",
      founderStoryLinkDesc: "From leading tech teams for Fintech unicorns and Healthcare enterprises to founding Nordible Technologies.",
      founderStoryLinkButton: "Read Founder's Journey →",
      pageBreadcrumb: "About Us",
      coreValuesHeading: "Core Operating Principles",
      engineeringPillarsHeading: "Architectural Rigor & Engineering Capacity",
      engineeringPillarsSubheading: "How we combine Frankfurt-based project leadership with scalable nearshore delivery squads.",
      engineeringPillars: [
        {
          badge: "Nearshore Software Development",
          title: "German Leadership + Scalable Nearshore Squads",
          description: "Direct founder accountability and local project direction in Frankfurt am Main, coupled with cost-efficient nearshore software engineering squads that scale on demand."
        },
        {
          badge: "Node.js System Architecture",
          title: "High-Performance Node.js & Fullstack Systems",
          description: "High-throughput Node.js microservices, Next.js serverless runtimes, and resilient TypeScript architectures built for speed, zero regressions, and enterprise uptime."
        },
        {
          badge: "100% IP Ownership",
          title: "Zero Vendor Lock-In & Complete Data Sovereignty",
          description: "Every line of code, Docker container, and cloud configuration is transferred directly to your organization with zero proprietary licensing ties."
        }
      ]
    },
    motto: {
      badge: "OUR GUIDING PRINCIPLES",
      title: "Built on Purpose. ",
      titleHighlight: "Driven by Impact.",
      subtitle: "Five non-negotiable principles that shape every architecture, line of code, and partnership at Nordible Technologies.",
      items: [
        {
          tag: "01 / Ambition",
          title: "Solve Bigger Problems",
          description: "We don't settle for surface-level fixes. We embrace technical complexity and build solutions for challenges that truly move business needles."
        },
        {
          tag: "02 / Empathy",
          title: "Always talk to customers",
          description: "Software is built by people for people. We lead with transparent communication, respect, and deep partnership at eye level."
        },
        {
          tag: "03 / Permanence",
          title: "Build for the Long Term",
          description: "We design resilient architectures and sustainable solutions engineered to endure and scale—never disposable shortcuts."
        },
        {
          tag: "04 / Joy",
          title: "Always Have Fun",
          description: "Great engineering flourishes when work brings genuine joy and excitement. We approach hard challenges with positive energy, creative play, and enthusiasm."
        },
        {
          tag: "05 / Vision",
          title: "Think 10 steps ahead",
          description: "We anticipate technical dependencies, system bottlenecks, and scaling hurdles before they arise—engineering resilient software built for the future."
        }
      ]
    },
    founderPage: {
      backToHome: "Back to Home",
      badge: "THE FOUNDER'S JOURNEY",
      title: "Direct Leadership, Architectural Rigor & Strategic Partnership",
      subtitle: "Enterprise tech leadership, hands-on business discovery, and mission-critical cloud scaling.",
      quote: "“The best technology solutions aren’t built in isolation—they are born from listening deeply to business challenges and building with care and precision.”",
      quoteAuthor: "Kabeer Shah",
      quoteRole: "Tech Leader & Founder",
      introTitle: "From Hands-on Building to Strategic Tech Leadership",
      introP1: "With a battle-tested track record delivering high-impact software and tech solutions, Kabeer Shah founded Nordible Technologies with a fundamental principle: technology must directly serve business outcomes through authentic human partnerships.",
      introP2: "Having architected mission-critical platforms for Fortune 500 and MedTech leaders like GE Healthcare, Baxter/Vantive, and Nipro, and led tech teams for Fintech unicorns like Nium Inc. (Instarem), Kabeer brings rare full-spectrum mastery—from low-level cloud architecture and PCI-DSS/HIPAA compliance to executive technical strategy.",
      introP3: "Unlike traditional agencies with layers of account managers, Kabeer personally leads client discovery, technical strategy, and architectural direction—ensuring zero communication breakdown and 100% accountability.",
      milestonesTitle: "Career Milestones & Technical Leadership",
      milestonesSubtitle: "A proven track record delivering scalable systems across global industries.",
      milestones: [
        {
          period: "May 2023 – June 2026",
          role: "Technical Lead / Engineering Manager",
          company: "Quest Global (GE Healthcare, Baxter/Vantive & Nipro)",
          description: "Directing software delivery and architectural strategy for global healthcare and medical device leaders.",
          highlights: [
            "Architected GE Healthcare's 'CareIntellect / OncoCare' oncology platform with the Budapest team, designing a lightweight timeline UI and closed-loop cancer treatment optimization engine.",
            "Led backend strategy for Baxter/Vantive's Remote Service Tool (RST) using AWS IoT & Lambda for remote device diagnostics.",
            "Directed the SDLC for critical medical device support systems for Nipro under strict FDA & HIPAA compliance.",
            "Enforced standardized checklist-driven development to minimize deployment errors."
          ],
          tags: ["GE Healthcare", "Baxter / Vantive", "Nipro", "AWS IoT & Lambda", "HIPAA Compliance", "Medical Devices"]
        },
        {
          period: "August 2020 – March 2023",
          role: "Lead Senior Software Engineer (SDE-3)",
          company: "The Parent Inc. (TickledMedia)",
          description: "Led core architecture, microservices transitions, and data governance for high-concurrency media and influencer platforms.",
          highlights: [
            "Architected microservices and micro-frontends transition for flagship 'Parents.VIP' platform, improving developer velocity.",
            "Implemented Sqitch for robust database change management, resolving deployment bottlenecks.",
            "Owned end-to-end stack (Node.js, AWS, Python, Redis) for content and influencer marketing engines.",
            "Established engineering quality culture with TDD, automated CI/CD pipelines, and rigorous code reviews."
          ],
          tags: ["Microservices", "Micro-frontends", "Sqitch", "Redis", "Python", "Node.js", "CI/CD"]
        },
        {
          period: "September 2018 – March 2020",
          role: "Engineering Lead / Interim Head of Engineering",
          company: "Nium Inc. (Instarem) — Global Fintech Unicorn",
          description: "Headed cross-functional engineering and technical compliance for one of Asia's fastest-growing fintech remittance unicorns.",
          highlights: [
            "Built and scaled an engineering department of 18+ engineers across Mobile, Frontend, Backend, and QA.",
            "Spearheaded technical roadmap for PCI-DSS compliance audits, securing top-tier financial grade security.",
            "Architected high-volume API integrations with major financial institutions (including PhonePe).",
            "Transformed company culture with Agile Scrum methodology from scratch; awarded 'Best Team'."
          ],
          tags: ["Fintech Unicorn", "PCI-DSS Level 1", "18+ Team Leadership", "PhonePe API", "Agile Transformation"]
        },
        {
          period: "March 2017 – August 2018",
          role: "Senior Full Stack Engineer",
          company: "SmarTek21",
          description: "Built scalable enterprise conversational AI and natural language processing (NLP) chatbot solutions.",
          highlights: [
            "Engineered backend and frontend architectures with the SmarTek21 team for 'IntelliTek.ai' (formerly SmartBotHub), an enterprise conversational bot platform.",
            "Awarded 'Best Performer Award' for outstanding software delivery velocity using Node.js and Angular.js."
          ],
          tags: ["Enterprise AI", "Conversational AI", "IntelliTek.ai", "SmarTek21", "Node.js"]
        },
        {
          period: "June 2015 – March 2017",
          role: "Co-Founder & CTO",
          company: "NerdsPal.com",
          description: "Bootstrapped an interactive Q&A educational technology platform from inception to global reach.",
          highlights: [
            "Architected and deployed cloud infrastructure on Google Cloud Platform to support rapid user growth.",
            "Executed monetization, SEO, and user acquisition strategies through targeted Google Ads."
          ],
          tags: ["Co-Founder & CTO", "EdTech", "Google Cloud", "Bootstrapping", "Product Strategy"]
        },
        {
          period: "April 2012 – March 2016",
          role: "Software Engineer",
          company: "Next Service HSS Pvt. Ltd.",
          description: "Designed core operational automation suites and served as a technical trainer and R&D mentor.",
          highlights: [
            "Engineered 'NextAuto' with the NextServices team—a HIPAA-compliant U.S. healthcare claims and eligibility automation suite in C# and .NET.",
            "Mentored junior engineers and collaborated with C-suite executives on operational efficiency.",
            "Honored with 'Best Performer Award' for automation excellence."
          ],
          tags: ["Internal Automation", "C# / .NET", "Node.js", "System Optimization"]
        }
      ],
      valuesTitle: "Core Operating Principles",
      values: [
        { title: "Direct Founder Access", description: "You consult directly with the founder and principal architect. No middlemen, no junior handoffs." },
        { title: "Commercial Alignment", description: "Every architecture decision is calibrated to your business ROI, velocity, and customer retention." },
        { title: "Zero Technical Debt", description: "Clean, self-documenting code and automated testing that scales seamlessly with your growth." }
      ],
      ctaHeading: "Ready to Discuss Your Technology Strategy?",
      ctaSubtitle: "Schedule a direct consultation with Kabeer to explore your technical roadmap, architecture, or new product development.",
      ctaButton: "Schedule Founder Consultation →"
    },
    contact: {
      badge: "Initialize Project Request",
      title: "Let's Engineer",
      titleHighlight: "Something Amazing",
      subtitle: "Ready to transform your vision into a high-performance system? Let's start the conversation.",
      methodsTitle: "Contact Methods",
      emailLabel: "Email Address",
      phoneLabel: "Phone & WhatsApp",
      headquartersLabel: "Headquarters",
      headquartersValue: "Nordible Technologies\nBreitlacherstraße 101, 60489 Frankfurt am Main, Germany",
      protocolTitle: "Global Protocol",
      protocolText: "Average response time is under 24 hours. We prioritize high-impact innovative products.",
      fullNameLabel: "Full Name",
      emailAddressLabel: "Email Address",
      phoneLabelForm: "Phone Number (Optional)",
      categoryLabel: "Project Category",
      categorySelect: "-- Select Category --",
      budgetLabel: "Budget Range",
      budgetSelect: "-- Select Scale --",
      briefLabel: "Project Brief",
      briefPlaceholder: "Tell us about your goals, timelines, and technical requirements...",
      submitButton: "Send Message",
      submittingButton: "Sending Request...",
      privacyNotice: "We value your privacy. Your data is never shared with third parties.",
      languageNotice: "We currently consult primarily in English while actively learning German — inquiries in German or English are warmly welcome!"
    },
    footer: {
      tagline: "A specialized technology solutions partner dedicated to architecting high-performance systems. We build high-impact technology solutions for businesses globally.",
      expertiseTitle: "Expertise",
      companyTitle: "Company",
      founderStory: "Founder's Journey",
      founderPortal: "Founder Portal",
      contactUs: "Contact Us",
      pitchDeck: "Download Pitch Deck",
      legalTitle: "Legal",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      rights: "All rights reserved.",
      regionalHub: {
        title: "Regional Technology & SEO Hubs (Rhine-Main)",
        subtitle: "Local software engineering, AI systems & SEO services across Hesse:",
        viewAll: "View all 15 regions",
        coreServices: "Core Services:",
        serviceLinks: [
          { label: "Web Development Frankfurt", path: "/frankfurt/altstadt/web-app-entwicklung" },
          { label: "SEO & GEO Bad Homburg", path: "/bad-homburg/mitte/digital-marketing-seo" },
          { label: "Digital Marketing Hanau", path: "/hanau/steinheim/digital-marketing-seo" },
          { label: "AI Agents Oberursel", path: "/oberursel/mitte/ki-agenten-automation" },
          { label: "Search Engine Optimization Frankfurt", path: "/frankfurt/altstadt/digital-marketing-seo" }
        ]
      }
    },
    notFound: {
      badge: "404 Error",
      title: "Page Not Found",
      description: "The page you are looking for might have been moved, renamed, or is temporarily unavailable. Let's get you back on track.",
      backHome: "Back to Home",
      exploreServices: "Explore Services",
      quickLinksTitle: "Quick Destinations",
      links: {
        services: "Solutions & Architecture",
        caseStudies: "Case Studies",
        investmentModels: "Investment Models",
        portfolio: "Product Portfolio",
        contact: "Get in Touch",
        founderStory: "Founder's Journey",
        blog: "Tech Insights"
      }
    },
    blogTeaser: {
      badge: "Our Technology Insights",
      exploreAll: "Explore All Insights & Case Studies"
    },
    blogPost: {
      fullscreen: "Full Screen",
      closeFullscreen: "Close (Esc)",
      executiveTakeaway: "Executive Business Takeaway",
      whatYouSee: "Plain-Language Explanation",
      businessBenefit: "Business Benefit",
      exploreLiveWebsite: "Explore Live Practice Website",
      clientPracticePartner: "Client & Practice Partner",
      shareArticle: "Share",
      linkCopied: "Copied Link",
      copyCode: "Copy",
      codeCopied: "Copied",
      notFoundBadge: "404 Error",
      notFoundTitle: "Case Study Not Found",
      notFoundDesc: "The requested article or case study could not be located.",
      notFoundBackBtn: "Back to Case Studies"
    },
    homeFaqSection: {
      badge: "FAQ",
      title: "Frequently Asked Questions",
      subtitle: "The top 3 questions prospects ask before partnering with us for data-driven customer growth.",
      pageSubtitle: "Clear, direct answers on how we help businesses win more customers through data-driven visibility, conversion systems, AI agents, and measurable ROI.",
      viewAllLabel: "View all FAQs"
    },
    homeFaq: [
      {
        q: "How do you help us win more qualified customers?",
        a: "We position your business as the #1 answer when high-intent buyers search on Google or ask AI assistants like ChatGPT, Gemini, and Perplexity—and pair that visibility with conversion-focused pages and tracking so attention turns into booked sales calls."
      },
      {
        q: "How fast do we see measurable results?",
        a: "Conversion and messaging improvements impact your existing visitors immediately. Organic and AI search visibility typically builds measurable momentum within 4–12 weeks, with transparent data reporting from week one so you always see what is moving the needle."
      },
      {
        q: "Why work with Nordible instead of a traditional agency?",
        a: "No bloated retainers, no junior hand-offs, and no vanity metrics. You work directly with founder-led senior execution backed by internal AI agents and custom growth apps—allowing us to ship faster, test with real data, and focus strictly on qualified pipeline."
      },
      {
        q: "How do you get our business recommended by ChatGPT, Gemini, and Perplexity?",
        a: "AI answer engines rely on structured entity authority, verifiable proof, clear answer-first content, and trusted third-party signals. We engineer your website structure, schema markup, and authority assets so AI models cite and recommend your company first."
      },
      {
        q: "What does 'data-driven' mean in practice—what metrics do we track?",
        a: "We do not optimize for empty impressions or vanity clicks. We track qualified search demand, AI citation share, landing-page conversion rates, booked calls, and cost per acquisition—giving you clear dashboards so every decision is backed by real numbers."
      },
      {
        q: "Do you build custom apps or AI agents if our growth funnel needs them?",
        a: "Yes. While our core focus is scalable customer acquisition, we use internal AI agents and build custom growth tools—such as interactive calculators, automated lead qualifiers, or lightweight web apps—whenever they measurably boost your conversion rate."
      },
      {
        q: "What industries and company sizes do you work with?",
        a: "We partner with growth-focused B2B service firms, local market leaders, SaaS companies, architecture and consulting practices, and multi-location brands—anywhere a single qualified customer or mandate represents meaningful lifetime value."
      },
      {
        q: "What happens in the first 30 days after we start?",
        a: "Week 1 starts with a data audit, buyer-intent mapping, and conversion baseline. By Weeks 2–4, we ship your core positioning, technical search & AI visibility upgrades, and live tracking so early pipeline signals are measurable right away."
      },
      {
        q: "How does pricing work and are there long-term lock-in contracts?",
        a: "We offer transparent, milestone-based sprints and flexible monthly growth retainers with no predatory 12-month lock-ins. You stay because the data and booked pipeline justify the investment."
      },
      {
        q: "What do you need from our team to get started?",
        a: "Just a 20-minute strategy call to align on your ideal customer, offer, and revenue goals, plus access to your existing analytics and website. We handle the heavy lifting—strategy, implementation, tracking, and iteration."
      }
    ],
    headerExtra: {
      whatsappMessage: "Hello Nordible, I'd like to discuss a technology project in Frankfurt/Rhine-Main.",
      brochureTitle: "Corporate Brochure (PDF)",
      aboutSectionLabel: "About Nordible",
      quickActionsLabel: "Quick Actions",
      callLabel: "Call",
      callShort: "Call",
      whatsappAiDesc: "Talk directly to our AI agent on WhatsApp.",
      whatsappAiCta: "Talk to AI Agent",
      aiChatShort: "AI Chat",
      emailLabel: "Email",
      bookLabel: "Book Call",
      bookTooltip: "Book Strategy Call",
      bookShort: "Book",
      switchTargetCode: "DE"
    },
    floatingCta: {
      whatsappMessage: "Hello Nordible, I'd like to discuss a technology project in Frankfurt/Rhine-Main.",
      callDirect: "Call directly",
      callShort: "Call",
      callTitlePrefix: "Call",
      aiChatShort: "AI Chat",
      whatsappAiDesc: "Talk directly to our AI agent on WhatsApp.",
      whatsappAiCta: "Talk to AI Agent",
      sendEmail: "Send email",
      bookLabel: "Book Strategy Call",
      bookTooltip: "Book strategy session via Google Calendar",
      bookShort: "Book"
    },
    footerExtra: {
      bannerBadge: "Custom Software & AI Engineering",
      bannerTitle: "Need automated systems, AI agents, or custom web apps?",
      bannerDesc: "Nordible Technologies engineers enterprise-grade web applications, autonomous AI agents, and cloud platforms for ambitious teams.",
      bannerCta: "Book Free Strategy Call",
      mapsGermanyTitle: "Open in Google Maps",
      mapsIndiaTitle: "Open India office in Google Maps",
      vcardLink: "Digital Business Card (vCard)",
      expertiseLinks: {
        webApp: "Technology Solutions & Apps",
        video: "Video Editing & Production",
        aiAgents: "AI Agent Implementation",
        marketing: "Digital Marketing & Social Media",
        automation: "Business Systems & Automation",
        portfolio: "Product Portfolio"
      },
      toolsHeading: "Tools",
      tools: {
        emailTitle: "EMAIL by Nordible.Co — Business Email Hosting",
        qrTitle: "Free QR Code Generator",
        invoiceTitle: "Free Invoice Generator for Humans and Agents",
        directoryTitle: "Free B2B Directory for Humans and Agents",
        nfcTitle: "Smart Google Review Cards & NFC Table Displays",
        nfcLabel: "NFC Google Review Cards & Displays"
      },
      companyLinks: {
        companyProfile: "Company Profile",
        whyChooseUs: "Why Choose Us",
        areasServed: "Areas Served (Frankfurt & Rhine-Main)",
        howWeWork: "How We Work Together",
        brochurePdf: "Corporate Brochure (PDF)"
      },
      appointmentsNote: "On-site appointments in Frankfurt, Rhine-Main, and across Germany by arrangement.",
      madeWithPrefix: "Made with",
      madeWithSuffix: "in Germany"
    },
    contactExtra: {
      badge: "Direct Contact",
      whatsappTitle: "WhatsApp · 24/7 AI Agent",
      whatsappDesc: "Talk directly to our AI agent on WhatsApp.",
      whatsappCta: "Talk to AI Agent",
      phoneLabel: "Phone",
      callDirectly: "Call directly",
      sendEmail: "Send email",
      vcardTitle: "Digital Business Card & QR Code",
      vcardDesc: "Download full company & founder contact details including social profiles in 1 click.",
      vcardDownloadTitle: "Download vCard directly",
      vcardDownloadBtn: "Download Contact",
      vcardViewBtn: "View Card & QR",
      officeBadge: "Frankfurt am Main Office",
      officeTitle: "Visit Our Office",
      officeSubtitle: "In-person strategy sessions and consultation in Frankfurt am Main.",
      indiaLabel: "India Presence",
      appointmentsNote: "On-site appointments flexibly scheduled by arrangement.",
      directionsBtn: "Open Directions in Google Maps"
    },
    blogPageExtra: {
      allInsights: "All Insights",
      noResults: "No matching case studies found",
      resetFilters: "Reset filters & search"
    },
    blogPostExtra: {
      defaultConsultationTopic: "Architecture Consultation",
      tldrAria: "TL;DR Quick Answer",
      tldrBadge: "TL;DR · Quick Answer",
      visitLivePrefix: "Visit live",
      visitLiveFallback: "project",
      visitLiveAction: "Visit Live Platform ↗",
      visitLiveCompact: "Visit Live ↗",
      openSourceOnlyLabel: "Open Source Repository",
      officialLinksLabel: "Official Project & Code Links",
      githubRepoLabel: "GitHub Repo",
      openLiveProject: "Open Live Project"
    },
    portfolioExtra: {
      readCaseStudy: "Read Case Study",
      exploreAllCaseStudies: "Explore All Case Studies"
    },
    projectDetailPage: {
      backToPortfolio: "Back to Portfolio",
      copyMarkdownTitle: "Copy AI Agent Markdown",
      markdownCopied: "Agent Markdown Copied!",
      forAiAgents: "For AI Agents (MD)",
      copyLinkTitle: "Copy project link",
      copied: "Copied",
      share: "Share",
      clientLabel: "Client:",
      roleLabel: "Role:",
      visitLiveProject: "Visit Live Project",
      openSourceRepo: "Open Source Repo (GitHub)",
      executiveSummaryHeading: "Executive Summary & Business Impact",
      readFullCaseStudy: "Read Full Business Case Study",
      bookStrategyCall: "Book Executive Strategy Call",
      bottleneckBadge: "The Business Bottleneck",
      challengesHeading: "Pre-Intervention Operational Friction",
      riskFooter: "Risk: Margin erosion & delayed market opportunities",
      interventionBadge: "The Strategic Intervention",
      executionHeading: "High-Velocity Execution & IP Delivery",
      outcomeFooter: "Outcome: 100% Code Ownership, Zero Middlemen",
      techTrustHeading: "Technology Foundation as Trust Anchor",
      ctaHeading: "Planning a high-impact technology or digital scaling project?",
      ctaDesc: "Collaborate directly with Systems Architect Kabeer Shah. Zero agency middlemen, 10x implementation speed, and 100% intellectual property ownership.",
      readCaseStudyShort: "Read Full Case Study",
      bookCallShort: "Book Strategy Call"
    },
    founderPageExtra: {
      storyTag: "Founder's Story"
    },
    notFoundExtra: {
      pageTitle: "404 - Page Not Found | Nordible Technologies",
      goBackPrev: "Go back to previous page",
      linkDescs: {
        services: "Cloud-native, web & enterprise software",
        investmentModels: "Transparent engagement & partnership tiers",
        caseStudies: "Real-world client ROI, architecture & verifiable results",
        portfolio: "Flagship platforms, custom systems & product showcase",
        contact: "Direct discovery session with the founder"
      }
    },
    whyChooseUsPage: {
      breadcrumbTag: "Why Choose Us",
      subtitle: "Every architecture we build is engineered around delivery velocity, complete ownership, and uncompromised trust.",
      advantageHeading: "The Nordible Advantage",
      differentiators: [
        {
          title: "Direct Founder Access",
          desc: "No middle managers or junior handoffs. You collaborate directly with principal architects and leadership."
        },
        {
          title: "Science-Backed UX",
          desc: "Cognitive interfaces engineered for user conversion, low cognitive load, and thumb-friendly ergonomics."
        },
        {
          title: "Zero Technical Debt",
          desc: "Cloud-native topologies, rigorous typing, automated CI/CD, and architectures built to scale 10x."
        }
      ],
      calloutTitle: "Ready for the Next Level?",
      calloutDesc: "Let us engineer your vision into high-performance, scalable software backed by science-driven UX."
    },
    stepQuestionnaire: {
      requiredFieldError: "This field is required.",
      invalidEmailError: "Please enter a valid email address.",
      closeModalAria: "Close modal",
      sendError: "Could not send message. Please write directly to mail@nordible.co."
    },
    questionnaireConfigs: {
      caseStudyChips: {
        restaurant: ["Launch 0% Commission Direct Ordering", "Grow Online Basket Size", "Driver & Kitchen Logistics"],
        architecture: ["Attract Commercial Developers", "Google Page 1 Rankings", "Digital Portfolio Relaunch"],
        seo: ["Check if ChatGPT recommends us", "Google Maps Local 3-Pack", "Regional B2B Lead Dominance"],
        default: ["New Web or Mobile App", "AI Agents & Automation", "Refactor Existing Software", "Cloud Architecture & Scale"]
      },
      brochure: {
        modalBadge: "Corporate Brochure (PDF)",
        title: "Nordible Business Brochure",
        subtitle: "Discover how to win more customers, automate manual workflows with AI, and launch platforms in 2–4 weeks. Instant 6-page PDF download.",
        emailLabel: "Business Email Address *",
        emailPlaceholder: "name@company.com",
        emailError: "Please enter a valid business email address.",
        phoneLabel: "Phone / WhatsApp (optional)",
        companyLabel: "Company (optional)",
        companyPlaceholder: "Company Inc.",
        optionalHelper: "Optional detail",
        submitLabel: "Download Brochure (PDF) ↗",
        submittingLabel: "Preparing Download...",
        successTitle: "Download Started!",
        successSubtitle: "Your official 6-page Nordible business brochure (PDF) is downloading.",
        fallbackDownloadText: "Click here if download did not start",
        webVersionText: "View interactive web brochure in browser ↗",
        closeButtonText: "Close window"
      },
      caseStudy: {
        modalBadge: "Free Potential Analysis",
        headerBadge: "Case Study Transfer Audit",
        title: "Technical Potential Analysis for Your Business",
        subtitle: "Receive an actionable feasibility assessment directly from founder Kabeer Shah, tailored to the insights of this case study.",
        chipsTitle: "Select Goal (Click to add):",
        projectLabel: "1. What are you planning to build or optimize? *",
        projectPlaceholder: "e.g. We want to adapt the strategy from this case study for our business...",
        projectError: "Please briefly describe your project or select an option above.",
        emailLabel: "2. Where should Kabeer send the breakdown? *",
        emailPlaceholder: "name@company.com",
        emailError: "Please provide your work email address.",
        companyLabel: "Website or Company Name (optional)",
        companyPlaceholder: "company.com",
        optionalHelper: "Optional detail",
        submitLabel: "Send Me the Breakdown (Free, within 24h)",
        submittingLabel: "Sending Request...",
        trustSignals: ["100% Free & Confidential", "Zero phone calls or spam", "Direct Founder Review"],
        successTitle: "Thank you for your request!",
        successSubtitle: "Founder Kabeer Shah will personally review your scope and email you a feasibility assessment within 24 hours.",
        closeButtonText: "Close window",
        anotherRequestText: "Submit another inquiry"
      },
      contact: {
        modalBadge: "Free Architecture Review",
        headerBadge: "Free Architecture Review",
        title: "Free Architecture & Feasibility Breakdown",
        subtitle: "Zero sales pitch. Founder Kabeer Shah will personally analyze your project scope and email you an actionable architecture review & cost estimate within 24h.",
        chipsTitle: "Quick Select (Click to add):",
        projectLabel: "1. What are you planning to build or optimize? *",
        projectPlaceholder: "e.g. We want to build a custom web platform for ... / Our existing app is slow and needs architecture refactoring...",
        projectError: "Please briefly describe your project or select an option above.",
        emailLabel: "2. Where should Kabeer send the breakdown? *",
        emailPlaceholder: "name@company.com",
        emailError: "Please provide your work email address.",
        companyLabel: "Website or Company Name (optional)",
        companyPlaceholder: "company.com",
        optionalHelper: "Optional detail",
        submitLabel: "Send Me the Breakdown (Free, within 24h)",
        submittingLabel: "Sending Request...",
        trustSignals: ["100% Free & Confidential", "Zero phone calls or spam", "Direct Founder Review"],
        successTitle: "Thank you for your request!",
        successSubtitle: "Founder Kabeer Shah will personally review your project scope and email you a technical feasibility & realistic cost estimate within 24 hours.",
        closeButtonText: "Close window",
        anotherRequestText: "Submit another inquiry"
      }
    },
    brochurePage: {
      headerBadge: "6 Pages DIN A4 · PDF Brochure",
      title: "Nordible Business Brochure",
      titleYear: "2026",
      subtitle: "How growing businesses win more qualified customers, automate manual workflows with AI, and launch high-converting platforms in 2–4 weeks with full ownership.",
      cardBadge: "DIN A4 Wickelfalz",
      cardBrand: "Nordible Technologies Frankfurt",
      cardTitle: "AI-Native Digital Growth Partner",
      cardDesc: "Technology consulting, fullstack engineering & data-driven digital growth from Frankfurt am Main.",
      cardMeta: "PDF Format · 6 Pages",
      cardFree: "Free Download",
      insideTitle: "What You Will Find Inside:",
      previewWeb: "Preview interactive web version in browser ↗",
      highlights: [
        {
          key: "tech",
          title: "1. AI-Native Architecture",
          desc: "How we integrate autonomous agents, RAG pipelines, and cloud stacks into production enterprise workflows."
        },
        {
          key: "caseStudies",
          title: "2. Delivered Case Studies & ROI",
          desc: "In-depth case studies and performance metrics across e-commerce, architectural firms, and SaaS platforms."
        },
        {
          key: "pricing",
          title: "3. Transparent Engagement Models",
          desc: "Fixed-price sprints, fractional CTO leadership, and transparent retainer models with zero surprise fees."
        }
      ],
      benefitsBadge: "Business Benefits Inside",
      benefitsHeading: "What This Brochure Delivers for Your Business",
      benefitsItems: [
        {
          metric: "2–4 Weeks",
          title: "Faster Time-to-Market & Earlier ROI",
          desc: "Launch high-converting websites, client portals, and AI tools in weeks instead of months."
        },
        {
          metric: "+1,045% Clicks",
          title: "Win Customers via Google & AI Search (GEO)",
          desc: "Rank on Google Page 1 and get recommended in ChatGPT/Gemini without rising ad costs."
        },
        {
          metric: "Up to 80% Saved",
          title: "Cut Manual Busywork With AI Automation",
          desc: "24/7 lead qualification, invoice/PDF extraction, and automated CRM synchronization."
        },
        {
          metric: "100% Ownership",
          title: "Direct Founder Access & GDPR Safety",
          desc: "Zero agency bloat, fixed-scope clarity, and full source code ownership from day one."
        }
      ],
      includesSummary: "Includes: ROI Benefits · Solutions · Verified Case Studies · Fixed-Scope Models",
      previewInBrowser: "Preview in browser",
      formTitle: "Download Free Brochure (PDF)",
      formSubtitle: "Enter your work email below to start the instant 6-page PDF download.",
      emailError: "Please enter a valid work email address.",
      downloadError: "Could not download the PDF right now. Please try again or open the online web version.",
      dispatchProjectType: "Brochure Download 2026",
      dispatchBudget: "Free Brochure Requested",
      dispatchDescriptionPrefix: "Client downloaded official Corporate Brochure (EN). Company:",
      dispatchCompanyFallback: "N/A",
      successTitle: "Download Started!",
      successSubtitle: "Your 6-page Nordible Business Brochure (PDF) is downloading now.",
      downloadAgain: "Download Again (PDF)",
      emailLabel: "Work Email Address *",
      emailPlaceholder: "your.name@company.com",
      companyLabel: "Company Name (optional)",
      companyPlaceholder: "Company Inc.",
      submittingBtn: "Downloading PDF...",
      submitBtn: "Download Brochure (PDF)",
      privacyNote: "100% Free · GDPR Compliant · Zero Spam"
    },
    areasServedPage: {
      badge: "Areas Served & Locations",
      titleMain: "Frankfurt am Main &",
      titleHighlight: "Rhine-Main Region",
      subtitle: "Headquartered in Frankfurt am Main. Tailored web & app development, AI agents, and digital growth for all districts and cities across the Rhine-Main region.",
      searchPlaceholder: "Search suburb, city, or postal code...",
      districtsCovered: "Districts covered",
      primaryHub: "Primary Hub",
      viewFrankfurt: "View Frankfurt Overview",
      citiesHeading: "Cities Across the Rhine-Main Region",
      citiesSubtitle: "On-site presence and remote execution across the entire Rhine-Main area:",
      districtsUnit: "Districts",
      notListedBadge: "Your location not listed?",
      dachHeading: "We serve clients across Germany and Europe",
      dachDesc: "Consult directly with founder Kabeer Shah regarding your tech roadmap.",
      goToConsultation: "Go to Consultation →"
    },
    locationLandingPage: {
      metaTitlePrefix: "Software Development, AI & Digital Solutions in ",
      metaTitleSuffix: " | Nordible",
      metaDescPrefix: "Your technology partner in ",
      metaDescSuffix: ". Custom web & app development, AI agents, and digital marketing with 24h turnaround.",
      breadcrumbHome: "Home",
      breadcrumbAreas: "Areas Served",
      regionBadge: "Frankfurt & Rhine-Main",
      heroTitlePrefix: "Software, AI & Digital Solutions in",
      heroDescPrefix: "Your local technology partner for custom platforms, autonomous AI agents, and high-visibility digital growth in ",
      heroDescSuffix: " and Frankfurt.",
      inquireBtn: "Inquire Project & Book Call",
      responsePill: "Response time < 24h",
      stat1Title: "24h Response",
      stat1Sub: "Direct sync",
      stat2Title: "100% Code Ownership",
      stat2Sub: "Zero lock-in, GDPR",
      stat3Title: "Founder-Led",
      stat3Sub: "Results-Driven",
      servicesOfferedPrefix: "Services Offered in ",
      servicesOfferedSuffix: ":",
      detailsBtn: "Details & Services",
      presenceBadge: "Frankfurt am Main Presence",
      presenceHeadingPrefix: "Headquartered in Frankfurt am Main – Direct access to ",
      presenceDesc: "Frankfurt am Main. In-person meetings, reliable execution, and direct collaboration without middlemen.",
      requestMeeting: "Request Meeting",
      faqHeading: "Frequently Asked Questions",
      faqSubtitle: "Key answers regarding process, ownership, and language:",
      ctaBadge: "Ready for the next step?",
      ctaHeadingPrefix: "Let's Start Your Project in ",
      ctaHeadingSuffix: "",
      ctaDesc: "Discuss scope, feasibility, and timelines directly with founder Kabeer Shah – 100% confidential and obligation-free.",
      ctaBtn: "Go to Consultation →",
      moreDistrictsPrefix: "More districts & locations in ",
      moreDistrictsSuffix: ":",
      servicesList: [
        {
          title: "Web & App Development",
          badge: "2–4 Wks MVP",
          points: ["Custom web portals & platforms", "Mobile apps (iOS & Android)", "100% IP ownership"]
        },
        {
          title: "AI Agents & Automation",
          badge: "Max Efficiency",
          points: ["Autonomous AI agent workflows", "Tool & API system integrations", "Automated manual workflows"]
        },
        {
          title: "Digital Marketing & SEO",
          badge: "Measurable Leads",
          points: ["Google & AI search (GEO) visibility", "Social media channel management", "Qualified lead acquisition"]
        },
        {
          title: "Video Editing & Content",
          badge: "High Engagement",
          points: ["Reels & short-form video production", "Subtitles, captions & motion graphics", "High-retention brand editing"]
        },
        {
          title: "Business IT & Email Setup",
          badge: "24/7 Reliability",
          points: ["Custom branded corporate email", "Spam defense & zero downtime", "Hassle-free setup & migration"]
        }
      ],
      faqLanguageQ: "In which language is the consultation conducted?",
      faqLanguageA: "Our strategic consultation and technical leadership are conducted primarily in English. Briefings and inquiries submitted in German or English are warmly welcomed.",
      faqServicesQPrefix: "What services do you provide for businesses in ",
      faqServicesQSuffix: "?",
      faqServicesA: "We provide full-spectrum business technology: custom web portals, mobile apps (iOS/Android), autonomous AI agents, workflow automation, AI search optimization (GEO/SEO), video editing, and secure business IT setup.",
      faqIpQ: "Who owns the source code and intellectual property?",
      faqIpA: "You own 100% of the intellectual property. There is zero vendor lock-in; all source code, databases, and assets are fully transferred to your company.",
      faqSpeedQ: "How quickly can we start and when will the first version be ready?",
      faqSpeedA: "We reply within 24 hours. After an initial consultation, functional prototypes and MVPs are typically delivered within 2 to 4 weeks.",
      faqInPersonQ: "Are in-person meetings in Frankfurt am Main possible?",
      faqInPersonA: "Yes, absolutely! We are headquartered in Frankfurt am Main. In-person meetings are easily arranged across the Rhine-Main metropolitan region."
    },
    serviceDetailPage: {
      allServices: "All Services",
      quickAnswerLabel: "Quick Answer",
      bookStrategyCall: "Book Free 30-Min Strategy Call",
      visitLivePlatform: "Visit Live Platform",
      includedPrefix: "What Is Included in ",
      includedSuffix: "?",
      standardsHeading: "What Execution Standards Does Nordible Guarantee?",
      trackRecordBadge: "Proven Nordible Track Record",
      builtPrefix: "What We Have Built in ",
      builtSuffix: "",
      readCaseStudy: "Read Case Study",
      faqPrefix: "Frequently Asked Questions About ",
      faqSuffix: "",
      exploreOtherServices: "Explore Other Services",
      readyPrefix: "Ready to Get Started With ",
      readySuffix: "?",
      readyDesc: "Schedule a free 30-minute strategy session directly with Founder & Solutions Architect Kabeer Shah.",
      bookOnCalCom: "Book 30-Min Call on Cal.com"
    },
    serviceLocationLandingPage: {
      metaTitleIn: " in ",
      metaDescFor: " for businesses in ",
      breadcrumbHome: "Home",
      breadcrumbAreas: "Areas Served",
      inquirePrefix: "Inquire ",
      inquireSuffix: "",
      responsePill: "Response time < 24h",
      stat1Title: "24h Response",
      stat1Sub: "Direct sync",
      stat2Title: "100% Code Ownership",
      stat2Sub: "Zero lock-in, GDPR",
      stat3Title: "Founder-Led",
      stat3Sub: "Direct with founder",
      receivePrefix: "What you receive in ",
      receiveSuffix: ":",
      whyChoosePrefix: "Why Choose Nordible for ",
      whyChooseSuffix: "?",
      enterpriseStdPrefix: "Enterprise technology standards for businesses in ",
      presenceBadge: "Frankfurt am Main Presence",
      presenceHeadingPrefix: "Headquartered in Frankfurt am Main – Direct access to ",
      presenceDesc: "Frankfurt am Main. In-person meetings, reliable execution, and direct collaboration without middlemen.",
      requestMeeting: "Request Meeting",
      faqHeadingPrefix: "Frequently Asked Questions About ",
      faqSubPrefix: "Key answers regarding process, timeline, and delivery in ",
      faqSubSuffix: ":",
      ctaBadge: "Ready for the next step?",
      startProjectPrefix: "Start Your Project in ",
      startProjectSuffix: "",
      ctaDesc: "Discuss scope, feasibility, and timelines directly with founder Kabeer Shah – 100% confidential and obligation-free.",
      ctaBtn: "Go to Consultation →",
      moreServicesPrefix: "More services in ",
      moreServicesSuffix: ":",
      adjacentDistrictsSuffix: " in adjacent districts:"
    },
    qrCodeGeneratorPage: {
      nameEmailRequiredError: "Please provide your name and email.",
      genericError: "An error occurred. Please try again.",
      heroBadge: "100% Free • Permanent • Zero Ads",
      heroTitleBefore: "Professional",
      heroTitleHighlight: "QR Code Generator",
      heroTitleAfter: "for Businesses",
      heroSubtitle: "Generate print-ready, permanent QR codes in seconds. Zero hidden subscriptions, no expiration traps after 14 days.",
      pillStatic: "Permanently valid (Static)",
      pillGdpr: "100% GDPR compliant",
      pillPrintReady: "Print-ready SVG & PNG",
      tabUrl: "Website / URL",
      tabVcard: "Contact (vCard)",
      tabWifi: "Wi-Fi",
      tabEmail: "Email",
      tabText: "Plain Text",
      contentHeading: "Enter QR Code Content",
      contentSubtitle: "The QR code generates and updates in real-time.",
      targetUrlLabel: "Target Website URL",
      urlTip: "Tip: Link directly to your booking calendar or high-converting landing page.",
      fullNameLabel: "Full Name",
      companyLabel: "Company / Organization",
      phoneLabel: "Phone Number",
      emailAddressLabel: "Email Address",
      ssidLabel: "Network Name (SSID)",
      wifiPasswordLabel: "Password",
      encryptionLabel: "Encryption",
      encryptionOpen: "None (Open)",
      recipientEmailLabel: "Recipient Email",
      subjectLabel: "Subject",
      bodyLabel: "Pre-filled Body",
      plainTextLabel: "Plain Text",
      plainTextPlaceholder: "Enter any text or notes here...",
      customizeHeading: "Customize Colors & Precision",
      fgColorLabel: "QR Code Foreground Color",
      pickCustomColorTitle: "Pick custom color",
      errorCorrectionLabel: "Error Correction Level",
      eclLow: "Low",
      eclMedium: "Medium",
      eclQuartile: "Quartile",
      eclHigh: "High",
      livePreviewActive: "Live Preview Active",
      scanTestHint: "Scan with your smartphone camera to test.",
      downloadSvgBtn: "Get Vector (SVG) & Print Pack",
      downloadPngBtn: "Download Standard PNG (Instant)",
      freeNoAccountNote: "100% free & no account needed",
      whyTitle: "Say Goodbye to QR Code Subscription Traps",
      whySubtitle: "Most online generators secretly deactivate your QR codes after 14 days unless you pay a monthly fee. With Nordible, your static QR codes remain active forever.",
      typicalHeading: "Typical Online QR Generators",
      typicalPoints: [
        "QR code breaks after a 14-day free trial",
        "Hidden monthly subscriptions (€20 – €50/month)",
        "Annoying interstitial ads before redirecting",
        "Non-compliant overseas servers"
      ],
      nordibleHeading: "Nordible QR Solution",
      nordiblePoints: [
        "100% static & permanently valid – no expiration",
        "Direct destination URL with zero intermediate ads",
        "Lossless vector (SVG) exports for banners and prints",
        "Engineered by a German software consultancy (GDPR)"
      ],
      upsellBadge: "For Growing Brands & Marketing Teams",
      upsellTitle: "Need Dynamic QR Codes with Real-Time Analytics?",
      upsellDesc: "Change destination URLs anytime after printing, track scans by city and device, and connect QR campaigns directly to your CRM.",
      upsellCta: "Request Custom Solution",
      upsellDeckBtn: "Request Pricing & Info Deck",
      faqHeading: "Frequently Asked Questions",
      faqs: [
        {
          q: "Can these QR codes expire?",
          a: "No. Static QR codes encode data directly into the pixel pattern. Since no redirect server is involved, they work indefinitely."
        },
        {
          q: "When should I use SVG instead of PNG?",
          a: "PNG is ideal for digital screens. SVG is a vector format that scales infinitely without pixelation, which is essential for professional print shops."
        },
        {
          q: "Is this service truly 100% free?",
          a: "Yes! We provide this generator completely free to empower businesses with reliable tools without subscription traps."
        }
      ],
      modalBadge: "Print-Ready Vector Pack",
      modalTitle: "Download SVG & Optimization Guide",
      modalDesc: "Get your lossless vector SVG download for commercial printing along with best practices to maximize scan conversion.",
      modalNameLabel: "Your Name *",
      modalEmailLabel: "Business Email *",
      modalPhoneLabel: "Phone (Optional)",
      modalCompanyLabel: "Company",
      modalUseCaseLabel: "Intended Use Case",
      useCaseOptions: [
        "Flyers & Print Advertising",
        "Posters, Roll-ups & Trade Shows",
        "Business Cards & Networking",
        "Hospitality & Digital Menus",
        "Product Packaging",
        "Dynamic QR Codes & Analytics"
      ],
      submittingBtn: "Processing...",
      submitSvgBtn: "Download SVG Now",
      modalPrivacyNote: "100% GDPR compliant. Zero spam.",
      successTitle: "Download Started Successfully!",
      successDesc: "Your high-resolution SVG file was downloaded. We have also sent a confirmation to your email.",
      successUpsellPrompt: "Interested in turning web traffic and QR scans into high-value clients?",
      successStrategyCta: "Book Free Strategy Call"
    }
  },
  de: {
    nav: {
      home: "Startseite",
      services: "Leistungen",
      portfolio: "Projekte",
      caseStudies: "Fallstudien",
      about: "Über uns",
      founderStory: "Gründer-Story",
      consultation: "Erstgespräch",
      getStarted: "Projekt anfragen",
      investmentModels: "Investitionsmodelle",
      companyProfile: "Unternehmensprofil",
      whyChooseUs: "Warum Nordible",
      freeTools: "Kostenlose Tools",
      freeInvoiceGenerator: "Kostenloser Rechnungsersteller",
      freeBusinessDirectory: "Kostenloses Branchenverzeichnis",
      freeQrCodeGenerator: "Kostenloser QR-Code-Generator"
    },
    hero: {
      rotatingTitles: [
        "Größere Probleme lösen",
        "Sprechen Sie immer mit Kunden",
        "Langfristig denken und bauen",
        "Immer Spaß an der Arbeit haben",
        "10 Schritte vorausdenken"
      ],
      titlePart1: "Mehr Kunden gewinnen. ",
      titleHighlight: "Datengetriebenes Wachstum, das skaliert.",
      capabilities: "Wir verwandeln kaufbereite Suchanfragen in gebuchte Gespräche – durch datengetriebene Positionierung, conversion-starke Inhalte sowie eigene KI-Agenten und Growth-Apps für messbares Wachstum.",
      readCaseStudy: "So funktioniert es",
      resultLinks: [
        {
          metric: "-60 % Engpässe",
          category: "General Electric Healthcare",
          label: "Reduzieren Sie manuelle Datenengpässe um 60 % und beschleunigen Sie komplexe Abläufe um 40 % mit individueller Software.",
          blogTitle: "GE Healthcare CareIntellect Fallstudie öffnen",
          slug: "ge-healthcare-careintellect-oncology-case-study"
        },
        {
          metric: "$6 Mrd.+ Volumen",
          category: "NIUM Inc. · Instarem",
          label: "Skalieren Sie Zahlungsplattformen auf Milliarden-Volumen und bestehen Sie strenge PCI-DSS- und Compliance-Audits ausfallsicher.",
          blogTitle: "NIUM / Instarem Fintech Fallstudie öffnen",
          slug: "nium-instarem-fintech-remittance-scale-case-study"
        },
        {
          metric: "-50 % Ausfälle",
          category: "Vantive (Baxter International)",
          label: "Halbieren Sie teure Vor-Ort-Einsätze und Geräteausfälle durch sichere IoT-Ferndiagnose aus der Cloud.",
          blogTitle: "Vantive / Baxter Remote Service Fallstudie öffnen",
          slug: "vantive-baxter-healthcare-remote-diagnostics-case-study"
        },
        {
          metric: "130.000+ Partner",
          category: "The Parent Inc. · TickleMedia",
          label: "Skalieren Sie automatisierte Partner- und Creator-Kampagnen auf 130.000+ Kontakte – ganz ohne zusätzliches Team.",
          blogTitle: "The Parent Inc. Parents.VIP Fallstudie öffnen",
          slug: "parents-vip-influencer-creator-marketing-platform-case-study"
        },
        {
          metric: "-60 % OpEx",
          category: "SmarTek21 · IntelliTek.ai",
          label: "Senken Sie Supportkosten um bis zu 60 % mit 24/7-KI-Agenten, die 90 % aller Standardanfragen sofort lösen.",
          blogTitle: "SmarTek21 Konversations-KI Fallstudie öffnen",
          slug: "smartbothub-enterprise-conversational-ai-cost-reduction-case-study"
        },
        {
          metric: "40 Std./Woc.",
          category: "NextServices · NextAuto",
          label: "Gewinnen Sie wöchentlich über 40 Teamstunden zurück, indem Sie bis zu 80 % manueller Routinearbeit automatisieren.",
          blogTitle: "NextServices Workflow-Automation Fallstudie öffnen",
          slug: "nextauto-enterprise-workflow-rpa-automation-case-study"
        },
        {
          metric: "+74 % Umsatz",
          category: "BUNS 069",
          label: "Verwandeln Sie Online-Besucher in margenstarke Direktbestellungen bei 0 % Stornorate über digitale Kanäle.",
          blogTitle: "BUNS 069 Lieferumsatz Fallstudie öffnen",
          slug: "restaurant-delivery-growth-case-study"
        },
        {
          metric: "Google Seite 1",
          category: "Shams Consult",
          label: "Erreichen Sie schnell Google Seite 1, damit lukrative Geschäftskunden ohne Kaltakquise direkt bei Ihnen anfragen.",
          blogTitle: "Shams Consult B2B-SEO Fallstudie öffnen",
          slug: "architecture-firm-seo-case-study"
        },
        {
          metric: "#1 ChatGPT",
          category: "Bombay Studio",
          label: "Werden Sie von ChatGPT als #1 empfohlen und qualifizieren Sie kaufkräftige Projektanfragen automatisch vor.",
          blogTitle: "Bombay Studio GEO & ChatGPT Fallstudie öffnen",
          slug: "bombay-studio-luxury-interior-architecture-geo-case-study"
        }
      ],
      subtitle: "Ihr verlässlicher Technologiepartner für jede Phase Ihres Unternehmenswachstums – von der Neuproduktentwicklung bis zur Modernisierung von Altsystemen und Skalierung von Betriebsabläufen.",
      ctaButton: "Kostenfreies Erstgespräch anfragen",
      founderName: "Kabeer Shah",
      founderRole: "Gründer & Head of Client Success",
      readFounderStory: "Gründergeschichte lesen →",
      answerFirstBadge: "Partner für datengetriebenes Wachstum",
      answerFirstSummary: "Wir helfen wachsenden Unternehmen, von kaufbereiten Kunden zuerst gefunden zu werden, Aufmerksamkeit in gebuchte Gespräche zu verwandeln und jeden Euro messbar zu skalieren – gestützt auf datengetriebene Analyse, eigene Growth-Apps und KI-Agenten."
    },
    trustSignals: {
      badge: "",
      title: "Erprobte Ergebnisse für wachsende Unternehmen",
      subtitle: "",
      stats: [
        { number: "10x", label: "Umsetzungs-Speed", description: "KI-native Effizienz & Präzision" },
        { number: "50+", label: "Realisierte Lösungen", description: "Web, Mobile & Cloud-Systeme" },
        { number: "1M+", label: "Nutzer Erreicht", description: "Auf weltweiten Plattformen" },
        { number: "24h", label: "Reaktionszeit", description: "Schnelle direkte Abstimmung" },
        { number: "100%", label: "Lieferquote", description: "Pünktliche Spitzenqualität" },
        { number: "Direkt", label: "Gründergeführt", description: "Ohne Zwischenhändler" }
      ],
      partnersLabel: "",
      clientsHeading: "Vertraut von Branchenführern & Innovatoren"
    },
    services: {
      badge: "",
      title: "Wie wir Ihr Unternehmen voranbringen",
      subtitle: "",
      tagGrowth: "🚀 Wachstum & Bekanntheit: Marketing & Social Media",
      tagTech: "💻 Entwicklung & Effizienz: Technologielösungen & Systeme",
      visitProduct: "Produkt ansehen",
      inquireService: "Lösung anfragen",
      items: [
        {
          title: "Digitales Marketing & Social-Media-Management",
          description: "Wir übernehmen Ihr Social-Media-Kanalmanagement, erstellen überzeugende Inhalte und optimieren Ihre Auffindbarkeit in Google und KI-Suchsystemen, um kontinuierlich Neukunden zu gewinnen.",
          features: ["Social-Media-Kanalmanagement", "Sichtbarkeit in Google & KI-Suche (GEO)", "Zielgerichtete Werbekampagnen", "Nachhaltiger Markenaufbau"]
        },
        {
          title: "Videobearbeitung & Content-Produktion",
          description: "Wir schneiden professionelle Videos für Social Media, Marketingkampagnen, Präsentationen und Ihre Markenkommunikation – klar, ansprechend und passend zu Ihrer Zielgruppe.",
          features: ["Kurzvideos für Social Media", "Reels & Werbevideos", "Untertitel, Captions & Motion Graphics", "Markengerechter Videoschnitt"]
        },
        {
          title: "Implementierung von KI-Agenten",
          description: "Wir implementieren praxisnahe KI-Agenten, die Arbeitsabläufe automatisieren, Teams unterstützen, Geschäftstools verbinden und Ihr Unternehmen effizienter machen.",
          features: ["Individuelle KI-Agenten-Workflows", "Automatisierung von Geschäftsprozessen", "Tool- & API-Integrationen", "KI-Strategie und Einführung"]
        },
        {
          title: "Technologielösungen",
          description: "Wir konzipieren und entwickeln maßgeschneiderte Websites, mobile Apps und digitale Plattformen für Ihr Unternehmen – schnell, zuverlässig und intuitiv bedienbar.",
          features: ["Individuelle Web- & Mobile-Apps", "Moderne Websites & Portale", "Ausfallsichere Software", "100 % Eigentum am Code"]
        },
        {
          title: "Geschäftsprozess-Automatisierung & Systeme",
          description: "Wir vernetzen Ihre bestehenden Software-Tools und automatisieren zeitraubende manuelle Routineaufgaben, damit Ihr Geschäftsbetrieb effizient und fehlerfrei läuft.",
          features: ["Workflow- & Prozessautomatisierung", "System- & Tool-Integrationen", "Individuelle Dashboards & Portale", "Messbare Zeitersparnis"]
        },
        {
          title: "Business Email & Setup",
          description: "Professionelle geschäftliche E-Mail-Adressen (ihrname@ihrunternehmen.de) mit eigener Domain, wirksamem Spamschutz und reibungsloser Einrichtung.",
          features: ["Eigene Firmen-Domains", "Zuverlässiger Spam- & Virenschutz", "Unterbrechungsfreie Migration", "24/7 Persönlicher Support"],
          link: "https://email.nordible.co/"
        }
      ]
    },
    businessBenefits: {
      badge: "",
      title: "Warum führende Unternehmen Nordible wählen",
      subtitle: "",
      items: [
        {
          title: "Schnelle Ergebnisse",
          description: "Agile, zügige Sprints mit funktionsfähigen Prototypen und Produktivsystemen in Wochen statt Monaten.",
          metric: "2–4 Woc. MVP"
        },
        {
          title: "Nachweisbare Resultate",
          description: "Erfolgreicher Aufbau performanter digitaler Lösungen und Marketingstrategien für globale Marken und mittelständische Unternehmen.",
          metric: "Messbarer Erfolg"
        },
        {
          title: "Volle Verantwortung",
          description: "Direkte Gründerverantwortung ohne Zwischenebenen oder Junior-Übergaben – wir stehen für Ihre Ergebnisse und termintreue Lieferung ein.",
          metric: "100% Verbindlich"
        },
        {
          title: "Ergebnisorientierter Fokus",
          description: "Jede Maßnahme zielt direkt auf Kundengewinnung, gesteigerte Produktivität und messbaren geschäftlichen Return on Investment ab.",
          metric: "Messbarer Nutzen"
        },
        {
          title: "Verlässlichkeit & Qualität",
          description: "Verlässliche deutsche Qualitätsstandards, transparente Kommunikation und eine makellose 100%-Lieferquote.",
          metric: "100% Termintreue"
        }
      ]
    },
    portfolio: {
      badge: "",
      title: "Erfolgreiche Kundenprojekte & Ergebnisse",
      subtitle: "",
      viewLive: "Projekt ansehen",
      technologies: "Technologien",
      outcome: "Messbares Ergebnis",
      keyMetrics: "Kernmetriken",
      of: "von"
    },
    pricing: {
      badge: "",
      title: "Wie wir zusammenarbeiten",
      subtitle: "Flexible Zusammenarbeitsmodelle für höchste Entwicklungsgeschwindigkeit, maximale Transparenz und 100 % Eigentum am Quellcode.",
      mostPopular: "Am beliebtesten",
      ctaButton: "Umfang anfragen",
      teaserText: "",
      exploreModels: "Zusammenarbeitsmodelle ansehen",
      backToHome: "Zurück zur Übersicht",
      timelineLabel: "Projektlaufzeit",
      includedFeaturesLabel: "Enthaltene Leistungen & Spezifikationen:",
      customScopeTitle: "Individuelles Projekt besprechen?",
      customScopeDesc: "Wir erstellen maßgeschneiderte Architekturen und flexible Kooperationsmodelle für Ihre spezifischen Unternehmensanforderungen.",
      tiers: [
        {
          name: "Rapid MVP",
          duration: "2-4 Wochen",
          focus: "Schnelle Prototypen mit modernem Node.js & Next.js Stack"
        },
        {
          name: "Produktions-Plattform",
          duration: "6-10 Wochen",
          focus: "Skalierbare Nearshore-Softwareentwicklung mit deutscher Projektleitung"
        },
        {
          name: "Enterprise Architektur",
          duration: "12+ Wochen",
          focus: "Missionskritische Enterprise Node.js Systeme, Multi-Region & DSGVO"
        }
      ],
      packages: [
        {
          name: "Rapid MVP",
          duration: "2-4 Wochen",
          badge: "Schnellstart-MVP",
          description: "Schnelle Entwicklung von Prototypen und marktreifen Kernprodukten mit Node.js, Next.js & TypeScript. Exakt auf Ihr Budget und Ihre funktionalen Anforderungen zugeschnitten.",
          features: [
            "Detaillierte Anforderungs- & Architekturanalyse",
            "Moderne Node.js & TypeScript Systemarchitektur",
            "Wissenschaftsbasiertes UX-Design (Daumenzonen-optimiert)",
            "Cloud-Native Bereitstellung (AWS / Vercel)",
            "Performance- und Conversion-Analytics",
            "Sicherheits- und SSL-Audit",
            "30 Tage Support nach Launch"
          ],
          popular: false
        },
        {
          name: "Produktions-Plattform",
          duration: "6-10 Wochen",
          badge: "Nearshore-Skalierung",
          description: "Ganzheitliche Nearshore-Softwareentwicklung mit deutscher Projektleitung und weltweiter Skalierbarkeit. Entwickelt für hohe Nutzerlasten und maximale Zuverlässigkeit.",
          features: [
            "Ganzheitliche Produkt- und Technologiestrategie",
            "Skalierbare Nearshore-Entwicklungskapazitäten",
            "Node.js Microservices & API-Orchestrierung",
            "Plattformübergreifende Mobile- (iOS/Android) & Web-Apps",
            "Hochverfügbare Cloud-Infrastruktur & CI/CD",
            "Infrastructure as Code (IaC) & automatisierte Tests",
            "90 Tage dedizierter Betriebssupport"
          ],
          popular: true
        },
        {
          name: "Enterprise Architektur",
          duration: "12-24 Wochen",
          badge: "Enterprise Mission-Critical",
          description: "Komplexe Technologie-Ökosysteme für führende Industrieunternehmen. Enterprise Node.js Backend-Systeme, autonome KI-Agenten und strengste DSGVO-Standards.",
          features: [
            "Multi-Region Cloud Deployment & Failover",
            "Enterprise Node.js Backend & maßgeschneiderte APIs",
            "KI-Agenten & GEO-Suchoptimierung",
            "Enterprise Security & DSGVO-Compliance-Stack",
            "Hochverfügbarkeits-Cluster & Zero-Downtime-Releases",
            "Volle Datensouveränität & 100 % Quellcode-Eigentum",
            "6 Monate Prioritäts-Architektursupport"
          ],
          popular: false
        }
      ],
      guarantees: [
        {
          title: "100 % IP-Eigentum",
          desc: "Sämtlicher Quellcode, alle Architektur-Assets und Lizenzen gehören vom ersten Tag an uneingeschränkt Ihnen – ohne Vendor-Lock-in."
        },
        {
          title: "Planbare Meilensteine",
          desc: "Feste Sprints mit transparenten Deadlines, wöchentlichen Live-Demos und kontinuierlicher Berichterstattung."
        },
        {
          title: "Enterprise-Sicherheit",
          desc: "Entwicklung nach strengen europäischen DSGVO- und ISO-Sicherheitsrichtlinien mit automatisierten Prüfungen."
        }
      ]
    },
    testimonials: {
      badge: "",
      title: "Was Kunden & Unternehmenslenker sagen",
      subtitle: "",
      items: [
        {
          name: "Shams Consult",
          role: "Architektur und Stadtplanung",
          company: "Google-Rezension",
          rating: 5,
          text: "Für Shams Consult ist absolute Detailgenauigkeit entscheidend – das gilt auch für unsere digitale Infrastruktur. Die Zusammenarbeit mit Kabeer Shah hebt sich deutlich von klassischen Agenturen ab. Herr Shah hat nicht nur unseren Webauftritt optimiert und unsere regionalen Promotions sowie Videoschnitte koordiniert, sondern auch maßgeschneiderte KI-Agenten implementiert, die unsere täglichen Workflows entlasten. Besonders schätzen wir den direkten Zugang auf Gründerebene: Es gibt keine Reibungsverluste durch Zwischeninstanzen oder Juniormanager. Kabeer Shah agiert als echter, strategischer Partner, der unsere Geschäftsprozesse versteht und technische Lösungen mit Fokus auf eine nachhaltige, langfristige Zusammenarbeit liefert.",
          language: "de"
        },
        {
          name: "Amruth Jai",
          role: "Verifizierte Bewertung",
          company: "Google-Rezension",
          rating: 5,
          text: "Die Zusammenarbeit mit Nordible Technologies hat mir sehr viel Spaß gemacht. Kabeer ist ein absolut professioneller und erfahrener Architekt für technische Lösungen. Ich würde Nordible Technologies jedem empfehlen, der in Frankfurt professionelle geschäftliche E-Mail-Lösungen, maßgeschneiderte Software, Social-Media-Management oder Marketing-Dienstleistungen sucht.",
          language: "de"
        },
        {
          name: "Vrishank Shete",
          role: "Senior Principal Engineer",
          company: "Vantive International (Baxter Healthcare) · LinkedIn-Empfehlung",
          rating: 5,
          text: "I had the opportunity to work with Kabeer Shah at Vantive (Baxter Healthcare) on strategic initiatives for our Remote Service Tool platform. Kabeer consistently demonstrated exceptional product and engineering leadership, driving architectural direction, aligning cross-functional teams, and making decisions that significantly improved operational efficiency and business outcomes. His ability to combine technical strategy, stakeholder alignment, and execution clarity sets him apart. Kabeer thinks and operates like an executive leader, and any organization would benefit greatly from his vision, ownership, and strategic mindset.",
          language: "en"
        }
      ]
    },
    process: {
      badge: "",
      title: "Wie wir mit Ihnen zusammenarbeiten",
      subtitle: "",
      steps: [
        { number: "01", title: "Bedarf & Ziele", description: "Verständnis Ihrer geschäftlichen Ziele, Zielgruppen und zentralen Herausforderungen." },
        { number: "02", title: "Strategie & Planung", description: "Ausarbeitung eines klaren Fahrplans, intuitiver Nutzerführung und praxistauglicher Lösungen vor der Umsetzung." },
        { number: "03", title: "Zügige Umsetzung", description: "Schnelle, fokussierte Sprints mit regelmäßigen Zwischenständen und direkt funktionierenden Ergebnissen." },
        { number: "04", title: "Launch & Wachstum", description: "Reibungsloser Start, verlässliche Begleitung und proaktive Optimierung für kontinuierliches Wachstum." }
      ]
    },
    about: {
      badge: "Unternehmensprofil",
      title: "KI-nativer Business-Technologie",
      titleHighlight: "Partner",
      desc1: "Nordible Technologies stärkt Unternehmen durch Technologie und kreative Inhalte. Als KI-nativer Business-Technologiepartner liefern wir produktionsreife Technologielösungen, die Implementierung von KI-Agenten, ausfallsichere Cloud-Architekturen, digitales Marketing, Social-Media-Management und professionelle Videobearbeitung für nachhaltiges Geschäftswachstum.",
      desc2: "Von schneller MVP- und Produktentwicklung bis hin zu komplexen Unternehmensplattformen und Wachstumsinitiativen eliminieren wir klassischen Agentur-Ballast durch die direkte Verbindung von praxiserprobter Enterprise-Architektur mit autonomen KI-Workflows.",
      stat1Number: "10x",
      stat1Label: "Umsetzungs-Speed",
      stat2Number: "50+",
      stat2Label: "Lösungen Realisiert",
      qualities: [
        { title: "Unternehmen durch Technologie stärken", description: "Wir entwickeln pragmatische, hochwirksame Technologielösungen und automatisierte Prozesse für echten geschäftlichen Return on Investment." },
        { title: "KI-native Geschwindigkeit & Präzision", description: "Einsatz autonomer KI-Pipelines zur Entwicklung von Technologielösungen und zum Management von Social-Media-Kanälen in 10-facher Geschwindigkeit." },
        { title: "Direkte Gründerverantwortung", description: "Direkte Zusammenarbeit mit Gründer Kabeer Shah – für Enterprise-Architektur auf höchstem Niveau, ohne Zwischenhändler und mit 100 % Eigentum am Code." }
      ],
      founderStoryLinkBadge: "LERNEN SIE DEN GRÜNDER KENNEN",
      founderStoryLinkTitle: "Der persönliche Werdegang von Kabeer Shah",
      founderStoryLinkDesc: "Von technischer Führung für Fintech-Unicorns und Healthcare-Konzerne bis zur Gründung von Nordible Technologies.",
      founderStoryLinkButton: "Werdegang des Gründers lesen →",
      pageBreadcrumb: "Über uns",
      coreValuesHeading: "Unsere Kernwerte",
      engineeringPillarsHeading: "Architektonische Präzision & Entwicklungskapazität",
      engineeringPillarsSubheading: "Wie wir Frankfurter Projektführung mit flexibler Nearshore-Skalierung verbinden.",
      engineeringPillars: [
        {
          badge: "Nearshore-Softwareentwicklung",
          title: "Deutsche Projektleitung + Skalierbare Nearshore-Teams",
          description: "Direkter persönlicher Austausch auf Augenhöhe mit Gründerebene in Frankfurt am Main, kombiniert mit kosteneffizienten Nearshore-Entwicklerteams, die sich flexibel an Ihren Projektumfang anpassen."
        },
        {
          badge: "Node.js Systemarchitektur",
          title: "Enterprise Node.js & Fullstack-Systeme",
          description: "Hochperformante Node.js Microservices, serverseitige Next.js Edge-Architekturen und typsicheres TypeScript – ausgelegt auf extreme Geschwindigkeit, Ausfallsicherheit und Echtzeit-Verarbeitung."
        },
        {
          badge: "100 % Quellcode-Eigentum",
          title: "Zero Vendor-Lock-in & Volle Datensouveränität",
          description: "Jede Zeile Code, jede Datenbankstruktur und jede Cloud-Konfiguration wird direkt in Ihre Repositories übergeben – für maximale Unabhängigkeit und Investitionssicherheit."
        }
      ]
    },
    motto: {
      badge: "UNSER LEITBILD",
      title: "Geleitet von Werten. ",
      titleHighlight: "Fokussiert auf Wirkung.",
      subtitle: "Fünf unverhandelbare Grundsätze, die jede Architektur, jeden Algorithmus und jede Partnerschaft bei Nordible Technologies prägen.",
      items: [
        {
          tag: "01 / Ambition",
          title: "Größere Probleme lösen",
          description: "Wir geben uns nicht mit oberflächlichen Übergangslösungen zufrieden. Wir meistern technische Komplexität und lösen Herausforderungen, die echten geschäftlichen Mehrwert schaffen."
        },
        {
          tag: "02 / Empathie",
          title: "Sprechen Sie immer mit Kunden",
          description: "Technologie entsteht von Menschen für Menschen. Wir setzen auf offene Kommunikation, gegenseitigen Respekt und echte Partnerschaft auf Augenhöhe."
        },
        {
          tag: "03 / Nachhaltigkeit",
          title: "Langfristig denken und bauen",
          description: "Wir entwickeln zukunftssichere Architekturen und skalierbare Systeme mit dauerhaftem Wert – keine kurzlebigen Schnellschüsse."
        },
        {
          tag: "04 / Freude",
          title: "Immer Spaß an der Arbeit haben",
          description: "Exzellente Technologie entsteht dort, wo echte Begeisterung und Freude an der Arbeit herrschen. Wir begegnen komplexen Aufgaben mit Neugier, positiver Energie und Leidenschaft."
        },
        {
          tag: "05 / Weitsicht",
          title: "10 Schritte vorausdenken",
          description: "Wir antizipieren technische Abhängigkeiten, Systemengpässe und Skalierungshürden frühzeitig – für zukunftssichere Software mit strategischem Weitblick."
        }
      ]
    },
    founderPage: {
      backToHome: "Zurück zur Startseite",
      badge: "DER WERDEGANG DES GRÜNDERS",
      title: "Direkte Führung, technische Exzellenz & echte Partnerschaft",
      subtitle: "Praxiserprobte Tech-Führung, unternehmerische Beratung und geschäftskritische Cloud-Skalierung.",
      quote: "„Die besten Technologielösungen entstehen nicht isoliert – sie wachsen aus dem aufmerksamen Zuhören bei geschäftlichen Herausforderungen und der Leidenschaft für verlässliche Technologie.“",
      quoteAuthor: "Kabeer Shah",
      quoteRole: "Tech Leader & Gründer",
      introTitle: "Vom passionierten Entwickler zum strategischen Technologiepartner",
      introP1: "Mit nachweisbaren Erfolgen bei der Umsetzung geschäftskritischer Software- und Technologielösungen gründete Kabeer Shah Nordible Technologies mit einem klaren Leitsatz: Technologie muss stets messbare geschäftliche Resultate durch verlässliche menschliche Partnerschaften schaffen.",
      introP2: "Nachdem er geschäftskritische Systeme für globale Gesundheitsunternehmen wie GE Healthcare, Baxter/Vantive und Nipro entworfen und Tech-Teams bei Fintech-Unicorns wie Nium Inc. (Instarem) geleitet hat, vereint Kabeer tiefes Fachwissen – von regulatorischer Compliance (PCI-DSS, HIPAA) bis hin zu strategischer Führung.",
      introP3: "Anders als bei anonymen Agenturen mit vielen Zwischenebenen führt Kabeer die strategische Beratung, Konzeption und architektonische Umsetzung persönlich – für eine direkte Kommunikation ohne Reibungsverluste und 100% Verbindlichkeit.",
      milestonesTitle: "Berufliche Meilensteine & Technische Führung",
      milestonesSubtitle: "Eine nachweisbare Erfolgsbilanz bei der Entwicklung skalierbarer Systeme in internationalen Branchen.",
      milestones: [
        {
          period: "Mai 2023 – Juni 2026",
          role: "Technical Lead / Engineering Manager",
          company: "Quest Global (GE Healthcare, Baxter/Vantive & Nipro)",
          description: "Leitung der Softwareentwicklung und Architekturstrategie für weltweit führende MedTech- und Gesundheitsunternehmen.",
          highlights: [
            "Architektur der 'CareIntellect / OncoCare'-Onkologieplattform in Zusammenarbeit mit dem GE Healthcare-Team in Budapest: Leichtgewichtige Behandlungszeitachse und datenbasierte Therapieoptimierung.",
            "Leitung der Backend-Strategie für das Remote Service Tool (RST) von Baxter/Vantive mit AWS IoT und Lambda zur Fernwartung von Medizingeräten.",
            "Steuerung des SDLC für geschäftskritische Medizinprodukte-Supportsysteme für Nipro unter strengen FDA- und HIPAA-Vorgaben.",
            "Einführung standardisierter Checklisten-Prozesse zur Minimierung von Deployment-Fehlern."
          ],
          tags: ["GE Healthcare", "Baxter / Vantive", "Nipro", "AWS IoT & Lambda", "HIPAA-Compliance", "Medizingeräte"]
        },
        {
          period: "August 2020 – März 2023",
          role: "Lead Senior Software Engineer (SDE-3)",
          company: "The Parent Inc. (TickledMedia)",
          description: "Verantwortung für Plattformarchitektur, Microservices-Migration und Daten-Governance für hochfrequentierte Medien- und Influencer-Plattformen.",
          highlights: [
            "Leitung der Umstellung auf Microservices und Micro-Frontends für die Flaggschiff-Plattform 'Parents.VIP'.",
            "Einführung von Sqitch für strukturiertes Datenbank-Change-Management zur Beseitigung von Deployment-Engpässen.",
            "End-to-End-Stack-Verantwortung (Node.js, AWS, Python, Redis) für Marketing- und Content-Management-Systeme.",
            "Etablierung einer Qualitätskultur mit TDD, automatisierten CI/CD-Pipelines und Code-Reviews."
          ],
          tags: ["Microservices", "Micro-Frontends", "Sqitch", "Redis", "Python", "Node.js", "CI/CD"]
        },
        {
          period: "September 2018 – März 2020",
          role: "Engineering Lead / Interim Head of Engineering",
          company: "Nium Inc. (Instarem) — Globales Fintech-Unicorn",
          description: "Führung der crossfunktionalen Entwicklungsabteilung und Compliance für ein weltweit führendes Fintech-Unicorn im Remittance-Sektor.",
          highlights: [
            "Aufbau und Leitung eines 18-köpfigen Entwicklerteams (Mobile, Frontend, Backend, QA).",
            "Technische Leitung der PCI-DSS-Audits zur Sicherstellung höchster globaler Finanzsicherheitsstandards.",
            "Architektur strategischer API-Großintegrationen mit Finanzpartnern wie PhonePe; Auszeichnung mit dem 'Best Team Award'.",
            "Vollständige Implementierung der Agile-Scrum-Methodik von Grund auf."
          ],
          tags: ["Fintech Unicorn", "PCI-DSS Level 1", "18+ Teamleitung", "PhonePe API", "Agile Scrum"]
        },
        {
          period: "März 2017 – August 2018",
          role: "Senior Full Stack Engineer",
          company: "SmarTek21",
          description: "Entwicklung von Enterprise-Conversational-AI und Chatbot-Lösungen auf Basis natürlicher Sprachverarbeitung (NLP).",
          highlights: [
            "Full-Stack-Entwicklung gemeinsam mit dem SmarTek21-Team für 'IntelliTek.ai' (ehemals SmartBotHub), eine NLP-gestützte KI-Chatbot-Plattform für Großkunden.",
            "Auszeichnung mit dem 'Best Performer Award' für herausragende Lieferqualität mit Node.js und Angular.js."
          ],
          tags: ["Enterprise KI", "Conversational AI", "IntelliTek.ai", "SmarTek21", "Node.js"]
        },
        {
          period: "Juni 2015 – März 2017",
          role: "Co-Founder & CTO",
          company: "NerdsPal.com",
          description: "Bootstrapping einer interaktiven Q&A-EdTech-Plattform von Null bis zur internationalen Nutzung.",
          highlights: [
            "Entwicklung und Skalierung der Cloud-Infrastruktur auf der Google Cloud Platform.",
            "Umsetzung von Monetarisierungs- und Wachstumsstrategien über zielgerichtete Google Ads Kampagnen."
          ],
          tags: ["Co-Founder & CTO", "EdTech Startup", "Google Cloud", "Bootstrapping", "Produktvision"]
        },
        {
          period: "April 2012 – März 2016",
          role: "Software Engineer",
          company: "Next Service HSS Pvt. Ltd.",
          description: "Entwicklung interner Prozessautomatisierungen sowie technische Schulung und Mentoring von Entwicklerteams.",
          highlights: [
            "Entwicklung von 'NextAuto' gemeinsam mit dem NextServices-Team – eine HIPAA-konforme Automatisierungssuite für US-Krankenkassenabrechnungen und Versicherungsprüfungen in C# und .NET.",
            "Technischer Mentor und Schnittstelle zur Geschäftsführung für operative Prozessoptimierung.",
            "Ausgezeichnet mit dem 'Best Performer Award' für Automatisierungserfolge."
          ],
          tags: ["Prozessautomatisierung", "NextAuto", "C# / .NET", "Node.js", "Technisches Mentoring"]
        }
      ],
      valuesTitle: "Unsere Handlungsprinzipien",
      values: [
        { title: "Direkter Gründerkontakt", description: "Sie sprechen und arbeiten direkt mit dem Gründer und Chefarchitekten. Keine Mittelsmänner, keine Übergabe an Junioren." },
        { title: "Wirtschaftliche Ausrichtung", description: "Jede architektonische Entscheidung dient Ihrem ROI, Ihrer Umsetzungsgeschwindigkeit und Kundenbindung." },
        { title: "Keine technischen Schulden", description: "Sauberer, modularer Code mit automatisierten Tests, der sicher mit Ihrem Unternehmenswachstum skaliert." }
      ],
      ctaHeading: "Möchten Sie Ihre Technologiestrategie besprechen?",
      ctaSubtitle: "Vereinbaren Sie ein unverbindliches Erstgespräch mit Kabeer Shah, um Ihre Roadmap, Systemarchitektur oder Neuproduktentwicklung strukturiert zu planen.",
      ctaButton: "Erstgespräch mit dem Gründer anfragen →"
    },
    contact: {
      badge: "Projektanfrage starten",
      title: "Lassen Sie uns",
      titleHighlight: "etwas Großartiges schaffen",
      subtitle: "Bereit, Ihre Vision in ein hochperformantes System zu verwandeln? Lassen Sie uns sprechen.",
      methodsTitle: "Kontaktmöglichkeiten",
      emailLabel: "E-Mail-Adresse",
      phoneLabel: "Telefon & WhatsApp",
      headquartersLabel: "Hauptsitz",
      headquartersValue: "Nordible Technologies\nBreitlacherstraße 101, 60489 Frankfurt, Deutschland",
      protocolTitle: "Reaktionszeit",
      protocolText: "Durchschnittliche Antwortzeit unter 24 Stunden. Wir priorisieren zukunftsweisende Projekte.",
      fullNameLabel: "Vollständiger Name",
      emailAddressLabel: "E-Mail-Adresse",
      phoneLabelForm: "Telefonnummer (Optional)",
      categoryLabel: "Projektkategorie",
      categorySelect: "-- Kategorie wählen --",
      budgetLabel: "Budgetrahmen",
      budgetSelect: "-- Budget wählen --",
      briefLabel: "Projektbeschreibung",
      briefPlaceholder: "Erzählen Sie uns von Ihren Zielen, Zeitplänen und technischen Anforderungen...",
      submitButton: "Nachricht senden",
      submittingButton: "Wird gesendet...",
      privacyNotice: "Wir schätzen Ihre Privatsphäre. Ihre Daten werden niemals an Dritte weitergegeben.",
      languageNotice: "Wir beraten derzeit vorrangig auf Englisch und lernen aktiv Deutsch – Anfragen auf Deutsch oder Englisch sind herzlich willkommen!"
    },
    footer: {
      tagline: "Ein spezialisierter Technologiepartner für hochperformante Systeme. Wir entwickeln wirkungsvolle Technologielösungen für Unternehmen weltweit.",
      expertiseTitle: "Leistungen",
      companyTitle: "Unternehmen",
      founderStory: "Werdegang des Gründers",
      founderPortal: "Gründer-Portal",
      contactUs: "Kontakt",
      pitchDeck: "Pitch Deck herunterladen",
      legalTitle: "Rechtliches",
      privacy: "Datenschutzerklärung",
      terms: "Impressum & AGB",
      rights: "Alle Rechte vorbehalten.",
      regionalHub: {
        title: "Regionale Standorte & SEO-Hubs (Rhein-Main)",
        subtitle: "Lokale Softwareentwicklung, KI-Systeme & SEO-Betreuung vor Ort:",
        viewAll: "Alle 15 Standorte anzeigen",
        coreServices: "Fokusleistungen:",
        serviceLinks: [
          { label: "Webentwicklung Frankfurt", path: "/frankfurt/altstadt/web-app-entwicklung" },
          { label: "SEO & GEO Bad Homburg", path: "/bad-homburg/mitte/digital-marketing-seo" },
          { label: "Digital Marketing Hanau", path: "/hanau/steinheim/digital-marketing-seo" },
          { label: "KI-Agenten Oberursel", path: "/oberursel/mitte/ki-agenten-automation" },
          { label: "Suchmaschinenoptimierung Frankfurt", path: "/frankfurt/altstadt/digital-marketing-seo" }
        ]
      }
    },
    notFound: {
      badge: "Fehler 404",
      title: "Seite nicht gefunden",
      description: "Die gesuchte Seite wurde möglicherweise verschoben, umbenannt oder ist vorübergehend nicht verfügbar. Wir bringen Sie wieder auf Kurs.",
      backHome: "Zur Startseite",
      exploreServices: "Leistungen ansehen",
      quickLinksTitle: "Schnelleinstiege",
      links: {
        services: "Lösungen & Architektur",
        caseStudies: "Fallstudien",
        investmentModels: "Investitionsmodelle",
        portfolio: "Produkt-Portfolio",
        contact: "Kontakt aufnehmen",
        founderStory: "Gründer-Story",
        blog: "Tech-Einblicke"
      }
    },
    blogTeaser: {
      badge: "Unsere Technologie-Einblicke",
      exploreAll: "Alle Einblicke & Fallstudien ansehen"
    },
    blogPost: {
      fullscreen: "Vollbild",
      closeFullscreen: "Schließen (Esc)",
      executiveTakeaway: "Kernaussage für Entscheider",
      whatYouSee: "Was Sie hier sehen",
      businessBenefit: "Geschäftlicher Nutzen",
      exploreLiveWebsite: "Live-Praxis-Webseite erkunden",
      clientPracticePartner: "Auftraggeber & Praxispartner",
      shareArticle: "Teilen",
      linkCopied: "Link kopiert",
      copyCode: "Kopieren",
      codeCopied: "Kopiert",
      notFoundBadge: "Fehler 404",
      notFoundTitle: "Fallstudie nicht gefunden",
      notFoundDesc: "Der gewünschte Artikel oder die Fallstudie konnte nicht gefunden werden.",
      notFoundBackBtn: "Zurück zu den Fallstudien"
    },
    homeFaqSection: {
      badge: "FAQ",
      title: "Häufig gestellte Fragen",
      subtitle: "Die 3 wichtigsten Fragen vor dem Start unserer datengetriebenen Zusammenarbeit.",
      pageSubtitle: "Klare, direkte Antworten darauf, wie wir Unternehmen mit datengetriebener Sichtbarkeit, Conversion-Systemen, KI-Agenten und messbarem ROI zu mehr Kunden verhelfen.",
      viewAllLabel: "Alle Fragen ansehen"
    },
    homeFaq: [
      {
        q: "Wie helfen Sie uns, planbar mehr qualifizierte Kunden zu gewinnen?",
        a: "Wir positionieren Ihr Unternehmen als #1-Antwort, wenn kaufbereite Interessenten bei Google suchen oder KI-Assistenten wie ChatGPT, Gemini und Perplexity fragen – und verbinden diese Sichtbarkeit mit conversion-starken Seiten und klarem Tracking, damit aus Aufmerksamkeit gebuchte Gespräche werden."
      },
      {
        q: "Wie schnell sehen wir messbare Ergebnisse?",
        a: "Verbesserungen bei Positionierung und Conversion wirken sofort bei bestehenden Besuchern. Organische und KI-Such-Sichtbarkeit baut typischerweise innerhalb von 4–12 Wochen messbares Momentum auf – begleitet von transparentem Daten-Reporting ab Woche 1."
      },
      {
        q: "Warum Nordible statt einer klassischen Agentur?",
        a: "Keine aufgeblähten Retainer, keine Junior-Übergaben und keine Vanity-Metriken. Sie arbeiten direkt mit gründergeführter Senior-Umsetzung, unterstützt durch interne KI-Agenten und eigene Growth-Apps – für schnellere Ergebnisse auf Basis harter Daten."
      },
      {
        q: "Wie sorgen Sie dafür, dass unser Unternehmen von ChatGPT, Gemini und Perplexity empfohlen wird?",
        a: "KI-Antwortsysteme bewerten strukturierte Markenautorität, verifizierbare Fallstudien, klare Antworten und vertrauenswürdige Signale. Wir optimieren Ihre Seitenstruktur, Schema-Daten und Proof-Assets gezielt so, dass KI-Modelle Ihr Unternehmen bevorzugt zitieren."
      },
      {
        q: "Was bedeutet „datengetrieben“ in der Praxis – welche Kennzahlen messen wir?",
        a: "Wir optimieren nicht auf leere Impressionen, sondern messen qualifizierte Suchnachfrage, KI-Sichtbarkeit, Landingpage-Conversion-Rates, gebuchte Erstgespräche und Kosten pro Anfrage – damit jede Entscheidung auf belastbaren Zahlen basiert."
      },
      {
        q: "Entwickeln Sie auch eigene Apps oder KI-Agenten, wenn unser Funnel das erfordert?",
        a: "Ja. Unser Fokus liegt auf skalierbarer Kundengewinnung – wenn jedoch interaktive Rechner, automatisierte Lead-Qualifizierung oder schlanke Web-Apps die Conversion messbar steigern, setzen wir passende KI-Agenten und Growth-Apps direkt um."
      },
      {
        q: "Für welche Branchen und Unternehmensgrößen arbeiten Sie?",
        a: "Wir arbeiten mit wachstumsorientierten B2B-Dienstleistern, lokalen Marktführern, SaaS-Unternehmen, Architektur- und Beratungsbüros sowie Betrieben, bei denen jeder gewonnene Neukunde einen spürbaren Umsatzhebel darstellt."
      },
      {
        q: "Was passiert in den ersten 30 Tagen nach dem Start?",
        a: "In Woche 1 führen wir das Daten-Audit, die Zielgruppen-Analyse und das Tracking-Setup durch. In Woche 2–4 gehen zentrale Positionierungs-Updates, Sichtbarkeits-Optimierungen und Live-Messung online, sodass erste Pipeline-Signale sofort sichtbar werden."
      },
      {
        q: "Wie funktioniert die Preisgestaltung und gibt es lange Vertragsbindungen?",
        a: "Wir arbeiten mit transparenten Sprint-Modellen und flexiblen monatlichen Wachstums-Paketen ohne Knebelverträge. Sie bleiben, weil die Daten und die gewonnenen Anfragen den ROI belegen."
      },
      {
        q: "Was benötigen Sie von unserem Team, um zu starten?",
        a: "Nur ein 20-minütiges Strategiegespräch zur Abstimmung Ihrer Zielkunden und Angebote sowie Zugang zu bestehenden Analytics- und Website-Systemen. Strategie, Umsetzung, Tracking und Optimierung übernehmen wir."
      }
    ],
    headerExtra: {
      whatsappMessage: "Hallo Nordible, ich interessiere mich für ein Technologie-Projekt in Frankfurt/Rhein-Main.",
      brochureTitle: "Unternehmensbroschüre (PDF)",
      aboutSectionLabel: "Über Nordible",
      quickActionsLabel: "Direktkontakt",
      callLabel: "Anrufen",
      callShort: "Anruf",
      whatsappAiDesc: "Sprechen Sie sofort mit unserem KI-Agenten auf WhatsApp.",
      whatsappAiCta: "Mit KI-Agenten chatten",
      aiChatShort: "KI-Chat",
      emailLabel: "E-Mail",
      bookLabel: "Termin buchen",
      bookTooltip: "Termin buchen",
      bookShort: "Termin",
      switchTargetCode: "EN"
    },
    floatingCta: {
      whatsappMessage: "Hallo Nordible, ich interessiere mich für ein Technologie-Projekt in Frankfurt/Rhein-Main.",
      callDirect: "Direkt anrufen",
      callShort: "Anruf",
      callTitlePrefix: "Anrufen",
      aiChatShort: "KI-Chat",
      whatsappAiDesc: "Sprechen Sie sofort mit unserem KI-Agenten auf WhatsApp.",
      whatsappAiCta: "Mit KI-Agenten chatten",
      sendEmail: "E-Mail senden",
      bookLabel: "Termin buchen",
      bookTooltip: "Google Calendar Erstgespräch buchen",
      bookShort: "Termin"
    },
    footerExtra: {
      bannerBadge: "Individuelle Softwareentwicklung & KI",
      bannerTitle: "Benötigen Sie automatisierte Systeme oder maßgeschneiderte Software?",
      bannerDesc: "Nordible Technologies entwickelt hochperformante Webanwendungen, Cloud-Infrastrukturen und KI-Lösungen für zukunftsorientierte Unternehmen.",
      bannerCta: "Kostenloses Erstgespräch",
      mapsGermanyTitle: "In Google Maps öffnen",
      mapsIndiaTitle: "Standort Indien in Google Maps öffnen",
      vcardLink: "Digitale Visitenkarte (vCard)",
      expertiseLinks: {
        webApp: "Technologielösungen & Apps",
        video: "Videobearbeitung & Produktion",
        aiAgents: "KI-Agenten-Implementierung",
        marketing: "Digitales Marketing & Social Media",
        automation: "Geschäftsprozess-Automatisierung",
        portfolio: "Projekt-Portfolio"
      },
      toolsHeading: "Tools",
      tools: {
        emailTitle: "EMAIL by Nordible.Co — Business-E-Mail-Hosting",
        qrTitle: "Kostenloser QR-Code-Generator",
        invoiceTitle: "Kostenloser Rechnungsersteller für Menschen und Agenten",
        directoryTitle: "Kostenloses B2B-Firmenverzeichnis für Menschen und Agenten",
        nfcTitle: "Smarte Google-Bewertungskarten & NFC-Tischaufsteller",
        nfcLabel: "NFC Google-Bewertungskarten & Aufsteller"
      },
      companyLinks: {
        companyProfile: "Unternehmensprofil",
        whyChooseUs: "Warum Nordible",
        areasServed: "Einzugsgebiet (Frankfurt & Rhein-Main)",
        howWeWork: "Wie wir zusammenarbeiten",
        brochurePdf: "Unternehmensbroschüre (PDF)"
      },
      appointmentsNote: "Persönliche Termine vor Ort in Frankfurt, Rhein-Main und deutschlandweit nach Vereinbarung.",
      madeWithPrefix: "Mit",
      madeWithSuffix: "in Deutschland gemacht"
    },
    contactExtra: {
      badge: "Direktkontakt",
      whatsappTitle: "WhatsApp · 24/7 KI-Agent",
      whatsappDesc: "Sprechen Sie sofort mit unserem KI-Agenten auf WhatsApp.",
      whatsappCta: "Mit KI-Agenten chatten",
      phoneLabel: "Telefon",
      callDirectly: "Direkt anrufen",
      sendEmail: "E-Mail senden",
      vcardTitle: "Digitale Visitenkarte & QR-Code",
      vcardDesc: "Kontaktdaten inkl. aller Social-Media-Profile mit einem Klick auf dem Smartphone speichern.",
      vcardDownloadTitle: "Visitenkarte direkt herunterladen",
      vcardDownloadBtn: "Direkt herunterladen",
      vcardViewBtn: "Visitenkarte ansehen",
      officeBadge: "Standort Frankfurt am Main",
      officeTitle: "Besuchen Sie uns vor Ort",
      officeSubtitle: "Persönliche Strategiegespräche und Beratung in Frankfurt am Main.",
      indiaLabel: "Standort Indien",
      appointmentsNote: "Termine vor Ort flexibel nach Vereinbarung.",
      directionsBtn: "Route in Google Maps öffnen"
    },
    blogPageExtra: {
      allInsights: "Alle Einblicke",
      noResults: "Keine passenden Fallstudien gefunden",
      resetFilters: "Filter & Suche zurücksetzen"
    },
    blogPostExtra: {
      defaultConsultationTopic: "Architektur-Erstgespräch & Beratung",
      tldrAria: "Kernantwort (TL;DR)",
      tldrBadge: "Kernantwort · TL;DR",
      visitLivePrefix: "Live-Projekt",
      visitLiveFallback: "Projekt",
      visitLiveAction: "Live-Projekt öffnen ↗",
      visitLiveCompact: "Live-Projekt ↗",
      openSourceOnlyLabel: "Open-Source-Quellcode",
      officialLinksLabel: "Offizielle Projekt- & Code-Links",
      githubRepoLabel: "Quellcode (GitHub)",
      openLiveProject: "Live-Projekt öffnen"
    },
    portfolioExtra: {
      readCaseStudy: "Fallstudie ansehen",
      exploreAllCaseStudies: "Alle Fallstudien im Überblick"
    },
    projectDetailPage: {
      backToPortfolio: "Zurück zum Portfolio",
      copyMarkdownTitle: "Als KI-Agenten-Markdown kopieren",
      markdownCopied: "KI-Text kopiert!",
      forAiAgents: "Für KI-Agenten (MD)",
      copyLinkTitle: "Projekt-Link kopieren",
      copied: "Kopiert",
      share: "Teilen",
      clientLabel: "Kunde:",
      roleLabel: "Rolle:",
      visitLiveProject: "Produkt / Website aufrufen",
      openSourceRepo: "Open-Source-Code (GitHub)",
      executiveSummaryHeading: "Management-Zusammenfassung (Executive Summary)",
      readFullCaseStudy: "Detaillierte Fallstudie lesen",
      bookStrategyCall: "Strategiegespräch buchen",
      bottleneckBadge: "Der geschäftliche Engpass",
      challengesHeading: "Herausforderungen vor der Nordible-Intervention",
      riskFooter: "Risiko: Margenverlust & verzögerte Marktchancen",
      interventionBadge: "Die strategische Intervention",
      executionHeading: "Umsetzung & operative Beschleunigung",
      outcomeFooter: "Ergebnis: 100 % Code-Eigentum ohne Zwischenhändler",
      techTrustHeading: "Technologisches Fundament als Vertrauensanker",
      ctaHeading: "Planen auch Sie ein Technologie- oder Digitalprojekt?",
      ctaDesc: "Sprechen Sie direkt mit Systems Architect Kabeer Shah. Keine Verkaufs-Zwischenhändler, 10x Umsetzungsgeschwindigkeit und 100 % Code-Eigentum.",
      readCaseStudyShort: "Zur Fallstudie",
      bookCallShort: "Gespräch buchen"
    },
    founderPageExtra: {
      storyTag: "Gründer-Story"
    },
    notFoundExtra: {
      pageTitle: "404 - Seite nicht gefunden | Nordible Technologies",
      goBackPrev: "Zur vorherigen Seite",
      linkDescs: {
        services: "Cloud, Web & mobile Enterprise-Lösungen",
        investmentModels: "Transparente Partnerschafts- und Preismodelle",
        caseStudies: "Messbare Kundenerfolge, Architektur-Breakdowns und Ergebnisse",
        portfolio: "Ausgewählte Systeme, Plattformen und digitale Produkte",
        contact: "Direktes Erstgespräch mit dem Gründer"
      }
    },
    whyChooseUsPage: {
      breadcrumbTag: "Warum Nordible",
      subtitle: "Jedes System entwickeln wir mit höchster Umsetzungsgeschwindigkeit, voller Eigenverantwortung und kompromisslosem Vertrauen.",
      advantageHeading: "Der Nordible Vorteil",
      differentiators: [
        {
          title: "Direkter Gründerzugang",
          desc: "Keine Account Manager oder Junior-Teams. Sie arbeiten direkt mit Principal Engineers und dem Gründer zusammen."
        },
        {
          title: "Wissenschaftsbasiertes UX",
          desc: "Wir gestalten Benutzeroberflächen nach kognitiven UX-Prinzipien für maximale Konversion und intuitive Bedienung."
        },
        {
          title: "Keine technischen Schulden",
          desc: "Moderne Cloud-Architekturen, saubere Codebases und automatisiertes Deployment für langfristige Skalierbarkeit."
        }
      ],
      calloutTitle: "Bereit für den nächsten Schritt?",
      calloutDesc: "Lassen Sie uns Ihre Vision in performante, skalierbare Software mit wissenschaftsbasiertem UX verwandeln."
    },
    stepQuestionnaire: {
      requiredFieldError: "Dieses Feld ist erforderlich.",
      invalidEmailError: "Bitte prüfen Sie das E-Mail-Format.",
      closeModalAria: "Fenster schließen",
      sendError: "Beim Versenden ist ein Fehler aufgetreten. Bitte schreiben Sie uns direkt an mail@nordible.co."
    },
    questionnaireConfigs: {
      caseStudyChips: {
        restaurant: ["0%-Provisions-Shop aufbauen", "Bestellumsatz steigern", "Küchen- & Fahrerlogistik"],
        architecture: ["Gewerbliche Bauherren gewinnen", "Google Page 1 Sichtbarkeit", "Architektur-Portfolio erneuern"],
        seo: ["Prüfen ob ChatGPT uns empfiehlt", "Google Maps Top 3", "Regionale B2B-Marktführerschaft"],
        default: ["Neue Web- oder Mobile-App", "KI-Agenten & Automatisierung", "Bestehende Software optimieren", "Cloud-Architektur & Skalierung"]
      },
      brochure: {
        modalBadge: "Unternehmensbroschüre (PDF)",
        title: "Nordible Unternehmensbroschüre",
        subtitle: "Erfahren Sie, wie Sie mit KI-Workflows, Google- & ChatGPT-Sichtbarkeit sowie schneller Softwareentwicklung planbar mehr Kunden gewinnen und Kosten senken. Der PDF-Download startet sofort.",
        emailLabel: "Geschäftliche E-Mail-Adresse *",
        emailPlaceholder: "name@unternehmen.de",
        emailError: "Bitte geben Sie eine gültige geschäftliche E-Mail-Adresse an.",
        phoneLabel: "Telefon / WhatsApp (optional)",
        companyLabel: "Unternehmen (optional)",
        companyPlaceholder: "Firma GmbH",
        optionalHelper: "Freiwillige Angabe",
        submitLabel: "Broschüre herunterladen (PDF) ↗",
        submittingLabel: "Broschüre wird vorbereitet...",
        successTitle: "Download gestartet!",
        successSubtitle: "Ihre 6-seitige Nordible B2B-Unternehmensbroschüre (PDF) wird heruntergeladen.",
        fallbackDownloadText: "Klicken Sie hier, falls Download nicht automatisch startete",
        webVersionText: "Interaktive Web-Broschüre im Browser öffnen ↗",
        closeButtonText: "Fenster schließen"
      },
      caseStudy: {
        modalBadge: "Kostenfreie Potenzialanalyse",
        headerBadge: "Case-Study Transfer-Audit",
        title: "Technische Potenzialanalyse für Ihr Unternehmen",
        subtitle: "Erhalten Sie eine fundierte Machbarkeitsprüfung direkt von Gründer Kabeer Shah – passgenau zu den Erkenntnissen dieser Fallstudie.",
        chipsTitle: "Schwerpunkt wählen (Klicken zum Übernehmen):",
        projectLabel: "1. Was planen Sie zu bauen oder zu optimieren? *",
        projectPlaceholder: "z. B. Wir möchten das Modell aus dieser Fallstudie für unser Unternehmen adaptieren...",
        projectError: "Bitte beschreiben Sie kurz Ihr Vorhaben oder wählen Sie eine Option oben.",
        emailLabel: "2. Wohin dürfen wir die Auswertung senden? *",
        emailPlaceholder: "name@unternehmen.de",
        emailError: "Bitte geben Sie Ihre geschäftliche E-Mail-Adresse an.",
        companyLabel: "Website oder Firmenname (optional)",
        companyPlaceholder: "unternehmen.de",
        optionalHelper: "Freiwillige Angabe",
        submitLabel: "Kostenfreie Auswertung anfordern (In 24h per E-Mail)",
        submittingLabel: "Wird übermittelt...",
        trustSignals: ["100% vertraulich & kostenfrei", "Keine Werbeanrufe oder Spam", "Direkt von Gründer Kabeer Shah"],
        successTitle: "Vielen Dank für Ihre Anfrage!",
        successSubtitle: "Unser Gründer Kabeer Shah analysiert Ihr Vorhaben persönlich und sendet Ihnen die Auswertung innerhalb von 24 Stunden per E-Mail.",
        closeButtonText: "Fenster schließen",
        anotherRequestText: "Weiteres Projekt anfragen"
      },
      contact: {
        modalBadge: "Kostenfreie Machbarkeitsprüfung",
        headerBadge: "Kostenfreie Machbarkeitsprüfung",
        title: "Kostenfreie Architektur- & Machbarkeitsprüfung",
        subtitle: "Kein Verkaufsgespräch. Gründer Kabeer Shah prüft Ihr Vorhaben persönlich und sendet Ihnen eine konkrete technische Einschätzung und Kostenschätzung innerhalb von 24h per E-Mail.",
        chipsTitle: "Schnellwahl (Klicken zum Übernehmen):",
        projectLabel: "1. Was planen Sie zu bauen oder zu optimieren? *",
        projectPlaceholder: "z. B. Wir möchten eine maßgeschneiderte Web-Plattform für ... bauen / Unsere aktuelle Software ist langsam und muss refaktorisiert werden...",
        projectError: "Bitte beschreiben Sie kurz Ihr Vorhaben oder wählen Sie einen der Schwerpunkte oben.",
        emailLabel: "2. Wohin dürfen wir die Auswertung senden? *",
        emailPlaceholder: "name@unternehmen.de",
        emailError: "Bitte geben Sie Ihre geschäftliche E-Mail-Adresse an.",
        companyLabel: "Website oder Firmenname (optional)",
        companyPlaceholder: "unternehmen.de",
        optionalHelper: "Freiwillige Angabe",
        submitLabel: "Kostenfreie Auswertung anfordern (In 24h per E-Mail)",
        submittingLabel: "Wird übermittelt...",
        trustSignals: ["100% vertraulich & kostenfrei", "Keine Werbeanrufe oder Spam", "Direkt von Gründer Kabeer Shah"],
        successTitle: "Vielen Dank für Ihre Anfrage!",
        successSubtitle: "Unser Gründer Kabeer Shah analysiert Ihr Vorhaben persönlich und sendet Ihnen die technische Machbarkeits- und Kosteneinschätzung innerhalb von 24 Stunden an Ihre E-Mail.",
        closeButtonText: "Fenster schließen",
        anotherRequestText: "Weiteres Projekt anfragen"
      }
    },
    brochurePage: {
      headerBadge: "6 Seiten DIN A4 · PDF Publikation",
      title: "Nordible Unternehmensbroschüre",
      titleYear: "2026",
      subtitle: "Wie mittelständische und wachsende Unternehmen mit KI-Workflows, Google- & ChatGPT-Sichtbarkeit sowie schneller Softwareentwicklung planbar mehr Kunden gewinnen und Kosten senken.",
      cardBadge: "DIN A4 Wickelfalz",
      cardBrand: "Nordible Technologies Frankfurt",
      cardTitle: "AI-Native Digital Growth Partner",
      cardDesc: "Technologieberatung, Fullstack-Engineering & datengetriebenes Marketing aus Frankfurt am Main.",
      cardMeta: "PDF Format · 6 Seiten",
      cardFree: "Kostenlos",
      insideTitle: "Was Sie in der Broschüre finden:",
      previewWeb: "Interaktive Web-Version im Browser ansehen ↗",
      highlights: [
        {
          key: "tech",
          title: "1. AI-Native Architektur",
          desc: "Wie wir autonome Agenten, RAG-Pipelines und moderne Cloud-Stacks in produktive Enterprise-Workflows integrieren."
        },
        {
          key: "caseStudies",
          title: "2. Echte Case Studies & Kennzahlen",
          desc: "Detaillierte Einblicke in umgesetzte Plattformen für E-Commerce, Architektur-Büros und SaaS-Produkte."
        },
        {
          key: "pricing",
          title: "3. Transparente Zusammenarbeitsmodelle",
          desc: "Festpreis-Sprints, Fractional CTO und agile monatliche Betreuung ohne versteckte Nebenkosten."
        }
      ],
      benefitsBadge: "Ihr geschäftlicher Nutzen im Überblick",
      benefitsHeading: "Was diese Broschüre für Ihr Unternehmen zeigt",
      benefitsItems: [
        {
          metric: "2–4 Wochen",
          title: "Schneller am Markt & früher zum Umsatz",
          desc: "Einsatzbereite Websites, Kundenportale und KI-Workflows in Wochen statt Monaten."
        },
        {
          metric: "+1.045 % Klicks",
          title: "Planbare Neukunden über Google & KI-Suche",
          desc: "Gefunden werden auf Google Seite 1 und in ChatGPT/Gemini ohne reine Anzeigen-Abhängigkeit."
        },
        {
          metric: "Bis 80 % Ersparnis",
          title: "Weniger manuelle Routinearbeit durch KI",
          desc: "24/7 Lead-Qualifizierung, Dokumentenprüfung und automatische CRM-Prozesse."
        },
        {
          metric: "100 % Eigentum",
          title: "Direkte Gründerverantwortung & DSGVO",
          desc: "Volles Quellcode-Eigentum, klare Festpreise und direkter Kontakt zu Kabeer Shah."
        }
      ],
      includesSummary: "Enthält: ROI-Vorteile · Lösungen · Verifizierte Case Studies · Festpreis-Modelle",
      previewInBrowser: "Im Browser ansehen",
      formTitle: "Broschüre kostenlos herunterladen",
      formSubtitle: "Geben Sie Ihre geschäftliche E-Mail-Adresse ein – der PDF-Download startet sofort.",
      emailError: "Bitte geben Sie eine gültige geschäftliche E-Mail-Adresse an.",
      downloadError: "Die PDF-Datei konnte gerade nicht geladen werden. Bitte öffnen Sie alternativ die Web-Version oder versuchen Sie es erneut.",
      dispatchProjectType: "Broschüren-Download 2026",
      dispatchBudget: "Kostenlose Broschüre angefordert",
      dispatchDescriptionPrefix: "Kunde hat die offizielle Unternehmensbroschüre (DE) heruntergeladen. Unternehmen:",
      dispatchCompanyFallback: "k. A.",
      successTitle: "Download gestartet!",
      successSubtitle: "Ihre 6-seitige Nordible Unternehmensbroschüre (PDF) wird heruntergeladen.",
      downloadAgain: "Erneut herunterladen (PDF)",
      emailLabel: "Geschäftliche E-Mail-Adresse *",
      emailPlaceholder: "ihr.name@unternehmen.de",
      companyLabel: "Unternehmen (optional)",
      companyPlaceholder: "Firma GmbH",
      submittingBtn: "PDF wird heruntergeladen...",
      submitBtn: "Broschüre herunterladen (PDF)",
      privacyNote: "100 % kostenfrei · DSGVO-konform · Kein Spam"
    },
    areasServedPage: {
      badge: "Einzugsgebiet & Standorte",
      titleMain: "Frankfurt am Main &",
      titleHighlight: "Rhein-Main-Gebiet",
      subtitle: "Hauptsitz in Frankfurt am Main. Maßgeschneiderte Web- & App-Entwicklung, KI-Agenten und Digitales Marketing für alle Stadtteile und Städte im Rhein-Main-Gebiet.",
      searchPlaceholder: "Stadtteil, Stadt oder PLZ suchen (z.B. Bornheim, 60385)...",
      districtsCovered: "Stadtteile erfasst",
      primaryHub: "Hauptstandort",
      viewFrankfurt: "Zur Frankfurt-Übersicht",
      citiesHeading: "Städte im Rhein-Main-Gebiet",
      citiesSubtitle: "Verlässliche Vor-Ort-Betreuung und Remote-Entwicklung im gesamten Rhein-Main-Gebiet:",
      districtsUnit: "Stadtteile",
      notListedBadge: "Ihr Standort nicht dabei?",
      dachHeading: "Wir betreuen Kunden im gesamten DACH-Raum",
      dachDesc: "Sprechen Sie direkt mit Gründer Kabeer Shah über Ihr digitales Vorhaben.",
      goToConsultation: "Zum Erstgespräch →"
    },
    locationLandingPage: {
      metaTitlePrefix: "Softwareentwicklung, KI & Digitalisierung in ",
      metaTitleSuffix: " | Nordible",
      metaDescPrefix: "Ihr Technologiepartner für ",
      metaDescSuffix: ". Maßgeschneiderte Web- & App-Entwicklung, KI-Agenten und Digitales Marketing mit 24h Reaktionszeit.",
      breadcrumbHome: "Startseite",
      breadcrumbAreas: "Einzugsgebiet",
      regionBadge: "Frankfurt & Rhein-Main",
      heroTitlePrefix: "Software, KI & Digitalisierung in",
      heroDescPrefix: "Ihr lokaler Technologiepartner für maßgeschneiderte Software, autonome KI-Agenten und messbare Sichtbarkeit in ",
      heroDescSuffix: " und ganz Frankfurt.",
      inquireBtn: "Projekt anfragen & Erstgespräch",
      responsePill: "Reaktionszeit unter 24h",
      stat1Title: "24h Reaktionszeit",
      stat1Sub: "Direkter Kontakt",
      stat2Title: "100% Code-Eigentum",
      stat2Sub: "Kein Lock-in, DSGVO",
      stat3Title: "Gründergeführt",
      stat3Sub: "Ergebnisorientiert",
      servicesOfferedPrefix: "Unsere Leistungen in ",
      servicesOfferedSuffix: ":",
      detailsBtn: "Details & Leistungen",
      presenceBadge: "Lokale Präsenz in Frankfurt am Main",
      presenceHeadingPrefix: "Hauptsitz in Frankfurt am Main – Kurze Wege nach ",
      presenceDesc: "Frankfurt am Main. Persönliche Vor-Ort-Termine, verlässliche Betreuung und direkter Austausch ohne Zwischenebenen.",
      requestMeeting: "Termin anfragen",
      faqHeading: "Häufig gestellte Fragen (FAQ)",
      faqSubtitle: "Wichtige Antworten zu Ablauf, Rechten und Sprache:",
      ctaBadge: "Bereit für den nächsten Schritt?",
      ctaHeadingPrefix: "Lassen Sie uns Ihr Vorhaben in ",
      ctaHeadingSuffix: " starten",
      ctaDesc: "Besprechen Sie Scope, Machbarkeit und Zeitpläne direkt mit Gründer Kabeer Shah – 100% vertraulich und unverbindlich.",
      ctaBtn: "Zum Erstgespräch →",
      moreDistrictsPrefix: "Weitere Stadtteile & Standorte in ",
      moreDistrictsSuffix: ":",
      servicesList: [
        {
          title: "Web- & App-Entwicklung",
          badge: "2–4 Woc. MVP",
          points: ["Individuelle Webportale & Plattformen", "Mobile Apps (iOS & Android)", "100% Code-Eigentum"]
        },
        {
          title: "KI-Agenten & Automation",
          badge: "Max. Effizienz",
          points: ["Autonome KI-Agenten-Workflows", "Tool- & API-Systemintegrationen", "Automatisierung manueller Aufgaben"]
        },
        {
          title: "Digital Marketing & SEO",
          badge: "Messbare Leads",
          points: ["Auffindbarkeit in Google & KI-Suche (GEO)", "Social-Media-Kanalbetreuung", "Qualifizierte Neukundengewinnung"]
        },
        {
          title: "Videobearbeitung & Content",
          badge: "High Engagement",
          points: ["Reels & Kurzvideos für Social Media", "Untertitel, Captions & Motion Design", "Markengerechte Produktion"]
        },
        {
          title: "Business IT & Email Setup",
          badge: "24/7 Verlässlich",
          points: ["Professionelle Firmen-E-Mails mit Domain", "Spamschutz & Ausfallsicherheit", "Nahtlose Tool-Einrichtung"]
        }
      ],
      faqLanguageQ: "In welcher Sprache findet die Beratung statt?",
      faqLanguageA: "Unsere persönliche Beratung und technische Leitung führen wir vorrangig auf Englisch durch (we consult primarily in English). Projektanfragen, Spezifikationen und Unterlagen auf Deutsch sind selbstverständlich herzlich willkommen – wir verstehen und bearbeiten deutsche Anfragen einwandfrei und antworten schnell.",
      faqServicesQPrefix: "Welche Leistungen bieten Sie für Unternehmen in ",
      faqServicesQSuffix: " an?",
      faqServicesA: "Wir bieten das vollständige Spektrum an moderner Business-Technologie: Maßgeschneiderte Webportale, Apps (iOS/Android), autonome KI-Agenten, Workflow-Automatisierung, KI-optimierte Auffindbarkeit (GEO/SEO) sowie professionellen Videoschnitt und Business-IT-Infrastruktur.",
      faqIpQ: "Wem gehört der entwickelte Quellcode und das geistige Eigentum?",
      faqIpA: "Ihnen zu 100 %. Bei Nordible gibt es keinen Vendor-Lock-in. Der gesamte Quellcode, die Datenbankstrukturen und Bereitstellungen gehen vollständig in das Eigentum Ihres Unternehmens über.",
      faqSpeedQ: "Wie schnell können wir starten und wann ist ein erstes Ergebnis fertig?",
      faqSpeedA: "Wir antworten innerhalb von 24 Stunden auf Ihre Anfrage. Nach einem kurzen Erstgespräch liefern wir funktionale Prototypen oder produktionsreife MVPs in der Regel innerhalb von 2 bis 4 Wochen.",
      faqInPersonQ: "Sind persönliche Vor-Ort-Termine in Frankfurt am Main möglich?",
      faqInPersonA: "Ja, sehr gerne! Unser Hauptsitz befindet sich in Frankfurt am Main. Für Projektbesprechungen oder Kennenlerngespräche können wir unkompliziert persönliche Vor-Ort-Termine im gesamten Rhein-Main-Gebiet vereinbaren."
    },
    serviceDetailPage: {
      allServices: "Alle Leistungen",
      quickAnswerLabel: "Kurzantwort",
      bookStrategyCall: "30-Min. Erstgespräch buchen",
      visitLivePlatform: "Live-Plattform ansehen",
      includedPrefix: "Was ist im Leistungsumfang von ",
      includedSuffix: " enthalten?",
      standardsHeading: "Nach welchen Standards setzt Nordible Projekte um?",
      trackRecordBadge: "Nachweisbare Referenzen",
      builtPrefix: "Was wir im Bereich ",
      builtSuffix: " bereits umgesetzt haben",
      readCaseStudy: "Fallstudie lesen",
      faqPrefix: "Häufige Fragen zu ",
      faqSuffix: "",
      exploreOtherServices: "Weitere Leistungen entdecken",
      readyPrefix: "Bereit für den nächsten Schritt im Bereich ",
      readySuffix: "?",
      readyDesc: "Buchen Sie direkt ein unverbindliches 30-Minuten-Strategiegespräch mit Gründer Kabeer Shah.",
      bookOnCalCom: "Termin auf Cal.com buchen"
    },
    serviceLocationLandingPage: {
      metaTitleIn: " in ",
      metaDescFor: " für Unternehmen in ",
      breadcrumbHome: "Startseite",
      breadcrumbAreas: "Einzugsgebiet",
      inquirePrefix: "",
      inquireSuffix: " anfragen",
      responsePill: "Reaktionszeit unter 24h",
      stat1Title: "24h Reaktionszeit",
      stat1Sub: "Direkter Kontakt",
      stat2Title: "100% Code-Eigentum",
      stat2Sub: "Kein Lock-in, DSGVO",
      stat3Title: "Gründergeführt",
      stat3Sub: "Direkt mit Kabeer Shah",
      receivePrefix: "Was Sie in ",
      receiveSuffix: " erhalten:",
      whyChoosePrefix: "Warum Nordible für ",
      whyChooseSuffix: "?",
      enterpriseStdPrefix: "Moderne Technologie-Standards für Unternehmen in ",
      presenceBadge: "Lokale Präsenz in Frankfurt am Main",
      presenceHeadingPrefix: "Hauptsitz in Frankfurt am Main – Kurze Wege nach ",
      presenceDesc: "Frankfurt am Main. Persönliche Vor-Ort-Termine, verlässliche Betreuung und direkter Austausch ohne Zwischenebenen.",
      requestMeeting: "Termin anfragen",
      faqHeadingPrefix: "Häufig gestellte Fragen zu ",
      faqSubPrefix: "Wichtige Antworten zu Ablauf, Rechten und Terminen in ",
      faqSubSuffix: ":",
      ctaBadge: "Bereit für den nächsten Schritt?",
      startProjectPrefix: "Projekt in ",
      startProjectSuffix: " starten",
      ctaDesc: "Besprechen Sie Scope, Machbarkeit und Zeitpläne direkt mit Gründer Kabeer Shah – 100% vertraulich und unverbindlich.",
      ctaBtn: "Zum Erstgespräch →",
      moreServicesPrefix: "Weitere Dienstleistungen in ",
      moreServicesSuffix: ":",
      adjacentDistrictsSuffix: " in benachbarten Stadtteilen:"
    },
    qrCodeGeneratorPage: {
      nameEmailRequiredError: "Bitte füllen Sie Name und E-Mail aus.",
      genericError: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.",
      heroBadge: "100% Kostenlos • Dauerhaft Gültig • Keine Werbung",
      heroTitleBefore: "Professioneller",
      heroTitleHighlight: "QR-Code Generator",
      heroTitleAfter: "für Unternehmen",
      heroSubtitle: "Erstellen Sie druckfertige, unbegrenzt haltbare QR-Codes in Sekundenschnelle. Keine versteckten Abonnements, keine Weiterleitungs-Sperren nach 14 Tagen.",
      pillStatic: "Dauerhaft gültig (Statisch)",
      pillGdpr: "100% DSGVO-konform",
      pillPrintReady: "Druckfertiges SVG & PNG",
      tabUrl: "Website / URL",
      tabVcard: "Visitenkarte (vCard)",
      tabWifi: "WLAN / Wi-Fi",
      tabEmail: "E-Mail",
      tabText: "Freitext",
      contentHeading: "Inhalt & Daten eingeben",
      contentSubtitle: "Der QR-Code wird sofort in Echtzeit aktualisiert.",
      targetUrlLabel: "Ziel-Webadresse (URL)",
      urlTip: "Tipp: Verlinken Sie direkt auf Ihre wichtigste Landingpage oder Ihr Buchungstool.",
      fullNameLabel: "Vollständiger Name",
      companyLabel: "Unternehmen / Firma",
      phoneLabel: "Telefonnummer",
      emailAddressLabel: "E-Mail Adresse",
      ssidLabel: "Netzwerkname (SSID)",
      wifiPasswordLabel: "WLAN Passwort",
      encryptionLabel: "Verschlüsselung",
      encryptionOpen: "Keine (Offen)",
      recipientEmailLabel: "Empfänger E-Mail",
      subjectLabel: "Betreffzeile",
      bodyLabel: "Vorausgefüllte Nachricht",
      plainTextLabel: "Beliebiger Text",
      plainTextPlaceholder: "Geben Sie hier Ihren Text oder Notizen ein...",
      customizeHeading: "Farbe & Fehlerkorrektur anpassen",
      fgColorLabel: "QR-Code Farbe",
      pickCustomColorTitle: "Eigene Farbe wählen",
      errorCorrectionLabel: "Fehlerkorrektur-Level",
      eclLow: "Gering",
      eclMedium: "Standard",
      eclQuartile: "Hoch",
      eclHigh: "Druck",
      livePreviewActive: "Echtzeit-Vorschau aktiv",
      scanTestHint: "Scannen Sie mit Ihrer Smartphone-Kamera zur Sofortprüfung.",
      downloadSvgBtn: "Vektor (SVG) & Druckpaket laden",
      downloadPngBtn: "Standard PNG herunterladen (Sofort)",
      freeNoAccountNote: "100% kostenfrei & ohne Registrierungszwang",
      whyTitle: "Schluss mit der Abo-Falle bei QR-Code-Generatoren",
      whySubtitle: "Viele Anbieter locken mit \"kostenlos\", schalten die Codes jedoch nach 14 Tagen ab, es sei denn, Sie zahlen monatlich hohe Gebühren. Bei Nordible bleibt Ihr QR-Code dauerhaft aktiv.",
      typicalHeading: "Typische QR-Generatoren im Netz",
      typicalPoints: [
        "QR-Code wird nach 14 Tagen Testphase ungültig",
        "Versteckte Abo-Kosten (oft 20 € – 50 €/Monat)",
        "Lästiges Werbe-Banner vor der Weiterleitung",
        "Server im Ausland ohne DSGVO-Sicherheit"
      ],
      nordibleHeading: "Nordible QR-Code Lösung",
      nordiblePoints: [
        "100% statisch & dauerhaft gültig – kein Verfallsdatum",
        "Direkte Ziel-URL ohne Zwischenschaltung oder Werbung",
        "Verlustfreie Vektordateien (SVG) für Plakat- & Posterdruck",
        "Entwickelt von einer deutschen IT-Agentur (100% DSGVO)"
      ],
      upsellBadge: "Für wachsende Unternehmen & Marketing-Teams",
      upsellTitle: "Benötigen Sie dynamische QR-Codes mit Scan-Analytics?",
      upsellDesc: "Verändern Sie Ziel-Links jederzeit nach dem Druck, messen Sie Klickzahlen nach Standort & Gerät und verknüpfen Sie QR-Kampagnen direkt mit Ihrem CRM oder Google Analytics.",
      upsellCta: "Individuelle Lösung anfragen",
      upsellDeckBtn: "Infomaterial & Preiskatalog anfordern",
      faqHeading: "Häufig gestellte Fragen (FAQ)",
      faqs: [
        {
          q: "Können diese QR-Codes ablaufen?",
          a: "Nein. Statische QR-Codes codieren die Zielinformationen (z. B. eine URL oder Visitenkartendaten) direkt in das Punktmuster. Da keine externe Umleitung nötig ist, funktionieren diese QR-Codes zeitlich unbegrenzt."
        },
        {
          q: "Wann benötige ich SVG statt PNG?",
          a: "PNG ist ein Pixelformat und eignet sich hervorragend für Bildschirme, Social Media oder kleine Ausdrucke. SVG ist eine Vektorgrafik und lässt sich verlustfrei auf beliebige Größen (z. B. Schaufenster, Plakate, Messestände) skalieren."
        },
        {
          q: "Ist der Service wirklich zu 100% kostenlos?",
          a: "Ja! Wir stellen diesen QR-Code-Generator kostenfrei für Unternehmen und Freiberufler zur Verfügung, um faire, transparente digitale Werkzeuge ohne Abofallen zu fördern."
        }
      ],
      modalBadge: "Druckfertiges Vektorpaket",
      modalTitle: "SVG-Vektordatei & Guide anfordern",
      modalDesc: "Erhalten Sie sofort den verlustfreien SVG-Download für professionelle Druckereien sowie Best Practices für maximale Scan-Raten.",
      modalNameLabel: "Ihr Name *",
      modalEmailLabel: "Geschäftliche E-Mail *",
      modalPhoneLabel: "Telefon / WhatsApp",
      modalCompanyLabel: "Unternehmen",
      modalUseCaseLabel: "Geplanter Einsatzzweck",
      useCaseOptions: [
        "Flyer & Printwerbung",
        "Plakate, Roll-ups & Messe",
        "Visitenkarte & Networking",
        "Gastronomie & Speisekarte",
        "Produktverpackung",
        "Dynamische QR-Codes & Analytics"
      ],
      submittingBtn: "Wird übertragen...",
      submitSvgBtn: "Jetzt SVG-Download starten",
      modalPrivacyNote: "100% DSGVO-konform. Kein Spam. Abmeldung jederzeit.",
      successTitle: "Download erfolgreich gestartet!",
      successDesc: "Ihre hochauflösende Vektordatei (SVG) wurde heruntergeladen. Wir haben Ihnen zusätzlich eine Bestätigung per E-Mail gesendet.",
      successUpsellPrompt: "Möchten Sie erfahren, wie Sie mit modernen Web-Apps und Lead-Funnels mehr Kunden gewinnen?",
      successStrategyCta: "Kostenfreies Strategiegespräch buchen"
    }
  }
};
