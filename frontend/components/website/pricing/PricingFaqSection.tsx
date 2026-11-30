"use client";

import React, { useState } from "react";
import { PRICING_FAQ } from "../../../data/pricing/pricing-faq.data";
import AccordionItem from "../shared/AccordionItem";

/**
 * Pricing Page FAQ Section using the shared AccordionItem component.
 * Allows expansion of one question at a time.
 */
export default function PricingFaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="relative w-full border-b border-[rgba(126,93,47,0.18)] bg-[#fbf9f5] py-20 md:py-28 overflow-hidden text-[#1a1510]">
      <div className="container-custom max-w-3xl flex flex-col items-center relative">
        
        {/* Title Heading */}
        <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(126,93,47,0.25)] bg-white px-4 py-1.5 font-heading text-[10px] font-bold tracking-[.2em] text-[#8d632b] uppercase shadow-xs mb-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#8d632b] animate-pulse" />
          HAVE QUESTIONS?
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-[#1a1510] text-center mb-12 tracking-tight">
          Frequently Asked Questions
        </h2>

        {/* Accordions Wrapper */}
        <div className="flex w-full flex-col rounded-2xl border border-[rgba(126,93,47,0.18)] bg-white p-4 sm:p-6 shadow-sm divide-y divide-[rgba(126,93,47,0.12)]">
          {PRICING_FAQ.map((faq) => (
            <AccordionItem
              key={faq.id}
              question={faq.question}
              answer={faq.answer}
              isOpen={openId === faq.id}
              onToggle={() => handleToggle(faq.id)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
