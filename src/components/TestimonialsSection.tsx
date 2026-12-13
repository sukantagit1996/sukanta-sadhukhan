import { MessageCircle, Quote } from 'lucide-react';
import {
  buildWhatsAppUrl,
  TESTIMONIAL_PLACEHOLDERS,
  type Language,
} from '../data/siteContent';

interface TestimonialsSectionProps {
  lang: Language;
}

export function TestimonialsSection({ lang }: TestimonialsSectionProps) {
  const feedbackMessage =
    'Hello Sukanta, I would like to share my verified client feedback for your website.';

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#9E7B38]">
              {lang === 'bn' ? 'গ্রাহকদের অভিজ্ঞতা' : 'Client Perspectives'}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A]">
              {lang === 'bn' ? 'গ্রাহকদের মতামত' : 'Customer Testimonials'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {lang === 'bn'
                ? 'সততা ও স্বচ্ছতার স্বার্থে এখানে কোনো কাল্পনিক নাম বা রিভিউ ব্যবহার করা হয়নি। প্রকৃত গ্রাহকদের অনুমোদিত মতামত পাওয়া মাত্রই এখানে যুক্ত করা হবে।'
                : 'In keeping with our commitment to transparency, no fabricated names, ratings, or quotes are displayed. Verified client reviews will be published here as they are received.'}
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(feedbackMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1F3A] bg-white border border-slate-300 hover:border-[#0B1F3A] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
          >
            <MessageCircle className="w-4 h-4 text-[#1E40AF]" aria-hidden="true" />
            <span>
              {lang === 'bn'
                ? 'আপনার অভিজ্ঞতা শেয়ার করুন'
                : 'Share Verified Feedback'}
            </span>
          </a>
        </div>

        {/* Editable Placeholder Testimonial Frames */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIAL_PLACEHOLDERS.map((slot) => (
            <article
              key={slot.id}
              className="bg-white rounded-xl border border-dashed border-slate-300 p-6 sm:p-7 flex flex-col justify-between min-h-[240px]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#9E7B38] tabular-nums">
                    {slot.slotIndex}. {slot.categoryLabel[lang]}
                  </span>
                  <Quote
                    className="w-4 h-4 text-slate-300 shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-[#0B1F3A]">
                  {slot.placeholderHeadline[lang]}
                </h3>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {slot.placeholderNote[lang]}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80 text-xs text-slate-500">
                {lang === 'bn'
                  ? 'সম্পাদনযোগ্য স্থান · src/data/siteContent.ts'
                  : 'Editable placeholder · src/data/siteContent.ts'}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
