import { Info } from 'lucide-react';
import { INSURER_EXAMPLES, type Language } from '../data/siteContent';

interface ProvidersSectionProps {
  lang: Language;
}

export function ProvidersSection({ lang }: ProvidersSectionProps) {
  return (
    <section id="providers" className="py-16 sm:py-24 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#9E7B38]">
            {lang === 'bn' ? 'ভারতীয় বীমা সংস্থা পরিচিতি' : 'Industry Landscape'}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A]">
            {lang === 'bn'
              ? 'পরিচিত বীমা সংস্থাসমূহ'
              : 'Trusted Insurance Partners'}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            {lang === 'bn'
              ? 'নিচে ভারতের পরিচিত কয়েকটি বীমা সংস্থার উদাহরণ দেওয়া হলো, যেগুলোর বিভিন্ন ক্যাটাগরির পরিকল্পনা সম্পর্কে সাধারণ তথ্য ও তুলনামূলক আলোচনা করা হয়।'
              : 'Below are illustrative examples of prominent Indian insurance providers across motor, health, life, and commercial coverage categories.'}
          </p>
        </div>

        {/* Transparent Non-Affiliation Notice (explicitly required) */}
        <div className="mt-6 flex items-start gap-3 p-4 rounded-lg bg-white border border-slate-200/90 text-xs sm:text-sm text-slate-600 max-w-4xl">
          <Info
            className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="leading-relaxed">
            {lang === 'bn'
              ? 'গুরুত্বপূর্ণ তথ্য: এই সংস্থাগুলো শুধুমাত্র ভারতীয় বীমা প্রদানকারীদের উদাহরণ হিসেবে প্রদর্শিত হয়েছে, নিশ্চিত সরাসরি অংশীদারিত্ব বা অনুমোদনের দাবি হিসেবে নয়। যাচাইকৃত অনুমোদনের তথ্য সরবরাহ করা হলে শুধুমাত্র তখনই তা এখানে যুক্ত করা হবে।'
              : 'Disclosure: These companies are displayed strictly as examples of Indian insurance providers for informational reference, not as confirmed direct partnerships, tie-ups, or authorizations. Verified affiliations are displayed only when supporting credentials are supplied.'}
          </p>
        </div>

        {/* Clean Typographic Showcase Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {INSURER_EXAMPLES.map((insurer) => (
            <div
              key={insurer.name}
              className="bg-white rounded-xl border border-slate-200/90 p-6 flex flex-col justify-between min-h-[132px] hover:border-slate-300 transition-colors duration-150"
            >
              <div>
                <p className="font-display text-xl font-semibold text-[#0B1F3A] tracking-tight">
                  {insurer.name}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {insurer.sector[lang]}
                </p>
              </div>
              <p className="mt-5 pt-3 border-t border-slate-100 text-xs font-medium text-[#1E40AF]">
                {insurer.categories[lang]}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs sm:text-sm text-slate-500">
          {lang === 'bn'
            ? 'এছাড়াও আপনার প্রয়োজন অনুযায়ী অন্যান্য IRDAI-নিয়ন্ত্রিত ভারতীয় বীমা সংস্থার পরিকল্পনা সম্পর্কেও তথ্য জানতে পারেন। সমস্ত ট্রেডমার্ক নিজ নিজ সংস্থার সম্পত্তি।'
            : 'Information on additional IRDAI-regulated Indian insurance providers can also be explored based on your specific coverage needs. All brand names remain the property of their respective owners.'}
        </p>
      </div>
    </section>
  );
}
