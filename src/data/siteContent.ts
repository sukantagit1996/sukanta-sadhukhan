/**
 * CENTRALIZED CONTENT CONFIGURATION
 * ---------------------------------------------------------------------------
 * Edit this file to update advisor details, profile portrait, email address,
 * social media URLs, verified insurer affiliations, or real client reviews.
 * All unverified items are explicitly marked as editable placeholders.
 */

export type Language = 'en' | 'bn';

export interface BilingualText {
  en: string;
  bn: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  categoryValue: string;
  iconName: 'car' | 'heart' | 'shield' | 'umbrella' | 'building';
  title: BilingualText;
  shortDescription: BilingualText;
  coverages: BilingualText[];
  idealFor: BilingualText;
  enquiryChecklist: BilingualText[];
  whatsappMessage: string;
}

export interface InsurerExample {
  name: string;
  categories: BilingualText;
  sector: BilingualText;
}

export interface TestimonialSlot {
  id: string;
  slotIndex: string;
  categoryLabel: BilingualText;
  placeholderHeadline: BilingualText;
  placeholderNote: BilingualText;
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface SocialPlaceholder {
  platform: 'Facebook' | 'LinkedIn' | 'Instagram';
  url: string | null; // Replace null with your verified profile URL when ready
  handlePlaceholder: string;
}

export const SITE_ASSETS = {
  heroEditorial: '/src/assets/images/hero_protection_editorial_1795709482300.jpg',
  advisoryDesk: '/src/assets/images/advisory_consultation_desk_1795709482413.jpg',
  howrahTwilight: '/src/assets/images/howrah_cityscape_editorial_1795709482740.jpg',
  /**
   * ADVISOR PROFILE PHOTO PLACEHOLDER
   * Replace `null` with a verified portrait path (e.g. '/images/sukanta-portrait.jpg')
   * once your photograph is ready.
   */
  advisorPortraitUrl: null as string | null,
};

export const ADVISOR_PROFILE = {
  brandName: 'Sukanta Sadhukhan',
  brandNameBn: 'সুকান্ত সাধুখাঁ',
  monogram: 'SS',
  title: {
    en: 'Your Trusted Insurance Advisor',
    bn: 'আপনার বিশ্বস্ত বীমা উপদেষ্টা',
  },
  location: {
    en: 'Howrah, West Bengal, India',
    bn: 'হাওড়া, পশ্চিমবঙ্গ, ভারত',
  },
  serviceArea: {
    en: 'Howrah and surrounding areas',
    bn: 'হাওড়া এবং পার্শ্ববর্তী অঞ্চলসমূহ',
  },
  phoneDisplay: '9073638507',
  phoneFormatted: '+91 90736 38507',
  phoneHref: 'tel:+919073638507',
  whatsappNumber: '919073638507',
  defaultWhatsappMessage:
    'Hello Sukanta, I want to know more about your insurance services.',
  /**
   * EMAIL PLACEHOLDER
   * Replace `null` with your official advisor email address when ready.
   */
  emailAddress: null as string | null,
  emailPlaceholderLabel: {
    en: 'Add your official email address in src/data/siteContent.ts',
    bn: 'src/data/siteContent.ts ফাইলে আপনার অফিসিয়াল ইমেইল যুক্ত করুন',
  },
  /**
   * GOOGLE MAPS EMBED PLACEHOLDER
   * Update with your exact office address once finalized.
   */
  officeAddressNote: {
    en: 'Howrah, West Bengal (Add exact office street address when finalized)',
    bn: 'হাওড়া, পশ্চিমবঙ্গ (অফিসের সম্পূর্ণ ঠিকানা এখানে যুক্ত করুন)',
  },
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Howrah%2C+West+Bengal%2C+India',
  socials: [
    {
      platform: 'Facebook',
      url: null,
      handlePlaceholder: 'Connect Facebook Page URL',
    },
    {
      platform: 'LinkedIn',
      url: null,
      handlePlaceholder: 'Connect LinkedIn Profile URL',
    },
    {
      platform: 'Instagram',
      url: null,
      handlePlaceholder: 'Connect Instagram Profile URL',
    },
  ] as SocialPlaceholder[],
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || ADVISOR_PROFILE.defaultWhatsappMessage;
  return `https://wa.me/${ADVISOR_PROFILE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS: Array<{ href: string; label: BilingualText }> = [
  { href: '#about', label: { en: 'About', bn: 'পরিচিতি' } },
  { href: '#services', label: { en: 'Services', bn: 'পরিষেবা' } },
  { href: '#why-choose', label: { en: 'Why Us', bn: 'কেন আমরা' } },
  { href: '#process', label: { en: 'Process', bn: 'পদ্ধতি' } },
  { href: '#faq', label: { en: 'FAQ', bn: 'প্রশ্নোত্তর' } },
];

export const HERO_CONTENT = {
  regionLine: {
    en: 'Howrah, West Bengal · Motor, Health, Life & Commercial Advisory',
    bn: 'হাওড়া, পশ্চিমবঙ্গ · মোটর, স্বাস্থ্য, জীবন ও বাণিজ্যিক বীমা সহায়তা',
  },
  heading: {
    en: 'Your Protection, Our Priority.',
    bn: 'আপনার সুরক্ষা, আমাদের অগ্রাধিকার।',
  },
  // Always displayed prominently as the signature Bengali supporting statement
  bengaliSupportingText:
    'আপনার ও আপনার পরিবারের আর্থিক সুরক্ষায়, আমরা আছি আপনার পাশে।',
  englishSupportingText:
    'Standing beside you and your family for dependable financial protection.',
  description: {
    en: 'Explore reliable insurance solutions designed around your needs. Get professional assistance, transparent guidance and support in choosing suitable insurance coverage.',
    bn: 'আপনার প্রয়োজন অনুযায়ী নির্ভরযোগ্য বীমা সমাধান জানুন। উপযুক্ত বীমা কভারেজ বেছে নিতে পান পেশাদার সহায়তা, স্বচ্ছ পরামর্শ এবং সম্পূর্ণ দিকনির্দেশনা।',
  },
  primaryCta: {
    en: 'Explore Our Services',
    bn: 'আমাদের পরিষেবা দেখুন',
  },
  secondaryCta: {
    en: 'Contact on WhatsApp',
    bn: 'হোয়াটসঅ্যাপে যোগাযোগ',
  },
  highlightsStrip: [
    {
      label: { en: 'Advisory Focus', bn: 'পরামর্শের ক্ষেত্র' },
      value: {
        en: 'Motor, Health, Life & Business',
        bn: 'মোটর, স্বাস্থ্য, জীবন ও ব্যবসা',
      },
    },
    {
      label: { en: 'Communication', bn: 'ভাষাগত সহায়তা' },
      value: {
        en: 'English & Bengali Support',
        bn: 'ইংরেজি ও বাংলায় সহজ সহায়তা',
      },
    },
    {
      label: { en: 'Direct Consultation', bn: 'সরাসরি যোগাযোগ' },
      value: { en: '+91 90736 38507', bn: '+৯১ ৯০৭৩৬ ৩৮৫০৭' },
    },
    {
      label: { en: 'Service Region', bn: 'পরিষেবা এলাকা' },
      value: {
        en: 'Howrah & Surrounding Areas',
        bn: 'হাওড়া ও পার্শ্ববর্তী এলাকা',
      },
    },
  ],
};

export const ABOUT_CONTENT = {
  kicker: { en: 'Personal Advisory', bn: 'ব্যক্তিগত বীমা উপদেষ্টা' },
  heading: {
    en: 'Meet Your Insurance Advisor',
    bn: 'আপনার বীমা উপদেষ্টার সাথে পরিচিত হন',
  },
  leadParagraph: {
    en: 'I am Sukanta Sadhukhan, a customer-focused Insurance Advisor based in Howrah, West Bengal. My goal is to help individuals, families, vehicle owners, salaried professionals, and business operators understand insurance terms clearly and explore coverage that genuinely matches their requirements.',
    bn: 'আমি সুকান্ত সাধুখাঁ, পশ্চিমবঙ্গের হাওড়া ভিত্তিক একজন গ্রাহক-কেন্দ্রিক বীমা উপদেষ্টা। আমার লক্ষ্য হলো ব্যক্তি, পরিবার, যানবাহন মালিক, চাকরিজীবী এবং ব্যবসায়ীদের বীমার শর্তাবলী সহজভাবে বুঝতে এবং তাঁদের প্রকৃত প্রয়োজন অনুযায়ী উপযুক্ত কভারেজ বেছে নিতে সাহায্য করা।',
  },
  secondaryParagraph: {
    en: 'Choosing an insurance policy should never feel confusing or rushed. From comparing coverage structure to explaining policy renewals and exclusions honestly, I focus on transparent communication and dependable long-term client relationships.',
    bn: 'বীমা পলিসি নির্বাচন করা কখনোই জটিল বা তাড়াহুড়োর হওয়া উচিত নয়। কভারেজের তুলনা করা থেকে শুরু করে পলিসি রিনিউয়াল এবং শর্তাবলী স্পষ্টভাবে ব্যাখ্যা করা—আমি স্বচ্ছ যোগাযোগ ও দীর্ঘমেয়াদী সম্পর্কের ওপর গুরুত্ব দিই।',
  },
  highlights: [
    {
      title: { en: 'Personalized Assistance', bn: 'ব্যক্তিগতকৃত সহায়তা' },
      detail: {
        en: 'Guidance tailored to your household, vehicle, or business risk profile.',
        bn: 'আপনার পরিবার, যানবাহন বা ব্যবসার প্রয়োজন অনুযায়ী বিশেষ পরামর্শ।',
      },
    },
    {
      title: { en: 'Customer-Focused Guidance', bn: 'গ্রাহক-কেন্দ্রিক দিকনির্দেশনা' },
      detail: {
        en: 'Clear answers to your questions before you commit to any policy.',
        bn: 'যেকোনো পলিসি নেওয়ার আগে আপনার প্রতিটি প্রশ্নের পরিষ্কার উত্তর।',
      },
    },
    {
      title: { en: 'Multiple Insurance Categories', bn: 'একাধিক বীমা বিভাগ' },
      detail: {
        en: 'One reliable point of contact for motor, health, life, general, and commercial needs.',
        bn: 'মোটর, স্বাস্থ্য, জীবন, সাধারণ এবং বাণিজ্যিক বীমার জন্য একক নির্ভরযোগ্য ঠিকানা।',
      },
    },
    {
      title: { en: 'Transparent Communication', bn: 'স্বচ্ছ যোগাযোগ' },
      detail: {
        en: 'Straightforward discussion of benefits, inclusions, and insurer exclusions.',
        bn: 'পলিসির সুবিধা, অন্তর্ভুক্তি এবং শর্তাবলীর সরল ও স্বচ্ছ ব্যাখ্যা।',
      },
    },
    {
      title: { en: 'Support During Policy Selection', bn: 'পলিসি নির্বাচনে সহায়তা' },
      detail: {
        en: 'Step-by-step help comparing plans and preparing documentation.',
        bn: 'বিভিন্ন প্ল্যান তুলনা করা এবং প্রয়োজনীয় নথি প্রস্তুত করতে ধাপে ধাপে সাহায্য।',
      },
    },
    {
      title: { en: 'Long-Term Customer Relationships', bn: 'দীর্ঘমেয়াদী সম্পর্ক' },
      detail: {
        en: 'Continued assistance for renewals, updates, and ongoing policy queries.',
        bn: 'পলিসি রিনিউয়াল, আপডেট এবং পরবর্তী যেকোনো প্রয়োজনে পাশে থাকা।',
      },
    },
  ],
  portraitPlaceholderTitle: {
    en: 'Advisor Portrait Placeholder',
    bn: 'উপদেষ্টার ছবির স্থান (সম্পাদনযোগ্য)',
  },
  portraitPlaceholderNote: {
    en: 'Replace with verified photograph of Sukanta Sadhukhan in src/data/siteContent.ts, or preview a local photo below.',
    bn: 'src/data/siteContent.ts-এ সুকান্ত সাধুখাঁর আসল ছবি যুক্ত করুন অথবা নিচে থেকে প্রিভিউ দেখুন।',
  },
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'motor',
    index: '01',
    categoryValue: 'Motor Insurance',
    iconName: 'car',
    title: { en: 'Motor Insurance', bn: 'মোটর বীমা' },
    shortDescription: {
      en: 'Structured coverage assistance for two-wheelers, private cars, and commercial vehicles — from fresh policies to timely renewals.',
      bn: 'টু-হুইলার, ব্যক্তিগত গাড়ি এবং বাণিজ্যিক যানবাহনের জন্য নতুন পলিসি ও সময়মতো রিনিউয়াল সহায়তা।',
    },
    coverages: [
      { en: 'Two Wheeler Insurance', bn: 'টু-হুইলার (বাইক/স্কুটার) বীমা' },
      { en: 'Private Car Insurance', bn: 'প্রাইভেট কার বীমা' },
      { en: 'Commercial Vehicle Insurance', bn: 'বাণিজ্যিক যানবাহন বীমা' },
      { en: 'Comprehensive Insurance', bn: 'কম্প্রিহেনসিভ (সর্বাঙ্গীণ) বীমা' },
      { en: 'Third Party Insurance', bn: 'থার্ড পার্টি বীমা' },
      { en: 'Own Damage Insurance', bn: 'ওন ড্যামেজ (নিজস্ব ক্ষতি) বীমা' },
      { en: 'Policy Renewal Assistance', bn: 'পলিসি রিনিউয়াল সহায়তা' },
    ],
    idealFor: {
      en: 'Daily commuters, private car owners, fleet operators, goods carriers, and passenger commercial vehicle owners across Howrah and West Bengal.',
      bn: 'হাওড়া ও পশ্চিমবঙ্গের বাইক ও ব্যক্তিগত গাড়ি চালক এবং বাণিজ্যিক যানবাহন মালিকদের জন্য উপযোগী।',
    },
    enquiryChecklist: [
      { en: 'Vehicle registration number (RC copy)', bn: 'গাড়ির রেজিস্ট্রেশন নম্বর (RC কপি)' },
      { en: 'Previous policy copy (for renewal or NCB check)', bn: 'পূর্ববর্তী পলিসির কপি (রিনিউয়াল বা NCB যাচাইয়ের জন্য)' },
      { en: 'Preferred cover type (Comprehensive / Third Party / Add-ons)', bn: 'পছন্দের কভারেজের ধরন (কম্প্রিহেনসিভ / থার্ড পার্টি)' },
    ],
    whatsappMessage:
      'Hello Sukanta, I would like assistance with Motor Insurance (Vehicle cover / renewal).',
  },
  {
    id: 'health',
    index: '02',
    categoryValue: 'Health Insurance',
    iconName: 'heart',
    title: { en: 'Health Insurance', bn: 'স্বাস্থ্য বীমা' },
    shortDescription: {
      en: 'Help your family prepare for medical expenses with clear comparisons of individual, floater, senior citizen, and critical illness plans.',
      bn: 'ব্যক্তিগত, ফ্যামিলি ফ্লোটার, সিনিয়র সিটিজেন ও জটিল রোগের কভারেজ তুলনা করে পরিবারের চিকিৎসা সুরক্ষা নিশ্চিত করুন।',
    },
    coverages: [
      { en: 'Individual Health Insurance', bn: 'ব্যক্তিগত স্বাস্থ্য বীমা' },
      { en: 'Family Floater Plans', bn: 'ফ্যামিলি ফ্লোটার প্ল্যান' },
      { en: 'Senior Citizen Health Insurance', bn: 'সিনিয়র সিটিজেন স্বাস্থ্য বীমা' },
      { en: 'Critical Illness Coverage', bn: 'জটিল রোগ (ক্রিটিক্যাল ইলনেস) কভারেজ' },
      { en: 'Health Policy Renewal', bn: 'স্বাস্থ্য বীমা রিনিউয়াল' },
    ],
    idealFor: {
      en: 'Individuals, young families, salaried households seeking personal cover beyond employer plans, and families caring for senior parents.',
      bn: 'ব্যক্তিগত, পরিবার, চাকরিজীবী এবং বয়স্ক অভিভাবকদের চিকিৎসা সুরক্ষার জন্য উপযোগী।',
    },
    enquiryChecklist: [
      { en: 'Ages of family members to be covered', bn: 'বীমার আওতাভুক্ত সদস্যদের বয়স' },
      { en: 'Preferred sum insured range and city tier', bn: 'পছন্দের সাম ইনসিওর্ড ও শহরের তথ্য' },
      { en: 'Existing policy details if renewing or porting', bn: 'রিনিউয়াল বা পোর্টিং-এর ক্ষেত্রে বর্তমান পলিসির বিবরণ' },
    ],
    whatsappMessage:
      'Hello Sukanta, I want to explore Health Insurance options for myself / my family.',
  },
  {
    id: 'life',
    index: '03',
    categoryValue: 'Life Insurance',
    iconName: 'shield',
    title: { en: 'Life Insurance', bn: 'জীবন বীমা' },
    shortDescription: {
      en: 'Thoughtful guidance for long-term family protection, savings goals, retirement preparation, and children’s future milestones.',
      bn: 'পরিবারের দীর্ঘমেয়াদী আর্থিক সুরক্ষা, সঞ্চয়, অবসর পরিকল্পনা এবং সন্তানের ভবিষ্যতের জন্য নির্ভরযোগ্য দিকনির্দেশনা।',
    },
    coverages: [
      { en: 'Term Life Insurance', bn: 'টার্ম লাইফ ইনসিওরেন্স' },
      { en: 'Savings Plans', bn: 'সঞ্চয় পরিকল্পনা (সেভিংস প্ল্যান)' },
      { en: 'Retirement Planning Products', bn: 'অবসর পরিকল্পনা (রিটায়ারমেন্ট প্ল্যান)' },
      { en: 'Child Future Protection Plans', bn: 'সন্তানের ভবিষ্যৎ সুরক্ষা পরিকল্পনা' },
      { en: 'Life Insurance Policy Assistance', bn: 'জীবন বীমা পলিসি সহায়তা' },
    ],
    idealFor: {
      en: 'Primary earners, parents planning for higher education, salaried individuals, and self-employed professionals building financial continuity.',
      bn: 'পরিবারের উপার্জনকারী সদস্য, অভিভাবক, চাকরিজীবী ও স্বনির্ভর পেশাজীবীদের জন্য।',
    },
    enquiryChecklist: [
      { en: 'Applicant age and primary financial goal', bn: 'আবেদনকারীর বয়স ও মূল আর্থিক লক্ষ্য' },
      { en: 'Desired coverage term and approximate budget', bn: 'পছন্দের সময়কাল ও আনুমানিক বাজেট' },
      { en: 'Existing life cover details (if any)', bn: 'বর্তমান কোনো জীবন বীমা থাকলে তার তথ্য' },
    ],
    whatsappMessage:
      'Hello Sukanta, I would like guidance on Life Insurance plans (Term / Savings / Child / Retirement).',
  },
  {
    id: 'general',
    index: '04',
    categoryValue: 'General Insurance',
    iconName: 'umbrella',
    title: { en: 'General Insurance', bn: 'সাধারণ বীমা' },
    shortDescription: {
      en: 'Practical non-life protection covering personal accidents, domestic and international travel, residential properties, and everyday risks.',
      bn: 'ব্যক্তিগত দুর্ঘটনা, ভ্রমণ, বাড়ির সুরক্ষা এবং অন্যান্য প্রয়োজনীয় সাধারণ বীমা সমাধান।',
    },
    coverages: [
      { en: 'Personal Accident Insurance', bn: 'ব্যক্তিগত দুর্ঘটনা বীমা' },
      { en: 'Travel Insurance', bn: 'ভ্রমণ (ট্রাভেল) বীমা' },
      { en: 'Home Insurance', bn: 'গৃহ (হোম) বীমা' },
      { en: 'Business Insurance', bn: 'ব্যবসা বীমা' },
      { en: 'Other General Insurance Solutions', bn: 'অন্যান্য সাধারণ বীমা সমাধান' },
    ],
    idealFor: {
      en: 'Homeowners, frequent travellers, working professionals seeking personal accident protection, and households safeguarding key assets.',
      bn: 'গৃহমালিক, ভ্রমণকারী এবং ব্যক্তিগত ও পারিবারিক সম্পদ সুরক্ষিত রাখতে ইচ্ছুক ব্যক্তিদের জন্য।',
    },
    enquiryChecklist: [
      { en: 'Type of asset, trip, or personal risk to protect', bn: 'সম্পদ, ভ্রমণ বা ঝুঁকির ধরন' },
      { en: 'Coverage duration or travel dates (if applicable)', bn: 'কভারেজের সময়কাল বা ভ্রমণের তারিখ' },
      { en: 'Approximate value to be insured', bn: 'বীমাকৃত আনুমানিক মূল্যমান' },
    ],
    whatsappMessage:
      'Hello Sukanta, I would like to know more about General Insurance options (Home / Travel / Personal Accident).',
  },
  {
    id: 'commercial',
    index: '05',
    categoryValue: 'Commercial Insurance',
    iconName: 'building',
    title: { en: 'Commercial Insurance', bn: 'বাণিজ্যিক বীমা' },
    shortDescription: {
      en: 'Dedicated risk coverage assistance for local shops, offices, business inventories, equipment, and commercial establishments.',
      bn: 'দোকান, অফিস, ব্যবসায়িক সম্পদ এবং বাণিজ্যিক ঝুঁকি মোকাবেলায় উপযুক্ত বীমা সহায়তা।',
    },
    coverages: [
      { en: 'Shop Insurance', bn: 'দোকান (শপ) বীমা' },
      { en: 'Office Insurance', bn: 'অফিস বীমা' },
      { en: 'Business Asset Protection', bn: 'ব্যবসায়িক সম্পদ সুরক্ষা' },
      { en: 'Commercial Risk Coverage', bn: 'বাণিজ্যিক ঝুঁকি কভারেজ' },
    ],
    idealFor: {
      en: 'Retail shop owners, traders, offices, workshops, small manufacturers, and MSME entrepreneurs in Howrah and nearby commercial hubs.',
      bn: 'হাওড়া ও পার্শ্ববর্তী অঞ্চলের দোকান মালিক, ব্যবসায়ী, অফিস এবং ক্ষুদ্র ও মাঝারি উদ্যোক্তাদের জন্য।',
    },
    enquiryChecklist: [
      { en: 'Nature of business and premises type (Shop / Office / Godown)', bn: 'ব্যবসার ধরন ও প্রতিষ্ঠানের প্রকৃতি (দোকান / অফিস / গুদাম)' },
      { en: 'Estimated value of stock, furniture, and equipment', bn: 'মজুদ পণ্য, আসবাবপত্র ও যন্ত্রপাতির আনুমানিক মূল্য' },
      { en: 'Any existing commercial cover details', bn: 'বর্তমান কোনো বাণিজ্যিক পলিসি থাকলে তার তথ্য' },
    ],
    whatsappMessage:
      'Hello Sukanta, I need information on Commercial Insurance for my shop / office / business.',
  },
];

export const INSURER_EXAMPLES: InsurerExample[] = [
  {
    name: 'ICICI Lombard',
    categories: { en: 'Motor · Health · General', bn: 'মোটর · স্বাস্থ্য · সাধারণ' },
    sector: { en: 'General Insurance Provider', bn: 'সাধারণ বীমা সংস্থা' },
  },
  {
    name: 'HDFC ERGO',
    categories: { en: 'Motor · Health · Commercial', bn: 'মোটর · স্বাস্থ্য · বাণিজ্যিক' },
    sector: { en: 'General Insurance Provider', bn: 'সাধারণ বীমা সংস্থা' },
  },
  {
    name: 'Bajaj Allianz',
    categories: { en: 'Motor · Health · Life', bn: 'মোটর · স্বাস্থ্য · জীবন' },
    sector: { en: 'Multi-Line Insurer', bn: 'বহুমুখী বীমা সংস্থা' },
  },
  {
    name: 'Tata AIG',
    categories: { en: 'Motor · Travel · Commercial', bn: 'মোটর · ভ্রমণ · বাণিজ্যিক' },
    sector: { en: 'General Insurance Provider', bn: 'সাধারণ বীমা সংস্থা' },
  },
  {
    name: 'Go Digit',
    categories: { en: 'Motor · Health · Shop', bn: 'মোটর · স্বাস্থ্য · শপ' },
    sector: { en: 'General Insurance Provider', bn: 'সাধারণ বীমা সংস্থা' },
  },
  {
    name: 'SBI General',
    categories: { en: 'Motor · Health · Home', bn: 'মোটর · স্বাস্থ্য · হোম' },
    sector: { en: 'General Insurance Provider', bn: 'সাধারণ বীমা সংস্থা' },
  },
  {
    name: 'New India Assurance',
    categories: { en: 'Motor · Health · Commercial', bn: 'মোটর · স্বাস্থ্য · বাণিজ্যিক' },
    sector: { en: 'Public Sector General Insurer', bn: 'সরকারি সাধারণ বীমা সংস্থা' },
  },
  {
    name: 'LIC',
    categories: { en: 'Term · Savings · Retirement', bn: 'টার্ম · সঞ্চয় · অবসর' },
    sector: { en: 'Life Insurance Corporation of India', bn: 'ভারতীয় জীবন বীমা নিগম' },
  },
];

export const WHY_CHOOSE_ITEMS: Array<{
  index: string;
  title: BilingualText;
  description: BilingualText;
}> = [
  {
    index: '01',
    title: { en: 'Personalized Insurance Guidance', bn: 'ব্যক্তিগতকৃত বীমা পরামর্শ' },
    description: {
      en: 'Every enquiry begins with understanding your household, vehicle, or business requirements instead of pushing one-size-fits-all plans.',
      bn: 'সবাইকে একই প্ল্যান না দিয়ে আপনার পরিবার, গাড়ি বা ব্যবসার প্রকৃত প্রয়োজন বুঝে পরামর্শ দেওয়া হয়।',
    },
  },
  {
    index: '02',
    title: { en: 'Multiple Insurance Options', bn: 'একাধিক বীমা বিকল্প' },
    description: {
      en: 'Explore coverage categories across motor, health, life, general, and commercial insurance under one dependable advisor.',
      bn: 'মোটর, স্বাস্থ্য, জীবন, সাধারণ ও বাণিজ্যিক—সব ধরনের বীমার বিকল্প এক জায়গায় জানার সুবিধা।',
    },
  },
  {
    index: '03',
    title: { en: 'Easy Policy Enquiry', bn: 'সহজ পলিসি অনুসন্ধান' },
    description: {
      en: 'Share your basic details through a short form, phone call, or WhatsApp message without complicated steps.',
      bn: 'কোনো জটিলতা ছাড়াই ছোট ফর্ম, ফোন কল অথবা হোয়াটসঅ্যাপের মাধ্যমে সহজেই তথ্য জানুন।',
    },
  },
  {
    index: '04',
    title: { en: 'Transparent Assistance', bn: 'স্বচ্ছ ও সৎ সহায়তা' },
    description: {
      en: 'Clear explanations of policy coverage, waiting periods, deductibles, and insurer terms so you decide with confidence.',
      bn: 'কভারেজ, ওয়েটিং পিরিয়ড এবং শর্তাবলীর পরিষ্কার ব্যাখ্যা যাতে আপনি নিশ্চিন্তে সিদ্ধান্ত নিতে পারেন।',
    },
  },
  {
    index: '05',
    title: { en: 'Convenient WhatsApp Communication', bn: 'সুবিধাজনক হোয়াটসঅ্যাপ যোগাযোগ' },
    description: {
      en: 'Receive timely updates, renewal reminders, and answers to quick questions directly on WhatsApp.',
      bn: 'হোয়াটসঅ্যাপে দ্রুত উত্তর, পলিসি তথ্য এবং সময়মতো রিনিউয়াল সংক্রান্ত সহায়তা।',
    },
  },
  {
    index: '06',
    title: { en: 'Local Customer Support in Howrah', bn: 'হাওড়ায় স্থানীয় গ্রাহক সহায়তা' },
    description: {
      en: 'Accessible advisory rooted in Howrah, West Bengal, serving individuals and local businesses across surrounding areas.',
      bn: 'হাওড়া এবং পার্শ্ববর্তী অঞ্চলের ব্যক্তি ও ব্যবসায়ীদের জন্য সহজলভ্য স্থানীয় সহায়তা।',
    },
  },
];

export const PROCESS_STEPS: Array<{
  step: string;
  title: BilingualText;
  description: BilingualText;
}> = [
  {
    step: '01',
    title: { en: 'Share Your Requirement', bn: 'আপনার প্রয়োজন জানান' },
    description: {
      en: 'Call, send a WhatsApp message, or submit the enquiry form with the type of insurance or renewal you need.',
      bn: 'ফোন, হোয়াটসঅ্যাপ বা ওয়েবসাইটের ফর্মের মাধ্যমে আপনার প্রয়োজনীয় বীমা বা রিনিউয়ালের তথ্য জানান।',
    },
  },
  {
    step: '02',
    title: { en: 'Explore Suitable Options', bn: 'উপযুক্ত বিকল্প দেখুন' },
    description: {
      en: 'Review relevant plan categories and coverage structures aligned with your budget and protection goals.',
      bn: 'আপনার বাজেট ও সুরক্ষার লক্ষ্যের সাথে সামঞ্জস্যপূর্ণ উপযুক্ত বীমা বিকল্পগুলো জানুন।',
    },
  },
  {
    step: '03',
    title: { en: 'Compare Coverage and Benefits', bn: 'কভারেজ ও সুবিধা তুলনা করুন' },
    description: {
      en: 'Understand inclusions, key exclusions, add-ons, and insurer terms clearly in English or Bengali.',
      bn: 'ইংরেজি বা বাংলায় পলিসির সুবিধা, শর্তাবলী ও অ্যাড-অনগুলো পরিষ্কারভাবে তুলনা করে বুঝুন।',
    },
  },
  {
    step: '04',
    title: {
      en: 'Get Assistance with Policy Purchase',
      bn: 'পলিসি গ্রহণে সম্পূর্ণ সহায়তা পান',
    },
    description: {
      en: 'Complete documentation smoothly and stay connected for future renewals and policy service queries.',
      bn: 'সঠিকভাবে নথি সম্পন্ন করে পলিসি নিন এবং ভবিষ্যতের রিনিউয়াল ও সহায়তার জন্য যুক্ত থাকুন।',
    },
  },
];

/**
 * EDITABLE TESTIMONIAL PLACEHOLDERS ONLY
 * No fabricated names, star ratings, or fake quotes are used.
 * Replace these entries with verified customer feedback once provided.
 */
export const TESTIMONIAL_PLACEHOLDERS: TestimonialSlot[] = [
  {
    id: 'slot-1',
    slotIndex: '01',
    categoryLabel: { en: 'Motor Insurance Client Slot', bn: 'মোটর বীমা গ্রাহক মতামত স্থান' },
    placeholderHeadline: {
      en: 'Verified Client Feedback — Coming Soon',
      bn: 'যাচাইকৃত গ্রাহক মতামত — শীঘ্রই যুক্ত হবে',
    },
    placeholderNote: {
      en: 'Editable placeholder reserved for a real Motor Insurance client testimonial once supplied and approved for publication.',
      bn: 'প্রকৃত মোটর বীমা গ্রাহকের অনুমোদিত মতামত পাওয়ার পর এখানে যুক্ত করার জন্য সংরক্ষিত।',
    },
  },
  {
    id: 'slot-2',
    slotIndex: '02',
    categoryLabel: { en: 'Health Insurance Client Slot', bn: 'স্বাস্থ্য বীমা গ্রাহক মতামত স্থান' },
    placeholderHeadline: {
      en: 'Verified Client Feedback — Coming Soon',
      bn: 'যাচাইকৃত গ্রাহক মতামত — শীঘ্রই যুক্ত হবে',
    },
    placeholderNote: {
      en: 'Editable placeholder reserved for a real Family or Individual Health Insurance client review in Howrah.',
      bn: 'হাওড়ার প্রকৃত স্বাস্থ্য বীমা গ্রাহকের মতামত পাওয়ার পর এখানে যুক্ত করার জন্য সংরক্ষিত।',
    },
  },
  {
    id: 'slot-3',
    slotIndex: '03',
    categoryLabel: {
      en: 'Life & Business Client Slot',
      bn: 'জীবন ও ব্যবসায়িক বীমা মতামত স্থান',
    },
    placeholderHeadline: {
      en: 'Verified Client Feedback — Coming Soon',
      bn: 'যাচাইকৃত গ্রাহক মতামত — শীঘ্রই যুক্ত হবে',
    },
    placeholderNote: {
      en: 'Editable placeholder reserved for verified Life or Commercial Insurance client feedback. Edit directly in src/data/siteContent.ts.',
      bn: 'জীবন বা বাণিজ্যিক বীমা গ্রাহকের প্রকৃত মতামতের জন্য সংরক্ষিত। src/data/siteContent.ts থেকে সহজেই পরিবর্তনযোগ্য।',
    },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'types',
    question: {
      en: 'Which types of insurance can I get assistance with?',
      bn: 'কোন কোন ধরনের বীমার জন্য আমি সহায়তা পেতে পারি?',
    },
    answer: {
      en: 'You can enquire for assistance across Motor Insurance (two-wheeler, private car, commercial vehicle), Health Insurance (individual, family floater, senior citizen, critical illness), Life Insurance (term, savings, retirement, child plans), General Insurance (personal accident, travel, home), and Commercial Insurance (shop, office, business assets).',
      bn: 'আপনি মোটর বীমা (বাইক, প্রাইভেট কার, বাণিজ্যিক যান), স্বাস্থ্য বীমা (ব্যক্তিগত, ফ্যামিলি ফ্লোটার, সিনিয়র সিটিজেন, ক্রিটিক্যাল ইলনেস), জীবন বীমা (টার্ম, সঞ্চয়, অবসর ও সন্তানের প্ল্যান), সাধারণ বীমা (দুর্ঘটনা, ভ্রমণ, বাড়ি) এবং বাণিজ্যিক বীমা (দোকান, অফিস, ব্যবসায়িক সম্পদ) সংক্রান্ত সহায়তা পেতে পারেন।',
    },
  },
  {
    id: 'renewal',
    question: {
      en: 'Can I renew my existing insurance policy?',
      bn: 'আমি কি আমার বর্তমান বীমা পলিসি রিনিউ করতে পারি?',
    },
    answer: {
      en: 'Yes. Share your existing policy copy or renewal details via WhatsApp or the enquiry form, and you will receive assistance reviewing your renewal terms, add-on options, and timely completion before expiry.',
      bn: 'হ্যাঁ। হোয়াটসঅ্যাপ বা এনকোয়ারি ফর্মের মাধ্যমে আপনার বর্তমান পলিসির তথ্য পাঠালে মেয়াদ শেষ হওয়ার আগেই রিনিউয়াল ও উপযুক্ত বিকল্প পর্যালোচনায় সহায়তা পাবেন।',
    },
  },
  {
    id: 'compare',
    question: {
      en: 'Can I compare insurance options?',
      bn: 'আমি কি বিভিন্ন বীমা বিকল্প তুলনা করে দেখতে পারি?',
    },
    answer: {
      en: 'Yes. Comparing coverage structure, inclusions, deductibles, waiting periods, and exclusions is a core part of the advisory process so you can choose a policy that aligns with your needs and budget.',
      bn: 'অবশ্যই। বিভিন্ন প্ল্যানের কভারেজ, সুবিধা, ওয়েটিং পিরিয়ড ও শর্তাবলী তুলনা করে বোঝানো আমাদের পরিষেবার মূল অংশ, যাতে আপনি সঠিক সিদ্ধান্ত নিতে পারেন।',
    },
  },
  {
    id: 'commercial',
    question: {
      en: 'Can I get assistance for commercial vehicles?',
      bn: 'বাণিজ্যিক যানবাহনের (Commercial Vehicle) বীমার জন্য কি সহায়তা পাওয়া যায়?',
    },
    answer: {
      en: 'Yes. Assistance is available for commercial vehicle insurance — including goods-carrying vehicles, passenger vehicles, third-party liability, and comprehensive covers, as well as timely policy renewals.',
      bn: 'হ্যাঁ। পণ্যবাহী বা যাত্রীবাহী বাণিজ্যিক যানবাহনের থার্ড পার্টি ও কম্প্রিহেনসিভ বীমা এবং সময়মতো রিনিউয়ালের জন্য সম্পূর্ণ সহায়তা দেওয়া হয়।',
    },
  },
  {
    id: 'contact',
    question: {
      en: 'How can I contact you?',
      bn: 'আমি আপনার সাথে কীভাবে যোগাযোগ করতে পারি?',
    },
    answer: {
      en: 'You can call directly at 9073638507, chat on WhatsApp using any WhatsApp button on this website, or submit your requirement through the Contact Me form below for a callback.',
      bn: 'আপনি সরাসরি 9073638507 নম্বরে ফোন করতে পারেন, ওয়েবসাইটের হোয়াটসঅ্যাপ বাটনে ক্লিক করে মেসেজ পাঠাতে পারেন, অথবা নিচের যোগাযোগ ফর্মটি পূরণ করে কলব্যাকের অনুরোধ জানাতে পারেন।',
    },
  },
  {
    id: 'bengali',
    question: {
      en: 'Do you provide assistance in Bengali?',
      bn: 'আপনি কি বাংলায় সহায়তা প্রদান করেন?',
    },
    answer: {
      en: 'Yes, complete guidance and consultation are available in both Bengali and English so every policy term is comfortable and clear for you and your family.',
      bn: 'হ্যাঁ, বাংলা এবং ইংরেজি—উভয় ভাষাতেই সম্পূর্ণ পরামর্শ ও সহায়তা প্রদান করা হয়, যাতে প্রতিটি শর্ত আপনার ও আপনার পরিবারের কাছে সহজবোধ্য হয়।',
    },
  },
];

export const DISCLAIMER_TEXT: BilingualText = {
  en: 'Insurance is the subject matter of solicitation. Policy benefits, exclusions, terms and conditions vary by insurer and product. Final policy issuance and claims decisions are subject to the respective insurer’s terms and conditions.',
  bn: 'বীমা হলো অনুরোধের বিষয় (Insurance is the subject matter of solicitation)। পলিসির সুবিধা, বাদ পড়া শর্তাবলী এবং নিয়মকানুন বীমা সংস্থা ও পণ্য অনুযায়ী পরিবর্তিত হয়। চূড়ান্ত পলিসি ইস্যু এবং ক্লেইম সংক্রান্ত সিদ্ধান্ত সংশ্লিষ্ট বীমা সংস্থার শর্তাবলীর অধীন।',
};

export const CONTACT_CATEGORIES: Array<{ value: string; label: BilingualText }> = [
  { value: 'Motor Insurance', label: { en: 'Motor Insurance', bn: 'মোটর বীমা' } },
  { value: 'Health Insurance', label: { en: 'Health Insurance', bn: 'স্বাস্থ্য বীমা' } },
  { value: 'Life Insurance', label: { en: 'Life Insurance', bn: 'জীবন বীমা' } },
  { value: 'General Insurance', label: { en: 'General Insurance', bn: 'সাধারণ বীমা' } },
  { value: 'Commercial Insurance', label: { en: 'Commercial Insurance', bn: 'বাণিজ্যিক বীমা' } },
  { value: 'Policy Renewal', label: { en: 'Policy Renewal', bn: 'পলিসি রিনিউয়াল' } },
  { value: 'Other Enquiry', label: { en: 'Other Enquiry', bn: 'অন্যান্য অনুসন্ধান' } },
];
