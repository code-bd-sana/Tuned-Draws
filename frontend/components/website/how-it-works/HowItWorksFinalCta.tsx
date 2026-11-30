import React from "react";
import Link from "next/link";

/**
 * Renders the bottom CTA block encouraging users to participate or host drawings.
 */
export default function HowItWorksFinalCta() {
  return (
    <section className="relative isolate overflow-hidden border-t border-[rgba(126,93,47,0.18)] bg-[#fbf9f5] py-20 md:py-28 select-none">
      <div className="container-custom relative flex flex-col items-center gap-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(126,93,47,0.25)] bg-white px-4 py-1.5 font-heading text-[10px] font-bold tracking-[.2em] text-[#8d632b] uppercase shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#8d632b] animate-pulse" />
          START YOUR JOURNEY
        </span>

        <h2 className="max-w-2xl font-serif text-3xl font-bold text-[#1a1510] sm:text-4xl md:text-5xl leading-tight">
          Ready for your <br />
          <span className="italic text-[#8d632b]">
            dream wedding?
          </span>
        </h2>

        <p className="max-w-xl font-sans text-sm md:text-base text-[#6e6255] leading-relaxed">
          Explore competitions, choose your tickets and look forward to the draw.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto">
          <Link
            href="/live-raffles"
            className="btn-racing-red w-full sm:w-auto rounded-xl px-8 py-3.5 font-heading text-xs font-bold tracking-wider text-[#241a0e] uppercase shadow-md text-center"
          >
            Browse Live Draws
          </Link>
          <Link
            href="/#host-info"
            className="w-full sm:w-auto rounded-xl border border-[rgba(126,93,47,0.25)] bg-white px-8 py-3.5 font-heading text-xs font-bold tracking-wider text-[#1a1510] uppercase shadow-xs transition-all duration-300 hover:border-[#8d632b] hover:text-[#8d632b] text-center"
          >
            Host a Competition
          </Link>
        </div>
      </div>
    </section>
  );
}
