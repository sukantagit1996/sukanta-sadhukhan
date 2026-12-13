import {
  ArrowUpRight,
  Building2,
  Car,
  HeartPulse,
  MessageCircle,
  ShieldCheck,
  Umbrella,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  SERVICES_LIST,
  type Language,
  type ServiceItem,
} from '../data/siteContent';

interface ServicesSectionProps {
  lang: Language;
  onExploreService: (service: ServiceItem) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const iconClass = 'w-5 h-5 text-[#1E40AF]';
  switch (name) {
    case 'car':
      return <Car className={iconClass} aria-hidden="true" />;
    case 'heart':
      return <HeartPulse className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'umbrella':
      return <Umbrella className={iconClass} aria-hidden="true" />;
    case 'building':
      return <Building2 className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection({
  lang,
  onExploreService,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="py-16 sm:py-24 bg-white border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200/80">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#9E7B38]">
              {lang === 'bn' ? 'বীমা সমাধানসমূহ' : 'Comprehensive Coverage'}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A]">
              {lang === 'bn' ? 'আমাদের বীমা পরিষেবাসমূহ' : 'Our Insurance Services'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            {lang === 'bn'
              ? 'ব্যক্তিগত, পারিবারিক, যানবাহন ও ব্যবসায়িক প্রয়োজনের জন্য পাঁচটি প্রধান বীমা বিভাগে স্বচ্ছ সহায়তা।'
              : 'Structured advisory across five core protection categories for individuals, families, vehicle owners, and businesses.'}
          </p>
        </div>

        {/* Asymmetric Bento Grid: 2 marquee cards on row 1 (span-3 each), 3 cards on row 2 (span-2 each) on 6-col desktop grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {SERVICES_LIST.map((service, idx) => {
            const isPrimaryRow = idx < 2;
            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between bg-[#F5F7FA] hover:bg-white rounded-xl border border-slate-200/90 hover:border-[#1E40AF]/40 p-6 sm:p-7 transition-colors duration-200 ${
                  isPrimaryRow ? 'lg:col-span-3' : 'lg:col-span-2'
                }`}
              >
                <div>
                  {/* Header row: Editorial numeral + icon */}
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-[#9E7B38] tabular-nums">
                      {service.index}.
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-white border border-slate-200/90 flex items-center justify-center">
                      <ServiceIcon name={service.iconName} />
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold text-[#0B1F3A] tracking-tight">
                    {service.title[lang]}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {service.shortDescription[lang]}
                  </p>

                  {/* Coverage Items List */}
                  <ul
                    className={`mt-6 pt-5 border-t border-slate-200/80 space-y-2.5 ${
                      isPrimaryRow ? 'sm:grid sm:grid-cols-2 sm:gap-x-6 sm:space-y-0 sm:gap-y-2.5' : ''
                    }`}
                  >
                    {service.coverages.map((cov) => (
                      <li
                        key={cov.en}
                        className="flex items-start gap-2.5 text-sm text-[#0B1F3A]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 w-2.5 h-[1.5px] bg-[#B8924A] shrink-0"
                        />
                        <span className="leading-snug">{cov[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Actions */}
                <div className="mt-8 pt-5 border-t border-slate-200/80 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onExploreService(service)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{lang === 'bn' ? 'বিস্তারিত জানুন' : 'Explore More'}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0B1F3A] bg-white border border-slate-300 hover:border-[#0B1F3A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <MessageCircle
                      className="w-4 h-4 text-[#1E40AF]"
                      aria-hidden="true"
                    />
                    <span>
                      {lang === 'bn' ? 'হোয়াটসঅ্যাপ' : 'WhatsApp Enquiry'}
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
