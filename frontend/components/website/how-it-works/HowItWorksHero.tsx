import React from "react";
import Image from "next/image";

/** Campaign header for the Tuned Draws car modifications and performance parts competitions guide. */
export default function HowItWorksHero() {
  return (
    <section className="wedding-hero relative isolate overflow-hidden border-b border-[rgba(126,93,47,0.18)] bg-[#14110F] pt-28 pb-14 sm:pt-36 md:pb-16 text-white">
      {/* Background tuned automotive image with dark cinematic gradient overlays */}
      <Image
        src="/images/wedding-hero.png"
        alt="A couple celebrating their wedding"
        fill
        priority
        className="-z-20 object-cover object-[75%_center] lg:object-center opacity-85 contrast-110 brightness-105"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#14110F] via-[#14110F]/80 to-[#14110F]/40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#14110F] via-transparent to-[#14110F]/60" />
      <div className="absolute -top-32 left-1/3 w-[650px] h-[450px] bg-[#D4A863]/12 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="container-custom relative flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#D4A863]/30 bg-[#211C18]/90 px-4 py-2 font-heading text-[10px] font-bold tracking-[.18em] text-[#edca8d] uppercase shadow-[0_0_15px_rgba(212,168,99,0.2)] backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#D4A863] animate-pulse shadow-[0_0_8px_rgba(212,168,99,0.8)]" />
          Simple · Transparent · Regulated
        </span>
        <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.05] tracking-tight text-[#fffaf1] sm:text-5xl md:text-6xl">
          A little luck,<br />
          <span className="text-[#e6bd7c] drop-shadow-[0_0_25px_rgba(212,168,99,0.45)]">
            <em className="font-normal">a special moment.</em>
          </span>
        </h1>
        <p className="mt-5 max-w-2xl rounded-2xl border border-[rgba(212,168,99,0.25)] bg-[#211C18]/80 p-4 font-sans text-sm font-medium leading-relaxed text-[#eee7db] shadow-xl backdrop-blur-md sm:text-base">
          Discover how to choose a competition, enter securely and follow the draw.
        </p>
      </div>
    </section>
  );
}
