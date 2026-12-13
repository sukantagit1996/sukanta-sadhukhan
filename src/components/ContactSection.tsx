import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  ADVISOR_PROFILE,
  buildWhatsAppUrl,
  CONTACT_CATEGORIES,
  SITE_ASSETS,
  type Language,
} from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface ContactSectionProps {
  lang: Language;
  preselectedCategory: string;
}

interface SubmittedReceipt {
  referenceId: string;
  fullName: string;
  mobileNumber: string;
  insuranceCategory: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  mobileNumber?: string;
  insuranceCategory?: string;
  general?: string;
}

function validateClientMobile(raw: string): boolean {
  const digits = raw.replace(/[\s\-()+]/g, '');
  let normalized = digits;
  if (normalized.length === 12 && normalized.startsWith('91')) {
    normalized = normalized.slice(2);
  } else if (normalized.length === 11 && normalized.startsWith('0')) {
    normalized = normalized.slice(1);
  }
  return /^[6-9]\d{9}$/.test(normalized);
}

export function ContactSection({
  lang,
  preselectedCategory,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [insuranceCategory, setInsuranceCategory] = useState(
    preselectedCategory || CONTACT_CATEGORIES[0].value,
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  useEffect(() => {
    if (preselectedCategory) {
      setInsuranceCategory(preselectedCategory);
      setReceipt(null);
    }
  }, [preselectedCategory]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});

    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    if (trimmedName.length < 2) {
      nextErrors.fullName =
        lang === 'bn'
          ? 'অনুগ্রহ করে আপনার সম্পূর্ণ নাম লিখুন (কমপক্ষে ২ অক্ষর)।'
          : 'Please enter your full name (at least 2 characters).';
    }
    if (!validateClientMobile(mobileNumber)) {
      nextErrors.mobileNumber =
        lang === 'bn'
          ? 'অনুগ্রহ করে একটি বৈধ ১০ সংখ্যার ভারতীয় মোবাইল নম্বর লিখুন।'
          : 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!insuranceCategory) {
      nextErrors.insuranceCategory =
        lang === 'bn'
          ? 'অনুগ্রহ করে একটি বীমা বিভাগ নির্বাচন করুন।'
          : 'Please select an insurance category.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: trimmedName,
          mobileNumber: mobileNumber.trim(),
          insuranceCategory,
          message: message.trim(),
          language: lang,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: FormErrors;
        enquiry?: SubmittedReceipt;
      };

      if (!response.ok || !payload.ok || !payload.enquiry) {
        setErrors({
          ...(payload.fieldErrors ?? {}),
          general:
            payload.error ||
            (lang === 'bn'
              ? 'ফর্ম জমা দিতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন বা 9073638507 নম্বরে কল করুন।'
              : 'Unable to submit enquiry right now. Please try again or call 9073638507 directly.'),
        });
        return;
      }

      setReceipt(payload.enquiry);
      setFullName('');
      setMobileNumber('');
      setMessage('');
    } catch {
      setErrors({
        general:
          lang === 'bn'
            ? 'নেটওয়ার্ক সংযোগে ত্রুটি হয়েছে। অনুগ্রহ করে সরাসরি হোয়াটসঅ্যাপ বা ফোনে যোগাযোগ করুন।'
            : 'Network error while sending your enquiry. You can also reach out directly on WhatsApp or call 9073638507.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappReceiptMessage = receipt
    ? `Hello Sukanta, I just submitted an enquiry (Ref: ${receipt.referenceId}). Name: ${receipt.fullName}, Mobile: ${receipt.mobileNumber}, Category: ${receipt.insuranceCategory}.${receipt.message ? ` Details: ${receipt.message}` : ''}`
    : ADVISOR_PROFILE.defaultWhatsappMessage;

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#9E7B38]">
            {lang === 'bn' ? 'সরাসরি পরামর্শ ও অনুসন্ধান' : 'Direct Consultation'}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A]">
            {lang === 'bn' ? 'যোগাযোগ করুন' : 'Contact Me'}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {lang === 'bn'
              ? 'নতুন পলিসি, তুলনামূলক আলোচনা বা রিনিউয়াল সহায়তার জন্য ফোন, হোয়াটসঅ্যাপ বা নিচের ফর্মের মাধ্যমে যোগাযোগ করুন।'
              : 'Reach out by phone, WhatsApp, or the enquiry form below for new insurance guidance, coverage comparisons, or renewal support.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Advisor Direct Details + Howrah Map Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-xl border border-slate-200/90 overflow-hidden">
              <div className="relative h-44 bg-[#0B1F3A]">
                <ResilientImage
                  src={SITE_ASSETS.howrahTwilight}
                  alt="Howrah Bridge illuminated at twilight over the Hooghly River, Howrah, West Bengal"
                  className="w-full h-full object-cover"
                  fallbackTitle="Howrah, West Bengal"
                  fallbackSubtitle="Local Insurance Advisory"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071529]/85 via-[#071529]/30 to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <p className="font-display text-xl font-semibold">
                    {lang === 'bn'
                      ? ADVISOR_PROFILE.brandNameBn
                      : ADVISOR_PROFILE.brandName}
                  </p>
                  <p className="text-xs text-slate-200 mt-0.5">
                    {ADVISOR_PROFILE.title[lang]} · {ADVISOR_PROFILE.location[lang]}
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-5">
                {/* Click-to-Call */}
                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {lang === 'bn' ? 'ফোন (ক্লিক করে কল করুন)' : 'Phone (Click to Call)'}
                    </p>
                    <a
                      href={ADVISOR_PROFILE.phoneHref}
                      className="text-base font-semibold text-[#0B1F3A] hover:text-[#1E40AF] transition-colors tabular-nums"
                    >
                      {ADVISOR_PROFILE.phoneFormatted}
                    </a>
                  </div>
                </div>

                {/* WhatsApp Chat */}
                <div className="flex items-start gap-3.5 pt-4 border-t border-slate-100">
                  <MessageCircle
                    className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {lang === 'bn' ? 'হোয়াটসঅ্যাপ চ্যাট' : 'WhatsApp Consultation'}
                    </p>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:text-[#0B1F3A] transition-colors mt-0.5"
                    >
                      <span>
                        {lang === 'bn'
                          ? 'হোয়াটসঅ্যাপে সরাসরি মেসেজ পাঠান'
                          : 'Start WhatsApp Chat'}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Editable Email Placeholder */}
                <div className="flex items-start gap-3.5 pt-4 border-t border-slate-100">
                  <Mail
                    className="w-5 h-5 text-[#9E7B38] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {lang === 'bn' ? 'ইমেইল (সম্পাদনযোগ্য)' : 'Email Address (Placeholder)'}
                    </p>
                    {ADVISOR_PROFILE.emailAddress ? (
                      <a
                        href={`mailto:${ADVISOR_PROFILE.emailAddress}`}
                        className="text-sm font-semibold text-[#0B1F3A] hover:text-[#1E40AF] transition-colors"
                      >
                        {ADVISOR_PROFILE.emailAddress}
                      </a>
                    ) : (
                      <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                        {ADVISOR_PROFILE.emailPlaceholderLabel[lang]}
                      </p>
                    )}
                  </div>
                </div>

                {/* Location & Service Area */}
                <div className="flex items-start gap-3.5 pt-4 border-t border-slate-100">
                  <MapPin
                    className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {lang === 'bn' ? 'অবস্থান ও পরিষেবা এলাকা' : 'Location & Service Area'}
                    </p>
                    <p className="text-sm font-semibold text-[#0B1F3A]">
                      {ADVISOR_PROFILE.location[lang]}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {ADVISOR_PROFILE.serviceArea[lang]}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Location Placeholder */}
            <div className="bg-white rounded-xl border border-dashed border-slate-300 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#9E7B38]">
                    {lang === 'bn'
                      ? 'গুগল ম্যাপ লোকেশন প্লেসহোল্ডার'
                      : 'Google Maps Location Placeholder'}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0B1F3A]">
                    {ADVISOR_PROFILE.officeAddressNote[lang]}
                  </p>
                </div>
                <MapPin
                  className="w-5 h-5 text-slate-400 shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <span className="text-xs text-slate-500 tabular-nums">
                  22.5958° N, 88.2636° E · Howrah
                </span>
                <a
                  href={ADVISOR_PROFILE.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>
                    {lang === 'bn' ? 'ম্যাপে হাওড়া দেখুন' : 'View Howrah on Maps'}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Functional Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200/90 p-6 sm:p-8 lg:p-10">
            {receipt ? (
              <div className="space-y-6" role="status" aria-live="polite">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                      {lang === 'bn'
                        ? 'আপনার অনুসন্ধান সফলভাবে গৃহীত হয়েছে'
                        : 'Enquiry Received Successfully'}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {lang === 'bn'
                        ? 'ধন্যবাদ! আপনার অনুরোধ নথিভুক্ত হয়েছে। দ্রুত সাড়ার জন্য আপনি নিচের বাটন থেকে সরাসরি হোয়াটসঅ্যাপেও তথ্যটি পাঠাতে পারেন।'
                        : 'Thank you for reaching out. Your enquiry has been recorded. For faster response, you can also forward this summary directly to Sukanta on WhatsApp.'}
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-slate-200 text-sm">
                  <div>
                    <dt className="text-xs text-slate-500">
                      {lang === 'bn' ? 'রেফারেন্স নম্বর' : 'Reference ID'}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#0B1F3A] tabular-nums">
                      {receipt.referenceId}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">
                      {lang === 'bn' ? 'বীমা বিভাগ' : 'Insurance Category'}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#0B1F3A]">
                      {receipt.insuranceCategory}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">
                      {lang === 'bn' ? 'নাম' : 'Full Name'}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#0B1F3A]">
                      {receipt.fullName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">
                      {lang === 'bn' ? 'মোবাইল নম্বর' : 'Mobile Number'}
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#0B1F3A] tabular-nums">
                      +91 {receipt.mobileNumber}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(whatsappReceiptMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {lang === 'bn'
                        ? 'হোয়াটসঅ্যাপেও পাঠান'
                        : 'Also Send on WhatsApp'}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#0B1F3A] bg-white border border-slate-300 hover:border-[#0B1F3A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {lang === 'bn'
                      ? 'আরেকটি অনুসন্ধান পাঠান'
                      : 'Submit Another Enquiry'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                    {lang === 'bn'
                      ? 'কলব্যাক বা পরামর্শের জন্য ফর্ম পূরণ করুন'
                      : 'Request Insurance Assistance'}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {lang === 'bn'
                      ? 'আপনার তথ্য সম্পূর্ণ গোপনীয় রাখা হয় এবং শুধুমাত্র বীমা সহায়তার জন্য ব্যবহৃত হয়।'
                      : 'Share your requirement below. Your contact details are used strictly to assist with your enquiry.'}
                  </p>
                </div>

                {errors.general && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                  >
                    <AlertCircle
                      className="w-4 h-4 shrink-0 mt-0.5 text-red-700"
                      aria-hidden="true"
                    />
                    <span>{errors.general}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-full-name"
                      className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                    >
                      {lang === 'bn' ? 'সম্পূর্ণ নাম *' : 'Full Name *'}
                    </label>
                    <input
                      id="enquiry-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={100}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={
                        lang === 'bn' ? 'আপনার নাম লিখুন' : 'Enter your full name'
                      }
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? 'error-full-name' : undefined
                      }
                      className={`w-full px-4 py-3 text-sm rounded-lg border bg-white text-[#0B1F3A] placeholder:text-slate-400 transition-colors ${
                        errors.fullName
                          ? 'border-red-500'
                          : 'border-slate-300 hover:border-slate-400 focus:border-[#1E40AF]'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="error-full-name"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-mobile"
                      className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                    >
                      {lang === 'bn' ? 'মোবাইল নম্বর *' : 'Mobile Number *'}
                    </label>
                    <input
                      id="enquiry-mobile"
                      name="mobileNumber"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      maxLength={16}
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder={
                        lang === 'bn' ? '১০ সংখ্যার মোবাইল নম্বর' : '10-digit mobile number'
                      }
                      aria-invalid={Boolean(errors.mobileNumber)}
                      aria-describedby={
                        errors.mobileNumber ? 'error-mobile' : undefined
                      }
                      className={`w-full px-4 py-3 text-sm rounded-lg border bg-white text-[#0B1F3A] placeholder:text-slate-400 tabular-nums transition-colors ${
                        errors.mobileNumber
                          ? 'border-red-500'
                          : 'border-slate-300 hover:border-slate-400 focus:border-[#1E40AF]'
                      }`}
                    />
                    {errors.mobileNumber && (
                      <p
                        id="error-mobile"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.mobileNumber}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-category"
                    className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                  >
                    {lang === 'bn' ? 'বীমা বিভাগ *' : 'Insurance Category *'}
                  </label>
                  <select
                    id="enquiry-category"
                    name="insuranceCategory"
                    value={insuranceCategory}
                    onChange={(e) => setInsuranceCategory(e.target.value)}
                    aria-invalid={Boolean(errors.insuranceCategory)}
                    className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 hover:border-slate-400 focus:border-[#1E40AF] bg-white text-[#0B1F3A] transition-colors"
                  >
                    {CONTACT_CATEGORIES.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label[lang]}
                      </option>
                    ))}
                  </select>
                  {errors.insuranceCategory && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.insuranceCategory}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                  >
                    {lang === 'bn' ? 'বার্তা / বিবরণ' : 'Message'}
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    maxLength={1000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      lang === 'bn'
                        ? 'আপনার প্রয়োজন সম্পর্কে সংক্ষেপে লিখুন (যেমন: গাড়ির মডেল, পরিবারের সদস্য সংখ্যা বা রিনিউয়াল তারিখ)...'
                        : 'Share brief details such as vehicle type, family members to cover, or policy renewal date...'
                    }
                    className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 hover:border-slate-400 focus:border-[#1E40AF] bg-white text-[#0B1F3A] placeholder:text-slate-400 transition-colors resize-y"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#1E40AF] disabled:opacity-60 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {submitting
                        ? lang === 'bn'
                          ? 'পাঠানো হচ্ছে...'
                          : 'Submitting...'
                        : lang === 'bn'
                          ? 'অনুসন্ধান জমা দিন'
                          : 'Submit Enquiry'}
                    </span>
                  </button>

                  <p className="text-xs text-slate-500">
                    {lang === 'bn'
                      ? 'জরুরি প্রয়োজনে সরাসরি কল করুন: 9073638507'
                      : 'Need immediate assistance? Call 9073638507'}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
