import { Language, translations } from '../lib/i18n';
import { contactConfig } from './contact';

export type QuestionnaireContext = 'contact' | 'case-study' | 'brochure';
export type QuestionnaireFieldId = 'projectDescription' | 'workEmail' | 'phone' | 'companyWebsite';
export type FieldType = 'text' | 'textarea' | 'email' | 'tel';

export interface QuestionnaireFieldConfig {
  id: QuestionnaireFieldId;
  type: FieldType;
  required: boolean;
  label: string;
  placeholder: string;
  helperText?: string;
  validationError?: string;
  colSpan?: 'full' | 'half';
  rows?: number;
}

export interface TrustSignalItem {
  icon: 'shield' | 'lock' | 'clock' | 'user';
  text: string;
}

export interface QuestionnaireSuccessConfig {
  title: string;
  subtitle: string;
  isBrochureDownload?: boolean;
  downloadUrl?: string;
  fallbackDownloadText?: string;
  webVersionUrl?: string;
  webVersionText?: string;
  closeButtonText?: string;
  anotherRequestText?: string;
}

export interface QuestionnaireSchema {
  context: QuestionnaireContext;
  modalBadge: string;
  headerBadge?: string;
  headerBadgeIcon?: 'sparkles' | 'file-text';
  title: string;
  subtitle: string;
  chipsTitle?: string;
  chips?: string[];
  fields: QuestionnaireFieldConfig[];
  submitButton: {
    label: string;
    submittingLabel: string;
    icon: 'arrow' | 'download';
  };
  trustSignals: TrustSignalItem[];
  success: QuestionnaireSuccessConfig;
  dispatch: {
    projectType: (slug?: string) => string;
    budget: string;
    buildDescription: (data: Record<QuestionnaireFieldId, string>, meta?: { slug?: string; mode?: string }) => string;
    recipients?: string[];
    isLeadMagnet?: boolean;
  };
}

function resolveCaseStudyChips(slug: string | undefined, lang: Language): string[] {
  const chips = translations[lang].questionnaireConfigs.caseStudyChips;
  if (!slug) return chips.default;
  const s = slug.toLowerCase();
  if (s.includes('restaurant') || s.includes('delivery') || s.includes('buns')) {
    return chips.restaurant;
  }
  if (s.includes('architect') || s.includes('architektur') || s.includes('shams')) {
    return chips.architecture;
  }
  if (s.includes('seo') || s.includes('discoverability')) {
    return chips.seo;
  }
  return chips.default;
}

export function getQuestionnaireConfig(
  context: QuestionnaireContext,
  language: Language,
  slug?: string
): QuestionnaireSchema {
  const qc = translations[language].questionnaireConfigs;

  switch (context) {
    case 'brochure': {
      const b = qc.brochure;
      const brochureAsset = contactConfig.brochureAssets[language];
      return {
        context: 'brochure',
        modalBadge: b.modalBadge,
        title: b.title,
        subtitle: b.subtitle,
        fields: [
          {
            id: 'workEmail',
            type: 'email',
            required: true,
            label: b.emailLabel,
            placeholder: b.emailPlaceholder,
            validationError: b.emailError,
            colSpan: 'full',
          },
          {
            id: 'phone',
            type: 'tel',
            required: false,
            label: b.phoneLabel,
            placeholder: '+49 ...',
            helperText: '',
            colSpan: 'half',
          },
          {
            id: 'companyWebsite',
            type: 'text',
            required: false,
            label: b.companyLabel,
            placeholder: b.companyPlaceholder,
            helperText: b.optionalHelper,
            colSpan: 'half',
          },
        ],
        submitButton: {
          label: b.submitLabel,
          submittingLabel: b.submittingLabel,
          icon: 'download',
        },
        trustSignals: [],
        success: {
          title: b.successTitle,
          subtitle: b.successSubtitle,
          isBrochureDownload: true,
          downloadUrl: brochureAsset.pdfUrl,
          fallbackDownloadText: b.fallbackDownloadText,
          webVersionUrl: brochureAsset.webUrl,
          webVersionText: b.webVersionText,
          closeButtonText: b.closeButtonText,
        },
        dispatch: {
          projectType: () => 'Broschüren-Download 2026',
          budget: 'Corporate Brochure Download',
          recipients: contactConfig.leadTestRecipients,
          isLeadMagnet: true,
          buildDescription: (data) =>
            [
              `Brochure Lead (${language.toUpperCase()})`,
              data.companyWebsite ? `Company: ${data.companyWebsite}` : null,
              data.phone ? `Phone: ${data.phone}` : null,
            ]
              .filter(Boolean)
              .join('\n'),
        },
      };
    }

    case 'case-study': {
      const cs = qc.caseStudy;
      return {
        context: 'case-study',
        modalBadge: cs.modalBadge,
        headerBadge: cs.headerBadge,
        headerBadgeIcon: 'sparkles',
        title: cs.title,
        subtitle: cs.subtitle,
        chipsTitle: cs.chipsTitle,
        chips: resolveCaseStudyChips(slug, language),
        fields: [
          {
            id: 'projectDescription',
            type: 'textarea',
            required: true,
            rows: 3,
            label: cs.projectLabel,
            placeholder: cs.projectPlaceholder,
            validationError: cs.projectError,
            colSpan: 'full',
          },
          {
            id: 'workEmail',
            type: 'email',
            required: true,
            label: cs.emailLabel,
            placeholder: cs.emailPlaceholder,
            validationError: cs.emailError,
            colSpan: 'half',
          },
          {
            id: 'companyWebsite',
            type: 'text',
            required: false,
            label: cs.companyLabel,
            placeholder: cs.companyPlaceholder,
            helperText: cs.optionalHelper,
            colSpan: 'half',
          },
        ],
        submitButton: {
          label: cs.submitLabel,
          submittingLabel: cs.submittingLabel,
          icon: 'arrow',
        },
        trustSignals: [
          { icon: 'shield', text: cs.trustSignals[0] },
          { icon: 'lock', text: cs.trustSignals[1] },
          { icon: 'user', text: cs.trustSignals[2] },
        ],
        success: {
          title: cs.successTitle,
          subtitle: cs.successSubtitle,
          closeButtonText: cs.closeButtonText,
          anotherRequestText: cs.anotherRequestText,
        },
        dispatch: {
          projectType: (s) => `Case Study Review: ${s || 'Specific Article'}`,
          budget: 'Free Case Study Audit',
          buildDescription: (data, meta) =>
            [
              `Vorhaben / Anfrage: ${data.projectDescription}`,
              data.companyWebsite ? `Website / Unternehmen: ${data.companyWebsite}` : null,
              `Case Study Context: ${meta?.slug || 'Generic'} (${meta?.mode || 'modal'})`,
            ]
              .filter(Boolean)
              .join('\n'),
        },
      };
    }

    case 'contact':
    default: {
      const c = qc.contact;
      return {
        context: 'contact',
        modalBadge: c.modalBadge,
        headerBadge: c.headerBadge,
        headerBadgeIcon: 'sparkles',
        title: c.title,
        subtitle: c.subtitle,
        chipsTitle: c.chipsTitle,
        chips: qc.caseStudyChips.default,
        fields: [
          {
            id: 'projectDescription',
            type: 'textarea',
            required: true,
            rows: 3,
            label: c.projectLabel,
            placeholder: c.projectPlaceholder,
            validationError: c.projectError,
            colSpan: 'full',
          },
          {
            id: 'workEmail',
            type: 'email',
            required: true,
            label: c.emailLabel,
            placeholder: c.emailPlaceholder,
            validationError: c.emailError,
            colSpan: 'half',
          },
          {
            id: 'companyWebsite',
            type: 'text',
            required: false,
            label: c.companyLabel,
            placeholder: c.companyPlaceholder,
            helperText: c.optionalHelper,
            colSpan: 'half',
          },
        ],
        submitButton: {
          label: c.submitLabel,
          submittingLabel: c.submittingLabel,
          icon: 'arrow',
        },
        trustSignals: [
          { icon: 'shield', text: c.trustSignals[0] },
          { icon: 'lock', text: c.trustSignals[1] },
          { icon: 'user', text: c.trustSignals[2] },
        ],
        success: {
          title: c.successTitle,
          subtitle: c.successSubtitle,
          closeButtonText: c.closeButtonText,
          anotherRequestText: c.anotherRequestText,
        },
        dispatch: {
          projectType: () => 'Kostenfreie Architektur- & Machbarkeitsprüfung',
          budget: 'Free Architecture Review',
          buildDescription: (data, meta) =>
            [
              `Vorhaben / Anfrage: ${data.projectDescription}`,
              data.companyWebsite ? `Website / Unternehmen: ${data.companyWebsite}` : null,
              `Kontext: ${meta?.mode || 'contact'} (${meta?.slug || 'Homepage'})`,
            ]
              .filter(Boolean)
              .join('\n'),
        },
      };
    }
  }
}

export type BrochurePageTranslations = typeof translations['en']['brochurePage'];

export function getBrochurePageTranslations(language: Language): BrochurePageTranslations {
  return translations[language].brochurePage;
}
