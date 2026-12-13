import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, type Language } from '../data/siteContent';

interface FaqSectionProps {
  lang: Language;
}

export function FaqSection({ lang }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 bg-white border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-[#9E7B38]">
              {lang === 'bn' ? 'সাধারণ জিজ্ঞাসা' : 'Common Questions'}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A]">
              {lang === 'bn'
                ? 'প্রায়শই জিজ্ঞাসিত প্রশ্নাবলী'
                : 'Frequently Asked Questions'}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              {lang === 'bn'
                ? 'বীমা নির্বাচন, রিনিউয়াল এবং যোগাযোগ সংক্রান্ত সাধারণ প্রশ্নগুলোর উত্তর নিচে দেওয়া হলো।'
                : 'Quick answers about coverage options, renewals, commercial vehicles, and how to connect in English or Bengali.'}
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left hover:text-[#1E40AF] transition-colors cursor-pointer"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="text-xs font-semibold text-[#9E7B38] tabular-nums shrink-0">
                          0{idx + 1}.
                        </span>
                        <span className="text-base sm:text-lg font-semibold text-[#0B1F3A]">
                          {item.question[lang]}
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="pb-6 pl-8 pr-4 text-sm sm:text-base text-slate-600 leading-relaxed"
                    >
                      {item.answer[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
