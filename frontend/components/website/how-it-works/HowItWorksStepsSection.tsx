"use client";

import React, { useState } from "react";
import { entrantSteps, hostSteps } from "../../../data/how-it-works/how-it-works-steps.data";
import { cn } from "../../../lib/utils";

/**
 * Interactive steps section allowing toggling between Entrant and Host guides.
 * Renders a responsive vertical timeline with circles and connecting vertical lines.
 */
export default function HowItWorksStepsSection() {
  const [activeTab, setActiveTab] = useState<"entrants" | "hosts">("entrants");

  const steps = activeTab === "entrants" ? entrantSteps : hostSteps;

  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden border-b border-[rgba(126,93,47,0.18)]">
      <div className="container-custom relative">
        {/* Tab Swapper Segment Capsule */}
        <div className="flex justify-center mb-16">
          <div className="flex items-center gap-2 rounded-full border border-[rgba(126,93,47,0.2)] bg-[#fbf9f5] p-1.5 shadow-sm select-none">
            <button
              onClick={() => setActiveTab("entrants")}
              className={cn(
                "px-6 py-2.5 rounded-full font-heading text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer",
                activeTab === "entrants"
                  ? "bg-[#8d632b] text-white shadow-sm border border-[#8d632b]"
                  : "text-[#6e6255] hover:text-[#1a1510]"
              )}
            >
              I Want to Enter Draws
            </button>
            <button
              onClick={() => setActiveTab("hosts")}
              className={cn(
                "px-6 py-2.5 rounded-full font-heading text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer",
                activeTab === "hosts"
                  ? "bg-[#8d632b] text-white shadow-sm border border-[#8d632b]"
                  : "text-[#6e6255] hover:text-[#1a1510]"
              )}
            >
              I Want to Host Draws
            </button>
          </div>
        </div>

        {/* Timeline Layout */}
        <div className="max-w-4xl mx-auto px-4">
          <div className="relative pl-14 sm:pl-20">
            {/* Connecting Vertical Gradient Line */}
            <div className="absolute bottom-[28px] left-[27px] top-[28px] w-[2px] bg-gradient-to-b from-[#8d632b]/60 via-[rgba(126,93,47,0.2)] to-[#8d632b]/60 sm:left-[27px]" />

            {/* List of Timeline Steps */}
            <div className="flex flex-col gap-8 sm:gap-10">
              {steps.map((step) => (
                <div
                  key={step.id}
                  className="relative flex flex-col sm:flex-row gap-4 sm:gap-6 items-start group"
                >
                  {/* Circular Number Indicator */}
                  <div className="absolute left-[-56px] z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[rgba(126,93,47,0.22)] bg-[#fbf5e9] font-heading text-base font-bold text-[#8d632b] shadow-sm select-none transition-all duration-300 group-hover:border-[#8d632b] group-hover:scale-105 sm:left-[-80px]">
                    {String(step.stepNumber).padStart(2, "0")}
                  </div>

                  {/* Step Description Card */}
                  <div className="w-full rounded-2xl border border-[rgba(126,93,47,0.18)] bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(126,93,47,0.35)] hover:shadow-[0_8px_30px_rgba(148,103,40,0.1)] sm:p-8">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#8d632b]">
                        Stage {String(step.stepNumber).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-xl md:text-2xl text-[#1a1510] tracking-normal mb-2">
                      {step.title}
                    </h3>
                    <p className="font-sans text-xs md:text-sm text-[#6e6255] leading-relaxed max-w-[933px]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
