import React from "react";
import { COMPARISON_ROWS } from "../../../data/pricing/pricing-comparison.data";
import { cn } from "../../../lib/utils";

/**
 * Tabular comparison matrix for Free, Premium, and Pro features.
 * Features clean alternate row coloring, check/dash status indicators, and mobile scroll support.
 */
export default function PricingComparisonSection() {
  // Renders cell value helper: boolean checks or string labels
  const renderCell = (value: string | boolean) => {
    if (typeof value === "boolean") {
      return value ? (
        <div className="flex justify-center">
          <div className="w-6 h-6 rounded-full bg-[#fbf5e9] border border-[rgba(126,93,47,0.3)] flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={3}
              stroke="currentColor"
              className="w-3.5 h-3.5 text-[#8d632b] shrink-0"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
            </svg>
          </div>
        </div>
      ) : (
        <div className="flex justify-center">
          <div className="w-5 h-5 rounded-full bg-[#fbf9f5] border border-[rgba(126,93,47,0.15)] flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="w-3.5 h-3.5 text-[#6e6255]/30 shrink-0"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
            </svg>
          </div>
        </div>
      );
    }
    return <span className="font-heading text-xs md:text-sm text-[#1a1510] font-bold tracking-wide uppercase">{value}</span>;
  };

  return (
    <section className="relative w-full border-b border-[rgba(126,93,47,0.18)] bg-white py-20 md:py-28 overflow-hidden text-[#1a1510]">
      <div className="container-custom relative">
        {/* Header Title */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(126,93,47,0.25)] bg-[#fbf5e9] px-4 py-1.5 font-heading text-[10px] font-bold tracking-[.2em] text-[#8d632b] uppercase shadow-xs mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8d632b] animate-pulse" />
            SPEC SHEET BREAKDOWN
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#1a1510] tracking-tight">
            Compare Hosting Plans &amp; Features
          </h2>
          <p className="mt-3 text-sm md:text-base text-[#6e6255] font-sans max-w-xl mx-auto">
            Review detailed capabilities across all tiers to power your custom draws.
          </p>
        </div>

        {/* Scrollable Comparison Table Frame */}
        <div className="mx-auto w-full max-w-5xl overflow-x-auto rounded-2xl border border-[rgba(126,93,47,0.18)] bg-white shadow-md">
          <table className="w-full min-w-[650px] border-collapse text-left">
            
            {/* Table Header */}
            <thead>
              <tr className="h-[64px] border-b border-[rgba(126,93,47,0.18)] bg-[#fbf9f5]">
                <th className="w-2/5 px-6 font-heading text-xs font-bold tracking-wider text-[#1a1510] uppercase md:text-sm">
                  Feature
                </th>
                <th className="w-1/5 px-6 text-center font-heading text-xs font-bold tracking-wider text-[#1a1510] uppercase md:text-sm">
                  Free
                </th>
                <th className="w-1/5 px-6 text-center font-heading text-xs font-bold tracking-wider text-[#8d632b] uppercase md:text-sm">
                  Premium
                </th>
                <th className="w-1/5 px-6 text-center font-heading text-xs font-bold tracking-wider text-[#1a1510] uppercase md:text-sm">
                  Pro
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {COMPARISON_ROWS.map((row, index) => (
                <tr
                  key={row.featureName}
                  className={cn(
                    "border-b border-[rgba(126,93,47,0.1)] transition-colors duration-200 hover:bg-[#fbf5e9]/50",
                    index % 2 === 0 ? "bg-white" : "bg-[#fbf9f5]"
                  )}
                >
                  {/* Feature Label Name */}
                  <td className="font-sans font-medium text-xs md:text-sm text-[#1a1510] px-6 py-4.5">
                    {row.featureName}
                  </td>

                  {/* Free Value */}
                  <td className="text-center px-6 py-4.5 border-l border-[rgba(126,93,47,0.1)]">
                    {renderCell(row.freeValue)}
                  </td>
                  
                  {/* Premium Value */}
                  <td className="text-center px-6 py-4.5 border-l border-[rgba(126,93,47,0.1)] bg-[#fbf5e9]/30">
                    {renderCell(row.premiumValue)}
                  </td>
                  
                  {/* Pro Value */}
                  <td className="text-center px-6 py-4.5 border-l border-[rgba(126,93,47,0.1)]">
                    {renderCell(row.proValue)}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </section>
  );
}


