import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import {
  ADVISOR_PROFILE,
  buildWhatsAppUrl,
  HERO_CONTENT,
  SITE_ASSETS,
  type Language,
} from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export function HeroSection({ lang, onLanguageChange }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="bg-white border-b border-slate-200/80 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Utility Bar inside Hero: Regional trust text + Bilingual switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-200/80">
          <p className="text-xs sm:text-sm font-medium text-slate-600 tracking-tight">
            {HERO_CONTENT.regionLine[lang]}
          </p>

          <div
            role="group"
            aria-label="Select website language"
            className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200/70"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={lang === 'en'}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('bn')}
              aria-pressed={lang === 'bn'}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'bn'
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>

        {/* 2-Column Balanced Split (items-stretch for equal visual anchor height) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-sm font-semibold text-[#9E7B38] tracking-wide mb-4">
                {ADVISOR_PROFILE.brandName} · {ADVISOR_PROFILE.title[lang]}
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.65rem)] font-semibold leading-[1.1] tracking-tight text-[#0B1F3A] max-w-xl">
                {HERO_CONTENT.heading[lang]}
              </h1>

              {/* Signature Bengali Supporting Statement */}
              <p className="mt-5 text-lg sm:text-xl font-medium text-[#1E40AF] leading-relaxed font-bengali">
                {lang === 'en'
                  ? HERO_CONTENT.bengaliSupportingText
                  : HERO_CONTENT.bengaliSupportingText}
              </p>
              {lang === 'bn' && (
                <p className="mt-1 text-sm text-slate-500">
                  {HERO_CONTENT.englishSupportingText}
                </p>
              )}

              <p className="mt-6 text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-xl">
                {HERO_CONTENT.description[lang]}
              </p>
            </div>

            <div className="mt-9">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>{HERO_CONTENT.primaryCta[lang]}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#0B1F3A] bg-white border border-slate-300 hover:border-[#0B1F3A] hover:bg-slate-50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-[#1E40AF]" aria-hidden="true" />
                  <span>{HERO_CONTENT.secondaryCta[lang]}</span>
                </a>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
                <a
                  href={ADVISOR_PROFILE.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-[#0B1F3A] hover:text-[#1E40AF] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#9E7B38]" aria-hidden="true" />
                  <span>{ADVISOR_PROFILE.phoneFormatted}</span>
                </a>
                <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
                  |
                </span>
                <span>{ADVISOR_PROFILE.location[lang]}</span>
              </div>
            </div>
          </div>

          {/* Dominant Visual Carrier */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[450px] rounded-xl overflow-hidden border border-slate-200 bg-[#0B1F3A]">
              <ResilientImage
                src={SITE_ASSETS.heroEditorial}
                alt="Modern residential home and private vehicle at golden hour symbolizing family financial protection and vehicle insurance"
                className="w-full h-full object-cover"
                fallbackTitle="Family, Home & Vehicle Protection"
                fallbackSubtitle="Sukanta Sadhukhan · Howrah"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071529]/80 via-[#071529]/20 to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 text-white">
                <p className="text-xs font-medium text-[#E6C987] tracking-wide">
                  {lang === 'bn'
                    ? 'পরিবার · যানবাহন · স্বাস্থ্য · ব্যবসা'
                    : 'Family · Vehicle · Health · Business'}
                </p>
                <p className="mt-1.5 font-display text-lg sm:text-xl font-medium leading-snug max-w-md">
                  {lang === 'bn'
                    ? 'সঠিক পরামর্শ ও স্বচ্ছ তথ্যের মাধ্যমে নির্ভরযোগ্য সুরক্ষা পরিকল্পনা।'
                    : 'Clear guidance and dependable assistance for every stage of protection.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Advisory Summary Strip below Hero Split */}
        <div className="mt-12 pt-8 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_CONTENT.highlightsStrip.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <p className="text-xs font-medium text-slate-500">{item.label[lang]}</p>
              <p className="text-sm sm:text-base font-semibold text-[#0B1F3A] tabular-nums">
                {item.value[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
