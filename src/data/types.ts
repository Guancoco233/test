export type Lang = 'en' | 'es';

export type LocalizedText = {
  en: string;
  es: string;
};

export interface SiteSettings {
  companyName: string;
  legalName: string;
  logo: string;
  phone: string;
  email: string;
  address: LocalizedText;
  whatsapp: string;
  linkedin: string;
  instagram: string;
  youtube: string;
  wechatId: string;
  gtmId: string;
  brevoClientKey: string;
  alibabaStoreUrl: string;
  formEndpoint: string;
  paymentMethods: string[];
}

export interface Brand {
  name: string;
  slug: string;
  logo: string;
  description_en: string;
  description_es: string;
  order: number;
}

export interface Category {
  slug: string;
  name_en: string;
  name_es: string;
  icon: string;
  heroImage: string;
  intro_en: string;
  intro_es: string;
  brands: string[];
  specs: LocalizedText[];
  order: number;
}

export interface Product {
  slug: string;
  model: string;
  name_en: string;
  name_es: string;
  brand: string;
  category: string;
  image: string;
  imageAlt_en: string;
  imageAlt_es: string;
  summary_en: string;
  summary_es: string;
  specs: LocalizedText[];
  moq: string;
  leadTime_en: string;
  leadTime_es: string;
  order: number;
}

export interface Feature {
  icon: string;
  title_en: string;
  title_es: string;
  text_en: string;
  text_es: string;
}

export interface FaqItem {
  question_en: string;
  question_es: string;
  answer_en: string;
  answer_es: string;
}

export interface HomeContent {
  meta: {
    title_en: string;
    title_es: string;
    description_en: string;
    description_es: string;
  };
  hero: {
    eyebrow_en: string;
    eyebrow_es: string;
    title_en: string;
    title_es: string;
    subtitle_en: string;
    subtitle_es: string;
    badge1_en: string;
    badge1_es: string;
    badge2_en: string;
    badge2_es: string;
    badge3_en: string;
    badge3_es: string;
    ctaPrimary_en: string;
    ctaPrimary_es: string;
    ctaSecondary_en: string;
    ctaSecondary_es: string;
    image: string;
    imageAlt_en: string;
    imageAlt_es: string;
  };
  brandsSection: {
    title_en: string;
    title_es: string;
    subtitle_en: string;
    subtitle_es: string;
    cta_en: string;
    cta_es: string;
  };
  productsSection: {
    title_en: string;
    title_es: string;
    subtitle_en: string;
    subtitle_es: string;
  };
  whySection: {
    title_en: string;
    title_es: string;
    subtitle_en: string;
    subtitle_es: string;
    features: Feature[];
  };
  trust: {
    title_en: string;
    title_es: string;
    videoTitle_en: string;
    videoTitle_es: string;
    videoText_en: string;
    videoText_es: string;
    whatsappCta_en: string;
    whatsappCta_es: string;
    wechatCta_en: string;
    wechatCta_es: string;
    wechatIdLabel_en: string;
    wechatIdLabel_es: string;
    visitTitle_en: string;
    visitTitle_es: string;
    visitText_en: string;
    visitText_es: string;
    visitCta_en: string;
    visitCta_es: string;
    assuranceTitle_en: string;
    assuranceTitle_es: string;
    assuranceText_en: string;
    assuranceText_es: string;
    officeMap: string;
    wechatQr: string;
  };
  faq: {
    title_en: string;
    title_es: string;
    items: FaqItem[];
  };
  bottomCta: {
    title_en: string;
    title_es: string;
    text_en: string;
    text_es: string;
    button_en: string;
    button_es: string;
  };
}

export interface SimplePageContent {
  meta: {
    title_en: string;
    title_es: string;
    description_en: string;
    description_es: string;
  };
  hero: {
    eyebrow_en: string;
    eyebrow_es: string;
    title_en: string;
    title_es: string;
    subtitle_en: string;
    subtitle_es: string;
  };
  [key: string]: unknown;
}

export interface LegalContent {
  privacy: {
    meta: SimplePageContent['meta'];
    title_en: string;
    title_es: string;
    updated_en: string;
    updated_es: string;
    sections: Array<{ heading_en: string; heading_es: string; body_en: string; body_es: string }>;
  };
  terms: {
    meta: SimplePageContent['meta'];
    title_en: string;
    title_es: string;
    updated_en: string;
    updated_es: string;
    sections: Array<{ heading_en: string; heading_es: string; body_en: string; body_es: string }>;
  };
}
