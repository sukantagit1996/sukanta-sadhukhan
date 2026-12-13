import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, type Language } from '../data/siteContent';

interface FloatingWhatsAppProps {
  lang: Language;
}

export function FloatingWhatsApp({ lang }: FloatingWhatsAppProps) {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        lang === 'bn'
          ? 'হোয়াটসঅ্যাপে সুকান্ত সাধুখাঁর সাথে যোগাযোগ করুন'
          : 'Chat with Sukanta Sadhukhan on WhatsApp'
      }
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#0B1F3A] hover:bg-[#1E40AF] text-white border border-white/15 shadow-lg transition-transform duration-150 hover:-translate-y-0.5"
    >
      <MessageCircle className="w-5 h-5 text-[#E6C987] shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        {lang === 'bn' ? 'হোয়াটসঅ্যাপ' : 'WhatsApp'}
      </span>
    </a>
  );
}
