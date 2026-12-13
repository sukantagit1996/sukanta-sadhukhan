import { useRef, useState, type ChangeEvent } from 'react';
import { ImagePlus, RotateCcw, UserRound } from 'lucide-react';
import {
  ABOUT_CONTENT,
  ADVISOR_PROFILE,
  SITE_ASSETS,
  type Language,
} from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const [previewPhotoUrl, setPreviewPhotoUrl] = useState<string | null>(
    SITE_ASSETS.advisorPortraitUrl,
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handlePreviewFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewPhotoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section id="about" className="py-16 sm:py-24 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editable Profile Photograph Placeholder + Atmospheric Desk Detail */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-xl border border-slate-200/90 p-5 sm:p-6">
              <div className="relative aspect-[3/4] w-full rounded-lg overflow-hidden bg-[#0B1F3A] border border-slate-200/80 flex flex-col items-center justify-center text-center">
                {previewPhotoUrl ? (
                  <img
                    src={previewPhotoUrl}
                    alt={`${ADVISOR_PROFILE.brandName} — ${ADVISOR_PROFILE.title.en}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="p-8 flex flex-col items-center justify-center h-full w-full bg-gradient-to-b from-[#0B1F3A] to-[#132C50] text-white">
                    <div className="w-24 h-24 rounded-full border border-[#C9A45C]/50 bg-white/5 flex items-center justify-center mb-6">
                      <span className="font-display text-3xl font-semibold text-[#E6C987] tracking-wide">
                        {ADVISOR_PROFILE.monogram}
                      </span>
                    </div>
                    <UserRound
                      className="w-5 h-5 text-[#C9A45C] mb-2"
                      aria-hidden="true"
                    />
                    <p className="font-display text-xl font-semibold tracking-tight">
                      {ABOUT_CONTENT.portraitPlaceholderTitle[lang]}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xs">
                      {ABOUT_CONTENT.portraitPlaceholderNote[lang]}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200/80">
                <div>
                  <p className="font-display text-lg font-semibold text-[#0B1F3A]">
                    {lang === 'bn'
                      ? ADVISOR_PROFILE.brandNameBn
                      : ADVISOR_PROFILE.brandName}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {ADVISOR_PROFILE.title[lang]} · {ADVISOR_PROFILE.location[lang]}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePreviewFile}
                    className="sr-only"
                    aria-label="Preview advisor profile photo locally"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0B1F3A] bg-slate-100 hover:bg-slate-200/80 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {lang === 'bn' ? 'ছবি প্রিভিউ' : 'Preview Photo'}
                    </span>
                  </button>
                  {previewPhotoUrl && !SITE_ASSETS.advisorPortraitUrl && (
                    <button
                      type="button"
                      onClick={() => setPreviewPhotoUrl(null)}
                      aria-label="Reset photo placeholder"
                      className="inline-flex items-center justify-center w-8 h-8 text-slate-500 hover:text-[#0B1F3A] bg-slate-100 hover:bg-slate-200/80 rounded-md transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Subtle Secondary Editorial Accent Image */}
            <div className="hidden lg:block rounded-xl overflow-hidden border border-slate-200/90 aspect-[16/9]">
              <ResilientImage
                src={SITE_ASSETS.advisoryDesk}
                alt="Calm financial advisory desk with portfolio folder"
                className="w-full h-full object-cover"
                fallbackTitle="Transparent Consultation"
                fallbackSubtitle="Dedicated Policy Support"
              />
            </div>
          </div>

          {/* Right Column: Narrative + 6 Structured Advisory Highlights */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#9E7B38]">
              {ABOUT_CONTENT.kicker[lang]}
            </p>

            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A]">
              {ABOUT_CONTENT.heading[lang]}
            </h2>

            <p className="mt-3 text-base font-medium text-[#1E40AF]">
              {lang === 'bn'
                ? `${ADVISOR_PROFILE.brandNameBn} — ${ADVISOR_PROFILE.location.bn}`
                : `${ADVISOR_PROFILE.brandName} — ${ADVISOR_PROFILE.location.en}`}
            </p>

            <div className="mt-6 space-y-4 text-base text-slate-600 leading-relaxed max-w-2xl">
              <p>{ABOUT_CONTENT.leadParagraph[lang]}</p>
              <p>{ABOUT_CONTENT.secondaryParagraph[lang]}</p>
            </div>

            {/* 6 Highlights separated cleanly by hairline dividers (no nested cards) */}
            <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
              {ABOUT_CONTENT.highlights.map((item, index) => (
                <div key={item.title.en} className="space-y-1.5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-xs font-semibold text-[#9E7B38] tabular-nums">
                      0{index + 1}.
                    </span>
                    <h3 className="text-base font-semibold text-[#0B1F3A]">
                      {item.title[lang]}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed pl-7">
                    {item.detail[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
