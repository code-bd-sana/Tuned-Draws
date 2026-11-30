import React, { Suspense } from "react";
import type { Metadata } from "next";
import WebsiteNavbar from "../../components/website/layout/WebsiteNavbar";
import WebsiteFooter from "../../components/website/layout/WebsiteFooter";
import LiveRafflesHero from "../../components/website/live-raffles/LiveRafflesHero";
import LiveRaffleGrid from "../../components/website/live-raffles/LiveRaffleGrid";

export const metadata: Metadata = {
  title: "Live Competitions | Wedding Draws",
  description:
    "Browse and enter active wedding competitions. Wedding venues, bridal wear, honeymoons, photography, and luxury jewellery.",
};

/**
 * Public Live Raffles Page.
 * Renders all active wedding draws with category, sorting, search, and layout controls.
 */
export default function LiveRafflesPage() {
  return (
    <>
      {/* Global Header Navigation */}
      <WebsiteNavbar />

      <main className="wedding-page min-h-screen flex flex-col bg-white text-[#1a1510] selection:bg-[#b8843d] selection:text-white">
        {/* Page Hero Section */}
        <LiveRafflesHero />

        {/* Suspense Boundary for Client Search Params Filtering Grid */}
        <Suspense
          fallback={
            <div className="container-custom py-24 text-center text-[#6e6255] font-sans flex flex-col items-center justify-center gap-4">
              <div className="w-8 h-8 border-2 border-[#b8843d] border-t-transparent rounded-full animate-spin" />
              <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#1a1510]">
                Loading live competitions...
              </p>
            </div>
          }
        >
          <LiveRaffleGrid />
        </Suspense>
      </main>

      {/* Global Footer */}
      <WebsiteFooter />
    </>
  );
}
