import { useEffect } from 'react';
import { X } from 'lucide-react';
import {
  ADVISOR_PROFILE,
  DISCLAIMER_TEXT,
  type Language,
} from '../data/siteContent';

interface LegalModalProps {
  docType: 'privacy' | 'terms' | null;
  lang: Language;
  onClose: () => void;
}

export function LegalModal({ docType, lang, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#071529]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white rounded-xl border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <h3
            id="legal-modal-title"
            className="font-display text-2xl font-semibold text-[#0B1F3A]"
          >
            {isPrivacy
              ? lang === 'bn'
                ? 'গোপনীয়তা নীতি (Privacy Policy)'
                : 'Privacy Policy'
              : lang === 'bn'
                ? 'ব্যবহারের শর্তাবলী (Terms & Conditions)'
                : 'Terms & Conditions'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal dialog"
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-slate-500 hover:text-[#0B1F3A] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-sm text-slate-600 leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                {lang === 'bn'
                  ? `এই ওয়েবসাইটটি ${ADVISOR_PROFILE.brandNameBn} (হাওড়া, পশ্চিমবঙ্গ) কর্তৃক পরিচালিত ব্যক্তিগত বীমা পরামর্শ পোর্টফোলিও। আমরা আপনার ব্যক্তিগত তথ্যের গোপনীয়তাকে সম্মান করি।`
                  : `This website is the personal insurance advisory portfolio of ${ADVISOR_PROFILE.brandName}, based in ${ADVISOR_PROFILE.location.en}. We respect your privacy and handle enquiry information responsibly.`}
              </p>
              <div>
                <h4 className="font-semibold text-[#0B1F3A] mb-1">
                  {lang === 'bn' ? '১. সংগৃহীত তথ্য' : '1. Information You Provide'}
                </h4>
                <p>
                  {lang === 'bn'
                    ? 'আপনি যখন যোগাযোগ ফর্ম পূরণ করেন, তখন আপনার নাম, মোবাইল নম্বর, নির্বাচিত বীমা বিভাগ এবং বার্তা শুধুমাত্র আপনার অনুরোধের উত্তর দেওয়ার উদ্দেশ্যে ব্যবহৃত হয়।'
                    : 'When you submit the Contact Me form, we collect your name, mobile number, chosen insurance category, and enquiry note solely to respond to your consultation request.'}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-[#0B1F3A] mb-1">
                  {lang === 'bn' ? '২. তথ্যের ব্যবহার ও সুরক্ষা' : '2. Use & Confidentiality'}
                </h4>
                <p>
                  {lang === 'bn'
                    ? 'আপনার যোগাযোগের তথ্য কোনো তৃতীয় পক্ষের কাছে বিক্রি করা হয় না। শুধুমাত্র আপনার অনুরোধ অনুযায়ী বীমা সংক্রান্ত তথ্য প্রদান ও যোগাযোগের জন্য এটি ব্যবহৃত হয়।'
                    : 'We do not sell or rent your personal contact details to third-party marketers. Details are used exclusively to discuss insurance options or policy renewal queries you initiate.'}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-[#0B1F3A] mb-1">
                  {lang === 'bn' ? '৩. যোগাযোগ' : '3. Contact for Privacy Queries'}
                </h4>
                <p>
                  {lang === 'bn'
                    ? `তথ্য সংক্রান্ত যেকোনো প্রশ্নের জন্য ${ADVISOR_PROFILE.phoneFormatted} নম্বরে সরাসরি যোগাযোগ করতে পারেন।`
                    : `For questions regarding your submitted enquiry details, please contact ${ADVISOR_PROFILE.brandName} at ${ADVISOR_PROFILE.phoneFormatted}.`}
                </p>
              </div>
            </>
          ) : (
            <>
              <p>
                {lang === 'bn'
                  ? 'এই ওয়েবসাইটে প্রদত্ত সমস্ত তথ্য শুধুমাত্র সাধারণ অবগতি ও বীমা সংক্রান্ত প্রাথমিক দিকনির্দেশনার উদ্দেশ্যে প্রকাশিত হয়েছে।'
                  : 'All content on this website is provided for general informational purposes to help visitors understand insurance categories and request personalized advisory assistance.'}
              </p>
              <div>
                <h4 className="font-semibold text-[#0B1F3A] mb-1">
                  {lang === 'bn' ? '১. বীমা অনুরোধের ঘোষণা' : '1. Regulatory Disclosure'}
                </h4>
                <p>{DISCLAIMER_TEXT[lang]}</p>
              </div>
              <div>
                <h4 className="font-semibold text-[#0B1F3A] mb-1">
                  {lang === 'bn' ? '২. বীমা সংস্থার নাম' : '2. Insurer References'}
                </h4>
                <p>
                  {lang === 'bn'
                    ? 'ওয়েবসাইটে উল্লিখিত বীমা সংস্থাগুলোর নাম শুধুমাত্র উদাহরণ হিসেবে প্রদর্শিত হয়েছে এবং নিজ নিজ প্রতিষ্ঠানের ট্রেডমার্ক হিসেবে সংরক্ষিত।'
                    : 'Any insurance provider names mentioned on this website are illustrative examples of Indian insurers and remain trademarks of their respective organizations. Mention does not imply a confirmed direct corporate partnership unless verified credentials are published.'}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-[#0B1F3A] mb-1">
                  {lang === 'bn' ? '৩. পলিসি শর্তাবলী' : '3. Policy Issuance & Claims'}
                </h4>
                <p>
                  {lang === 'bn'
                    ? 'পলিসি গ্রহণ করার পূর্বে সংশ্লিষ্ট বীমা সংস্থার অফিসিয়াল ব্রোশিওর ও পলিসি ডকুমেন্ট মনোযোগ সহকারে পড়ার অনুরোধ করা হচ্ছে।'
                    : 'Prospective policyholders are advised to review the official insurer brochure, sales literature, and policy wordings carefully before finalizing any coverage purchase.'}
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
