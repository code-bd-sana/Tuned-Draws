import Link from 'next/link';
import { Heart, Ticket, Sparkles, ArrowRight } from 'lucide-react';

const steps = [
  { icon: Heart, title: 'Find something you love', text: 'Explore beautiful wedding prizes and choose the one that speaks to you.' },
  { icon: Ticket, title: 'Select your tickets', text: 'Answer the question, choose your tickets and enter securely online.' },
  { icon: Sparkles, title: 'Let the magic unfold', text: 'When the competition closes, follow the draw and see who wins.' },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative overflow-hidden border-t border-white/10 bg-[#14110F] bg-tachometer-grid py-20 sm:py-28 text-white">
      <div className="container-custom relative z-10">
        <div className="mx-auto mb-12 max-w-xl text-center sm:mb-16">
          <p className="mb-3 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4A863]">
            <span className="h-px w-8 bg-[#D4A863]/40" /> A little love, a little luck <span className="h-px w-8 bg-[#D4A863]/40" />
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-white sm:text-5xl">
            Three Simple <em className="font-normal text-[#D4A863]">Steps</em>
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-[#B6AA9C]">
            From a little wish to a beautiful possibility, your journey begins here.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <article
              key={title}
              className="group relative flex items-start gap-5 overflow-hidden rounded-2xl border border-white/10 bg-[#211C18] p-6 text-left shadow-[0_12px_35px_rgba(0,0,0,0.5)] transition-all hover:border-[#D4A863]/40 sm:p-8 md:min-h-[280px] md:flex-col md:items-center md:justify-center md:gap-0 md:text-center"
            >
              <span aria-hidden="true" className="absolute right-5 top-3 font-serif text-5xl leading-none text-white/5 transition-colors group-hover:text-[#D4A863]/20">
                0{index + 1}
              </span>
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#302820] text-[#D4A863] transition-all group-hover:border-[#D4A863] group-hover:shadow-[0_0_20px_rgba(212,168,99,0.3)] md:mb-6 md:h-20 md:w-20">
                <Icon className="h-7 w-7 md:h-8 md:w-8" strokeWidth={1.25} />
              </div>
              <div className="relative min-w-0 pt-1 md:pt-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4A863]">Step 0{index + 1}</p>
                <h3 className="mt-2 font-serif text-xl font-normal leading-tight text-white sm:text-2xl">{title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#B6AA9C]">{text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center sm:mt-12">
          <Link
            href="/how-it-works"
            className="group inline-flex items-center gap-3 rounded-full border border-white/20 bg-[#211C18] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#E5DCCD] transition hover:border-[#D4A863] hover:text-[#D4A863]"
          >
            Discover how it works <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
