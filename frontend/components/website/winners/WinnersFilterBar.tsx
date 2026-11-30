import React from "react";
import { cn } from "../../../lib/utils";

interface WinnersFilterBarProps {
  activeTab: "all" | "month" | "week";
  setActiveTab: (tab: "all" | "month" | "week") => void;
  sortBy: "newest" | "oldest";
  setSortBy: (sort: "newest" | "oldest") => void;
}

/**
 * Filter bar for Winners page.
 * Manages timeline capsule selections (All Time, This Month, This Week) and sort order.
 * Styled in Tuned Draws dark carbon and Electric Racing Red design.
 */
export default function WinnersFilterBar({
  activeTab,
  setActiveTab,
  sortBy,
  setSortBy,
}: WinnersFilterBarProps) {
  return (
    <div className="sticky top-[60px] md:top-[68px] z-30 select-none border-y border-[rgba(126,93,47,0.18)] bg-white/95 py-3.5 shadow-sm backdrop-blur-md">
      <div className="container-custom flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        
        {/* Timeline Toggles */}
        <div className="flex gap-2 items-center overflow-x-auto scrollbar-none py-1">
          <button
            onClick={() => setActiveTab("all")}
            className={cn(
              "px-4 py-2 rounded-xl border font-heading text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer shrink-0 select-none",
              activeTab === "all"
                ? "bg-[#8d632b] border-[#8d632b] text-white shadow-sm"
                : "border-[rgba(126,93,47,0.2)] bg-white text-[#6e6255] hover:border-[#8d632b]/60 hover:text-[#1a1510]"
            )}
          >
            All Time
          </button>
          <button
            onClick={() => setActiveTab("month")}
            className={cn(
              "px-4 py-2 rounded-xl border font-heading text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer shrink-0 select-none",
              activeTab === "month"
                ? "bg-[#8d632b] border-[#8d632b] text-white shadow-sm"
                : "border-[rgba(126,93,47,0.2)] bg-white text-[#6e6255] hover:border-[#8d632b]/60 hover:text-[#1a1510]"
            )}
          >
            This Month
          </button>
          <button
            onClick={() => setActiveTab("week")}
            className={cn(
              "px-4 py-2 rounded-xl border font-heading text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer shrink-0 select-none",
              activeTab === "week"
                ? "bg-[#8d632b] border-[#8d632b] text-white shadow-sm"
                : "border-[rgba(126,93,47,0.2)] bg-white text-[#6e6255] hover:border-[#8d632b]/60 hover:text-[#1a1510]"
            )}
          >
            This Week
          </button>
        </div>

        {/* Sort Dropdown Selector */}
        <div className="relative w-full sm:w-48">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "newest" | "oldest")}
            className="w-full appearance-none rounded-xl border border-[rgba(126,93,47,0.2)] bg-white px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-[#1a1510] transition-colors duration-200 hover:border-[#8d632b]/60 cursor-pointer outline-none focus:border-[#8d632b]"
            aria-label="Sort Winner Records"
          >
            <option value="newest" className="bg-white text-[#1a1510]">Newest First</option>
            <option value="oldest" className="bg-white text-[#1a1510]">Oldest First</option>
          </select>
          
          {/* Custom Select Chevron Icon */}
          <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-[#8d632b]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="w-3.5 h-3.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
        </div>

      </div>
    </div>
  );
}
