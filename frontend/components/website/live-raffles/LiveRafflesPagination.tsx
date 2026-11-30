"use client";

import React from "react";
import { cn } from "../../../lib/utils";

interface LiveRafflesPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

/**
 * Pagination component for live draws grid navigation matching Tuned Draws automotive design.
 */
export default function LiveRafflesPagination({
  currentPage = 1,
  totalPages = 3,
  onPageChange,
}: LiveRafflesPaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2 py-8 mt-12 border-t border-[rgba(126,93,47,0.15)] font-sans">
      {/* Prev Button */}
      <button
        onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={cn(
          "px-4 py-2 text-xs font-heading font-bold uppercase tracking-wider rounded-xl border select-none transition-all duration-200",
          currentPage === 1
            ? "border-[rgba(126,93,47,0.1)] text-[#6e6255]/40 bg-[#fbf9f5] cursor-not-allowed"
            : "border-[rgba(126,93,47,0.2)] text-[#1a1510] hover:text-[#8d632b] hover:border-[#8d632b] bg-white cursor-pointer shadow-sm"
        )}
      >
        ← Prev
      </button>

      {/* Pages list */}
      <div className="flex items-center gap-2 select-none">
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={cn(
              "w-9 h-9 text-xs font-heading font-bold rounded-xl border flex items-center justify-center transition-all duration-200 cursor-pointer select-none",
              currentPage === p
                ? "bg-[#8d632b] border-[#8d632b] text-white shadow-sm"
                : "bg-white border-[rgba(126,93,47,0.2)] text-[#6e6255] hover:text-[#1a1510] hover:border-[#8d632b]"
            )}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Next Button */}
      <button
        onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={cn(
          "px-4 py-2 text-xs font-heading font-bold uppercase tracking-wider rounded-xl border select-none transition-all duration-200",
          currentPage === totalPages
            ? "border-[rgba(126,93,47,0.1)] text-[#6e6255]/40 bg-[#fbf9f5] cursor-not-allowed"
            : "border-[rgba(126,93,47,0.2)] text-[#1a1510] hover:text-[#8d632b] hover:border-[#8d632b] bg-white cursor-pointer shadow-sm"
        )}
      >
        Next →
      </button>
    </div>
  );
}
