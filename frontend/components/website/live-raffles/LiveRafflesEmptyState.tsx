import React from "react";
import { Gauge } from "lucide-react";

interface LiveRafflesEmptyStateProps {
  onReset: () => void;
}

/**
 * Visual feedback for search/filter results containing zero elements in the live draws arena.
 * Styled in Tuned Draws dark carbon and Electric Racing Red design.
 */
export default function LiveRafflesEmptyState({ onReset }: LiveRafflesEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 bg-white border border-[rgba(126,93,47,0.2)] border-dashed rounded-2xl max-w-lg mx-auto font-sans shadow-sm">
      <div className="w-14 h-14 rounded-2xl bg-[#fbf5e9] border border-[rgba(126,93,47,0.25)] flex items-center justify-center mb-5 text-[#8d632b] shadow-sm">
        <Gauge className="w-7 h-7" />
      </div>
      <h3 className="font-serif font-bold text-2xl text-[#1a1510] mb-2">
        No Competitions Found
      </h3>
      <p className="text-sm text-[#6e6255] max-w-xs leading-relaxed mb-6 font-sans">
        We couldn&apos;t find any active competitions matching your search or category filters.
      </p>
      <button
        onClick={onReset}
        className="btn-racing-red font-heading font-bold text-xs text-[#241a0e] uppercase tracking-wider px-6 py-3 rounded-xl transition-all duration-200 cursor-pointer shadow-md"
      >
        Reset Filters
      </button>
    </div>
  );
}
