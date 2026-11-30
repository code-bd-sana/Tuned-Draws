import Link from 'next/link';
import { ArrowRight, Heart, Plus } from 'lucide-react';
import { faqData } from '../../../data/homepage/faq.data';

export default function FaqSection() {
  return (
    <section id="faq" className="relative overflow-hidden border-t border-white/10 bg-[#14110F] bg-tachometer-grid py-20 sm:py-28 text-white">
      <div className="container-custom relative z-10">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.4fr] lg:gap-20">
          <div className="max-w-md">
            <p className="mb-3 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4A863]">
              <span className="h-px w-8 bg-[#D4A863]" /> Here to help
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.12] text-white sm:text-5xl">
              A little clarity for your <em className="font-normal text-[#D4A863]">big day.</em>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#B6AA9C]">
              From finding your perfect prize to the excitement of the draw, here are the answers to your most common questions.
            </p>
            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-white/10 bg-[#211C18] p-5 shadow-lg sm:p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#302820] text-[#D4A863]">
                <Heart className="h-5 w-5" strokeWidth={1.4} />
              </span>
              <div>
                <h3 className="font-serif text-xl text-white">Still wondering?</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#B6AA9C]">Our team is here to help with any questions.</p>
                <Link href="/contact" className="mt-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#D4A863] transition hover:text-white">
                  Get in touch <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
          <div className="grid content-start gap-3">
            {faqData.slice(0, 6).map((faq, index) => (
              <details
                key={faq.id}
                className="group rounded-2xl border border-white/10 bg-[#211C18] px-5 shadow-lg transition-all hover:border-[#D4A863]/30 open:border-[#D4A863]/50 sm:px-6"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-left text-sm font-semibold leading-snug text-white sm:text-base">
                  <span className="font-serif text-sm font-normal text-[#D4A863]">0{index + 1}</span>
                  <span className="min-w-0 flex-1">{faq.question}</span>
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#302820] text-[#D4A863] transition-all group-open:rotate-45 group-open:bg-[#D4A863]/20">
                    <Plus className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                </summary>
                <p className="pb-5 pl-8 pr-2 text-sm leading-7 text-[#B6AA9C]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
