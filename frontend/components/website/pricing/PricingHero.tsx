"use client";

import React, { useState } from "react";
import Image from "next/image";
import { BillingCycle } from "../../../types/pricing.types";
import PricingPlanGrid from "./PricingPlanGrid";
import { cn } from "../../../lib/utils";

/**
 * Pricing hero section with billing toggle (monthly/yearly) and pricing plan cards.
 * Styled in Tuned Draws dark automotive carbon and Electric Racing Red aesthetic.
 */
export default function PricingHero() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");

  return (
    <section className="wedding-hero relative isolate w-full overflow-hidden border-b border-[rgba(126,93,47,0.18)] bg-[#14110F] pt-28 pb-16 md:pt-36 md:pb-20 text-white">
      {/* Background tuned performance vehicle image with dark cinematic gradient overlays */}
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

      <div className="container-custom relative flex flex-col items-center z-10">
        
        {/* Host Badge Label */}
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D4A863]/30 bg-[#211C18]/90 px-4 py-2 font-heading text-[10px] font-bold tracking-[.18em] text-[#edca8d] uppercase shadow-[0_0_15px_rgba(212,168,99,0.2)] backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#D4A863] animate-pulse shadow-[0_0_8px_rgba(212,168,99,0.8)]" />
          FOR SUPPLIERS &amp; HOSTS
        </div>

        {/* Hero Headers */}
        <h1 className="mb-4 max-w-3xl text-center font-serif text-4xl leading-[.95] tracking-tight text-[#fffaf1] sm:text-5xl md:text-6xl">
          Choose your <span className="text-[#e6bd7c] drop-shadow-[0_0_25px_rgba(212,168,99,0.45)]">hosting plan</span>
        </h1>
        
        <p className="mb-8 max-w-xl rounded-2xl border border-[rgba(212,168,99,0.25)] bg-[#211C18]/80 p-4 text-center font-sans text-sm text-[#eee7db] shadow-xl backdrop-blur-md sm:text-base">
          Start free, upgrade as you grow. Zero hidden commission fees.
        </p>

        {/* Custom Toggle Billing Switcher */}
        <div className="mb-14 flex w-fit items-center gap-2 rounded-full border border-[rgba(212,168,99,0.3)] bg-[#211C18]/90 p-1.5 shadow-2xl backdrop-blur-xl select-none">
          <button
            type="button"
            onClick={() => setBillingCycle("monthly")}
            className={cn(
              "rounded-full px-6 py-2.5 text-xs md:text-sm font-heading font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer select-none",
              billingCycle === "monthly"
                ? "bg-[#94632F] text-white shadow-[0_0_15px_rgba(212,168,99,0.4)]"
                : "text-[#eee7db]/80 hover:text-white"
            )}
          >
            Monthly
          </button>
          
          <button
            type="button"
            onClick={() => setBillingCycle("yearly")}
            className={cn(
              "rounded-full px-6 py-2.5 text-xs md:text-sm font-heading font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-2 select-none",
              billingCycle === "yearly"
                ? "bg-[#94632F] text-white shadow-[0_0_15px_rgba(212,168,99,0.4)]"
                : "text-[#eee7db]/80 hover:text-white"
            )}
          >
            Yearly
            <span className={cn(
              "text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider transition-all duration-300",
              billingCycle === "yearly"
                ? "bg-black/40 text-white"
                : "bg-[#D4A863]/20 border border-[#D4A863]/40 text-[#edca8d]"
            )}>
              SAVE 20%
            </span>
          </button>
        </div>

        {/* Render Plans Grid */}
        <PricingPlanGrid billingCycle={billingCycle} />

      </div>
    </section>
  );
}
