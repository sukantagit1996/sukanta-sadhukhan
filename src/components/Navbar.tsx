import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ADVISOR_PROFILE, NAV_LINKS, type Language } from '../data/siteContent';

interface NavbarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export function Navbar({ lang, onLanguageChange }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean text wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#0B1F3A] whitespace-nowrap shrink-0 hover:text-[#1E40AF] transition-colors"
        >
          {lang === 'bn' ? ADVISOR_PROFILE.brandNameBn : ADVISOR_PROFILE.brandName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0B1F3A] border-b-2 border-transparent hover:border-[#B8924A] transition-colors duration-150"
            >
              {item.label[lang]}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action on desktop, menu toggle on mobile */}
        <div className="flex items-center shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            {lang === 'bn' ? 'যোগাযোগ করুন' : 'Enquire Now'}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B1F3A] hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-5">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 text-base font-medium text-[#0B1F3A] hover:bg-slate-50 rounded-lg transition-colors"
              >
                {item.label[lang]}
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex items-center p-1 bg-slate-100 rounded-lg"
            >
              <button
                type="button"
                onClick={() => {
                  onLanguageChange('en');
                  setMobileOpen(false);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => {
                  onLanguageChange('bn');
                  setMobileOpen(false);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'bn'
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                বাংলা
              </button>
            </div>

            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'bn' ? 'যোগাযোগ করুন' : 'Enquire Now'}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
