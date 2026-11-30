"use client";

import React, { useState } from "react";
import Link from "next/link";
import DrawCard from "../shared/DrawCard";
import HostReviewList from "../host-reviews/HostReviewList";

interface HostProfileTabsProps {
  raffles?: any[];
  name?: string;
  bio?: string;
  location?: string;
  hostId?: string;
}

export default function HostProfileTabs({
  raffles = [],
  name = "Host",
  bio = "",
  location = "",
  hostId = "",
}: HostProfileTabsProps) {
  const [activeTab, setActiveTab] = useState<"active" | "past" | "reviews" | "about">("active");

  const isPastRaffle = (r: any) => {
    if (r.status === "ENDED" || r.status === "COMPLETED" || r.status === "CANCELLED") {
      return true;
    }
    const end = r.rawEndDate || r.endDate;
    if (end) {
      const parsed = new Date(end);
      if (!isNaN(parsed.getTime()) && parsed.getTime() <= Date.now()) {
        return true;
      }
    }
    const total = Number(r.totalTickets ?? 0);
    const sold = Number(r.ticketsSold ?? r.soldTickets ?? 0);
    if (total > 0 && sold >= total) {
      return true;
    }
    return false;
  };

  const formatDraw = (r: any): any => {
    const isPast = isPastRaffle(r);
    return {
      id: r.id,
      title: r.title,
      description: r.description,
      image: r.mainImage || r.image || "",
      ticketPrice: Number(r.pricePerTicket ?? r.ticketPrice ?? 0),
      totalTickets: Number(r.totalTickets ?? 0),
      soldTickets: Number(r.ticketsSold ?? r.soldTickets ?? 0),
      rawEndDate: r.endDate,
      endDate: isPast
        ? "Draw Closed"
        : r.endDate
        ? new Date(r.endDate).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })
        : "Closing Soon",
      status: isPast ? "ended" : "live",
      category: r.category || "general",
      slug: r.slug || r.id,
      worthPrice: r.mainPrizeValue
        ? Number(r.mainPrizeValue)
        : r.worthPrice
        ? Number(r.worthPrice)
        : undefined,
      mainPrizeValue: r.mainPrizeValue ? Number(r.mainPrizeValue) : undefined,
      instantWinsCount:
        r._count?.instantWins ||
        (Array.isArray(r.instantWins) ? r.instantWins.length : 0) ||
        0,
      isInstantWin:
        (r._count?.instantWins ||
          (Array.isArray(r.instantWins) ? r.instantWins.length : 0) ||
          0) > 0,
    };
  };

  const liveDraws = raffles.filter((r) => r.status === "ACTIVE" && !isPastRaffle(r)).map(formatDraw);
  const pastDraws = raffles.filter((r) => isPastRaffle(r)).map(formatDraw);

  return (
    <div className="flex flex-col mt-4">
      {/* Tab Navigation */}
      <div className="flex items-center gap-2 sm:gap-4 border-b border-[rgba(126,93,47,0.18)] mb-8 overflow-x-auto scrollbar-none pb-0.5">
        <button
          onClick={() => setActiveTab("active")}
          className={`pb-3.5 pt-2 px-4 font-heading text-xs uppercase tracking-wider font-bold transition-all border-b-2 -mb-[1px] whitespace-nowrap flex items-center gap-2 cursor-pointer ${
            activeTab === "active"
              ? "border-[#8d632b] text-[#8d632b]"
              : "border-transparent text-[#6e6255] hover:text-[#1a1510]"
          }`}
        >
          <span>Active Draws</span>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-colors ${
              activeTab === "active"
                ? "bg-[#8d632b] text-white shadow-xs"
                : "bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] text-[#6e6255]"
            }`}
          >
            {liveDraws.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab("past")}
          className={`pb-3.5 pt-2 px-4 font-heading text-xs uppercase tracking-wider font-bold transition-all border-b-2 -mb-[1px] whitespace-nowrap flex items-center gap-2 cursor-pointer ${
            activeTab === "past"
              ? "border-[#8d632b] text-[#8d632b]"
              : "border-transparent text-[#6e6255] hover:text-[#1a1510]"
          }`}
        >
          <span>Past Draws</span>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-colors ${
              activeTab === "past"
                ? "bg-[#8d632b] text-white shadow-xs"
                : "bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] text-[#6e6255]"
            }`}
          >
            {pastDraws.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab("reviews")}
          className={`pb-3.5 pt-2 px-4 font-heading text-xs uppercase tracking-wider font-bold transition-all border-b-2 -mb-[1px] whitespace-nowrap flex items-center gap-2 cursor-pointer ${
            activeTab === "reviews"
              ? "border-[#8d632b] text-[#8d632b]"
              : "border-transparent text-[#6e6255] hover:text-[#1a1510]"
          }`}
        >
          <span>Reviews</span>
        </button>

        <button
          onClick={() => setActiveTab("about")}
          className={`pb-3.5 pt-2 px-4 font-heading text-xs uppercase tracking-wider font-bold transition-all border-b-2 -mb-[1px] whitespace-nowrap flex items-center gap-2 cursor-pointer ${
            activeTab === "about"
              ? "border-[#8d632b] text-[#8d632b]"
              : "border-transparent text-[#6e6255] hover:text-[#1a1510]"
          }`}
        >
          <span>About Host</span>
        </button>
      </div>

      {/* Tab Panels */}
      <div className="min-h-[360px]">
        {activeTab === "active" && (
          <div className="animate-in fade-in duration-300">
            {liveDraws.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {liveDraws.map((draw) => (
                  <DrawCard key={draw.id} draw={draw} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 px-6 text-center rounded-2xl border border-[rgba(126,93,47,0.18)] bg-white shadow-sm my-2">
                <div className="w-16 h-16 rounded-2xl bg-[#fbf5e9] border border-[rgba(126,93,47,0.22)] flex items-center justify-center text-3xl mb-4 text-[#8d632b]">
                  💎
                </div>
                <h3 className="font-serif font-bold text-2xl text-[#1a1510] mb-2">
                  No Active Draws At The Moment
                </h3>
                <p className="font-sans text-sm text-[#6e6255] max-w-md mb-6 leading-relaxed">
                  <strong className="text-[#1a1510]">{name}</strong> does not have any live wedding draws running right now. Check back soon or explore live draws from other verified hosts!
                </p>
                <Link
                  href="/live-raffles"
                  className="btn-racing-red inline-flex items-center justify-center gap-2 font-heading font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl text-[#241a0e] shadow-md transition-all hover:scale-105"
                >
                  Explore All Live Competitions →
                </Link>
              </div>
            )}
          </div>
        )}

        {activeTab === "past" && (
          <div className="animate-in fade-in duration-300">
            {pastDraws.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {pastDraws.map((draw) => (
                  <DrawCard key={draw.id} draw={draw} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 px-6 text-center rounded-2xl border border-[rgba(126,93,47,0.18)] bg-white shadow-sm my-2">
                <div className="w-16 h-16 rounded-2xl bg-[#fbf5e9] border border-[rgba(126,93,47,0.22)] flex items-center justify-center text-3xl mb-4 text-[#8d632b]">
                  🏆
                </div>
                <h3 className="font-serif font-bold text-2xl text-[#1a1510] mb-2">
                  No Past Draws Yet
                </h3>
                <p className="font-sans text-sm text-[#6e6255] max-w-md leading-relaxed">
                  This host hasn&apos;t completed any competitions yet. Completed draw history and winning tickets will appear here once draws wrap up.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="animate-in fade-in duration-300">
            <HostReviewList hostId={hostId} />
          </div>
        )}

        {activeTab === "about" && (
          <div className="animate-in fade-in duration-300">
            <div className="rounded-2xl border border-[rgba(126,93,47,0.18)] bg-white p-6 sm:p-8 shadow-sm my-2 max-w-3xl">
              <h3 className="font-serif font-bold text-2xl text-[#1a1510] mb-3">
                About {name}
              </h3>
              <p className="font-sans text-sm text-[#6e6255] leading-relaxed mb-4">
                {bio || `${name} is an officially verified partner on Wedding Draws, delivering authentic wedding prizes, transparent audited draws, and instant win opportunities.`}
              </p>
              {location && (
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1a1510] mb-6">
                  <span>📍</span>
                  <span>Based in {location}</span>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[rgba(126,93,47,0.12)]">
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)]">
                  <span className="text-xl">🛡️</span>
                  <div>
                    <div className="font-heading text-xs font-bold text-[#1a1510] uppercase">Fully Vetted</div>
                    <div className="font-sans text-[11px] text-[#6e6255]">Verified Partner</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)]">
                  <span className="text-xl">💍</span>
                  <div>
                    <div className="font-heading text-xs font-bold text-[#1a1510] uppercase">Wedding Supplier</div>
                    <div className="font-sans text-[11px] text-[#6e6255]">Bridal &amp; Wedding Services</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)]">
                  <span className="text-xl">⚡</span>
                  <div>
                    <div className="font-heading text-xs font-bold text-[#1a1510] uppercase">Instant Payouts</div>
                    <div className="font-sans text-[11px] text-[#6e6255]">Guaranteed Delivery</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
