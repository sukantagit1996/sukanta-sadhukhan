import { useEffect } from 'react';
import { ArrowRight, Check, MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  DISCLAIMER_TEXT,
  type Language,
  type ServiceItem,
} from '../data/siteContent';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  lang: Language;
  onClose: () => void;
  onSelectForEnquiry: (categoryValue: string) => void;
}

export function ServiceDetailModal({
  service,
  lang,
  onClose,
  onSelectForEnquiry,
}: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#071529]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#9E7B38] tabular-nums">
              {service.index}. {lang === 'bn' ? 'বীমা বিভাগ' : 'Insurance Category'}
            </p>
            <h3
              id="service-modal-title"
              className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A]"
            >
              {service.title[lang]}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-slate-500 hover:text-[#0B1F3A] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-7">
          <p className="text-base text-slate-600 leading-relaxed">
            {service.shortDescription[lang]}
          </p>

          <div>
            <h4 className="text-sm font-semibold text-[#0B1F3A]">
              {lang === 'bn'
                ? 'কভারেজ ও সহায়তার ক্ষেত্রসমূহ'
                : 'Coverage Areas Included'}
            </h4>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.coverages.map((cov) => (
                <li
                  key={cov.en}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <Check
                    className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{cov[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-slate-200">
            <h4 className="text-sm font-semibold text-[#0B1F3A]">
              {lang === 'bn' ? 'কাদের জন্য উপযোগী' : 'Who This Suits'}
            </h4>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {service.idealFor[lang]}
            </p>
          </div>

          <div className="pt-5 border-t border-slate-200">
            <h4 className="text-sm font-semibold text-[#0B1F3A]">
              {lang === 'bn'
                ? 'অনুসন্ধানের সময় যে তথ্যগুলো সাথে রাখলে সুবিধা হবে'
                : 'Helpful Details to Keep Ready for Your Enquiry'}
            </h4>
            <ul className="mt-3 space-y-2">
              {service.enquiryChecklist.map((item, idx) => (
                <li
                  key={item.en}
                  className="flex items-baseline gap-2.5 text-sm text-slate-600"
                >
                  <span className="text-xs font-semibold text-[#9E7B38] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectForEnquiry(service.categoryValue)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                {lang === 'bn'
                  ? 'কলব্যাকের জন্য ফর্ম পূরণ করুন'
                  : 'Request Callback for This Plan'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={buildWhatsAppUrl(service.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1F3A] bg-white border border-slate-300 hover:border-[#0B1F3A] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle
                className="w-4 h-4 text-[#1E40AF]"
                aria-hidden="true"
              />
              <span>
                {lang === 'bn' ? 'হোয়াটসঅ্যাপে জিজ্ঞাসা করুন' : 'Enquire on WhatsApp'}
              </span>
            </a>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed pt-2">
            {DISCLAIMER_TEXT[lang]}
          </p>
        </div>
      </div>
    </div>
  );
}
