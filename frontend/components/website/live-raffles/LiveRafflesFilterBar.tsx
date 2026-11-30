"use client";

import React, { useState, useRef, useEffect } from "react";
import { usePublicCategories } from "../../../hooks/useCategoryHooks";
import { cn } from "../../../lib/utils";

interface LiveRafflesFilterBarProps {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  viewMode: "grid" | "list";
  setViewMode: (mode: "grid" | "list") => void;
}

/**
 * High-performance automotive filter, search, sort, and layout control bar for live raffles.
 * Styled in Tuned Draws dark carbon, metallic silver typography, and Electric Racing Red accents.
 */
export default function LiveRafflesFilterBar({
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
}: LiveRafflesFilterBarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data: dbCategories } = usePublicCategories();

  const categories = [
    { label: "All", value: "all" },
    ...(dbCategories && dbCategories.length > 0
      ? dbCategories.map((c) => ({ label: c.name, value: c.slug || c.name }))
      : []),
  ];

  const isCategoryActive = (cat: { label: string; value: string }) => {
    if (cat.value === "all") return !activeCategory || activeCategory === "all";
    const act = activeCategory.toLowerCase();
    const val = cat.value.toLowerCase();
    const lbl = cat.label.toLowerCase();
    return (
      act === val ||
      act === lbl ||
      act.replace(/-/g, " ") === val.replace(/-/g, " ") ||
      act.replace(/-/g, " ") === lbl.replace(/-/g, " ") ||
      (act.endsWith("s") && act.slice(0, -1) === val) ||
      (val.endsWith("s") && val.slice(0, -1) === act) ||
      (act.endsWith("s") && act.slice(0, -1) === lbl) ||
      (lbl.endsWith("s") && lbl.slice(0, -1) === act)
    );
  };

  const sortOptions = [
    { label: "Featured", value: "featured" },
    { label: "Ending Soon", value: "ending-soon" },
    { label: "Price: Low to High", value: "price-asc" },
    { label: "Price: High to Low", value: "price-desc" },
    { label: "Most Popular", value: "popular" },
  ];

  const activeSortOption = sortOptions.find((opt) => opt.value === sortBy) || sortOptions[0];

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="sticky top-[60px] md:top-[68px] z-30 border-y border-[rgba(126,93,47,0.18)] bg-white/95 py-3.5 shadow-sm backdrop-blur-md">
      <div className="container-custom flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        
        {/* Category Pills (Horizontal scrolling list on small screens) */}
        <div className="overflow-x-auto -mx-5 px-5 lg:mx-0 lg:px-0 scrollbar-none flex items-center gap-2 select-none shrink-0 py-1">
          {categories.map((cat) => {
            const isActive = isCategoryActive(cat);
            return (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={cn(
                  "font-heading text-xs uppercase tracking-wider px-4 py-2 rounded-xl border shrink-0 transition-all duration-200 cursor-pointer select-none",
                  isActive
                    ? "border-[#8d632b] bg-[#8d632b] font-bold text-white shadow-sm"
                    : "border-[rgba(126,93,47,0.2)] bg-white text-[#6e6255] hover:border-[#8d632b]/60 hover:text-[#1a1510]"
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Search, Sort & Layout Controls Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
          {/* Custom Sort Dropdown */}
          <div className="relative shrink-0 font-sans" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex w-full items-center justify-between gap-2 rounded-xl border border-[rgba(126,93,47,0.2)] bg-white px-4 py-2.5 text-xs font-heading font-bold uppercase tracking-wider text-[#1a1510] transition-all duration-200 hover:border-[#8d632b]/60 sm:w-[180px] cursor-pointer"
            >
              <span>Sort: {activeSortOption.label}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className={cn("w-3.5 h-3.5 text-[#6e6255] transition-transform duration-200", dropdownOpen && "rotate-180")}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 left-0 z-40 mt-1.5 overflow-hidden rounded-xl border border-[rgba(126,93,47,0.2)] bg-white shadow-xl backdrop-blur-xl transition-all duration-150 animate-in fade-in slide-in-from-top-1.5 sm:left-auto sm:w-[180px]">
                {sortOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setSortBy(opt.value);
                      setDropdownOpen(false);
                    }}
                    className={cn(
                      "w-full text-left px-4 py-2.5 text-xs font-heading uppercase tracking-wider transition-colors cursor-pointer select-none",
                      sortBy === opt.value
                        ? "bg-[#fbf5e9] text-[#8d632b] font-bold border-l-2 border-[#8d632b]"
                        : "text-[#6e6255] hover:bg-[#fbf9f5] hover:text-[#1a1510]"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search Input Box */}
          <div className="relative flex-grow sm:flex-grow-0 sm:w-[240px] font-sans">
            <input
              type="text"
              placeholder="Search competitions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-[rgba(126,93,47,0.2)] bg-white py-2.5 pr-4 pl-9 text-xs text-[#1a1510] placeholder:text-[#9c8e7f] transition-colors focus:border-[#8d632b] focus:outline-none focus:ring-1 focus:ring-[#8d632b]"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6e6255] pointer-events-none"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
          </div>

          {/* Layout Toggle Buttons (Grid / List) */}
          <div className="flex shrink-0 select-none items-center divide-x divide-[rgba(126,93,47,0.15)] overflow-hidden rounded-xl border border-[rgba(126,93,47,0.2)] bg-white">
            {/* Grid Layout Toggle */}
            <button
              onClick={() => setViewMode("grid")}
              className={cn(
                "p-2.5 cursor-pointer transition-all duration-200 select-none",
                viewMode === "grid"
                  ? "bg-[#fbf5e9] text-[#8d632b]"
                  : "text-[#6e6255] hover:text-[#1a1510] hover:bg-[#fbf9f5]"
              )}
              title="Grid View"
              aria-label="Grid View"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"
                />
              </svg>
            </button>

            {/* List Layout Toggle */}
            <button
              onClick={() => setViewMode("list")}
              className={cn(
                "p-2.5 cursor-pointer transition-all duration-200 select-none",
                viewMode === "list"
                  ? "bg-[#fbf5e9] text-[#8d632b]"
                  : "text-[#6e6255] hover:text-[#1a1510] hover:bg-[#fbf9f5]"
              )}
              title="List View"
              aria-label="List View"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 12h16.5m-16.5 5.25h16.5m-16.5-10.5h16.5"
                />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
