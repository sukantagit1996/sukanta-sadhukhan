import { PROCESS_STEPS, type Language } from '../data/siteContent';

interface ProcessSectionProps {
  lang: Language;
}

export function ProcessSection({ lang }: ProcessSectionProps) {
  return (
    <section
      id="process"
      className="py-16 sm:py-24 bg-white border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#9E7B38]">
            {lang === 'bn' ? 'সহজ ৪-ধাপের প্রক্রিয়া' : 'Structured Consultation'}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A]">
            {lang === 'bn' ? 'কীভাবে কাজ করে' : 'How It Works'}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {lang === 'bn'
              ? 'প্রথম যোগাযোগ থেকে পলিসি গ্রহণ পর্যন্ত প্রতিটি ধাপ রাখা হয়েছে সহজ ও স্বচ্ছ।'
              : 'A straightforward four-step consultation flow designed to help you make informed decisions without pressure.'}
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((item) => (
            <li
              key={item.step}
              className="relative pt-6 border-t-2 border-slate-200 hover:border-[#1E40AF] transition-colors duration-200"
            >
              <span className="font-display text-3xl font-semibold text-[#B8924A] tabular-nums">
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[#0B1F3A] leading-snug">
                {item.title[lang]}
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {item.description[lang]}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
