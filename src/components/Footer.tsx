import { ExternalLink, MessageCircle, Phone } from 'lucide-react';
import {
  ADVISOR_PROFILE,
  buildWhatsAppUrl,
  DISCLAIMER_TEXT,
  NAV_LINKS,
  SERVICES_LIST,
  type Language,
  type ServiceItem,
} from '../data/siteContent';

interface FooterProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onSelectService: (service: ServiceItem) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export function Footer({
  lang,
  onLanguageChange,
  onSelectService,
  onOpenLegal,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#071529] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-4">
            <p className="font-display text-2xl font-semibold text-white tracking-tight">
              {lang === 'bn'
                ? ADVISOR_PROFILE.brandNameBn
                : ADVISOR_PROFILE.brandName}
            </p>
            <p className="text-sm text-[#E6C987] font-medium">
              {ADVISOR_PROFILE.title[lang]}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {lang === 'bn'
                ? 'হাওড়া, পশ্চিমবঙ্গ এবং পার্শ্ববর্তী অঞ্চলের ব্যক্তি, পরিবার ও ব্যবসায়ীদের জন্য স্বচ্ছ ও নির্ভরযোগ্য বীমা সহায়তা।'
                : 'Transparent personal insurance advisory serving individuals, families, vehicle owners, and businesses across Howrah, West Bengal.'}
            </p>

            {/* Quick Language Toggle in Footer */}
            <div className="pt-2 flex items-center gap-3 text-xs">
              <span className="text-slate-400">
                {lang === 'bn' ? 'ভাষা:' : 'Language:'}
              </span>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`cursor-pointer transition-colors ${
                  lang === 'en'
                    ? 'text-white font-semibold underline underline-offset-4'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                English
              </button>
              <span aria-hidden="true" className="text-slate-600">
                /
              </span>
              <button
                type="button"
                onClick={() => onLanguageChange('bn')}
                className={`cursor-pointer transition-colors ${
                  lang === 'bn'
                    ? 'text-white font-semibold underline underline-offset-4'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">
              {lang === 'bn' ? 'দ্রুত নেভিগেশন' : 'Quick Links'}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label[lang]}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {lang === 'bn' ? 'যোগাযোগ' : 'Contact'}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Insurance Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">
              {lang === 'bn' ? 'বীমা পরিষেবা' : 'Insurance Services'}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES_LIST.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {service.title[lang]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Details & Social Placeholders */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white">
              {lang === 'bn' ? 'যোগাযোগের তথ্য' : 'Contact Details'}
            </h3>
            <div className="space-y-2.5 text-sm text-slate-400">
              <p>{ADVISOR_PROFILE.location[lang]}</p>
              <p>
                <a
                  href={ADVISOR_PROFILE.phoneHref}
                  className="inline-flex items-center gap-2 text-white hover:text-[#E6C987] transition-colors tabular-nums font-medium"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{ADVISOR_PROFILE.phoneFormatted}</span>
                </a>
              </p>
              <p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {lang === 'bn' ? 'হোয়াটসঅ্যাপ সহায়তা' : 'WhatsApp Support'}
                  </span>
                </a>
              </p>
            </div>

            {/* Social Media Integration Placeholders (no broken # links) */}
            <div className="pt-3 border-t border-white/10">
              <p className="text-xs font-medium text-slate-400">
                {lang === 'bn'
                  ? 'সোশ্যাল মিডিয়া (সম্পাদনযোগ্য)'
                  : 'Social Profiles (Editable Placeholders)'}
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-400">
                {ADVISOR_PROFILE.socials.map((social) => (
                  <li key={social.platform}>
                    {social.url ? (
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                      >
                        <span>{social.platform}</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span>
                        {social.platform} —{' '}
                        <span className="text-slate-500">
                          {lang === 'bn'
                            ? 'লিংক যুক্ত করা হয়নি'
                            : 'Link not configured yet'}
                        </span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Regulatory Disclaimer (Verbatim) */}
        <div className="py-6 border-b border-white/10">
          <p className="text-xs font-semibold text-[#E6C987] mb-1.5">
            {lang === 'bn' ? 'গুরুত্বপূর্ণ ঘোষণা (Disclaimer)' : 'Disclaimer'}
          </p>
          <p className="text-xs text-slate-400 leading-relaxed">
            {DISCLAIMER_TEXT[lang]}
          </p>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p className="tabular-nums">
            © {year} {ADVISOR_PROFILE.brandName}.{' '}
            {lang === 'bn' ? 'সর্বস্বত্ব সংরক্ষিত।' : 'All rights reserved.'}
          </p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'গোপনীয়তা নীতি' : 'Privacy Policy'}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'শর্তাবলী' : 'Terms & Conditions'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
