import { WHY_CHOOSE_ITEMS, type Language } from '../data/siteContent';

interface WhyChooseSectionProps {
  lang: Language;
}

export function WhyChooseSection({ lang }: WhyChooseSectionProps) {
  return (
    <section
      id="why-choose"
      className="py-16 sm:py-24 bg-[#0B1F3A] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/15">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#E6C987] tracking-wide">
              {lang === 'bn' ? 'আমাদের প্রতিশ্রুতি' : 'Advisory Standards'}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              {lang === 'bn' ? 'কেন আমাকে বেছে নেবেন?' : 'Why Choose Me?'}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed tracking-[0.01em]">
            {lang === 'bn'
              ? 'স্বচ্ছ ব্যাখ্যা, সহজ যোগাযোগ এবং হাওড়ায় স্থানীয় উপস্থিতির মাধ্যমে প্রতিটি গ্রাহকের পাশে থাকা।'
              : 'Dependable guidance built on clarity, responsiveness, and accessible local support across Howrah.'}
          </p>
        </div>

        {/* Hairline Architectural Grid (no heavy nested boxes) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.index}
              className="pt-6 border-t border-white/15 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-semibold text-[#E6C987] tabular-nums">
                  {item.index}.
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-white tracking-tight">
                  {item.title[lang]}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed tracking-[0.01em]">
                  {item.description[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
