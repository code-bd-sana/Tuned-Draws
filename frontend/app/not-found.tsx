import React from "react";
import Link from "next/link";
import WebsiteNavbar from "../components/website/layout/WebsiteNavbar";
import WebsiteFooter from "../components/website/layout/WebsiteFooter";

export default function NotFound() {
  return (
    <div className="wedding-page min-h-screen flex flex-col bg-white text-[#1a1510] selection:bg-[#94632F] selection:text-white">
      <WebsiteNavbar />

      <main className="flex-1 flex items-center justify-center pt-28 pb-20 px-4 bg-white">
        <div className="max-w-md w-full bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] rounded-2xl p-8 sm:p-12 text-center shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
          <span className="font-heading font-bold text-xs uppercase tracking-widest text-[#8d632b] mb-2 block">
            404 — Page Not Found
          </span>
          <h1 className="font-['Georgia',serif] font-normal text-3xl sm:text-4xl text-[#1a1510] tracking-tight mb-4">
            Page Not Found
          </h1>
          <p className="font-sans text-sm text-[#6e6255] leading-relaxed mb-8">
            The page you are looking for doesn&apos;t exist or has been moved to another location.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="btn-racing-red w-full sm:w-auto px-6 py-3 rounded-xl font-heading font-black text-xs uppercase tracking-wider text-white shadow-[0_4px_14px_rgba(141,99,43,0.3)] transition-all"
            >
              Return Home
            </Link>
            <Link
              href="/live-raffles"
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-[rgba(126,93,47,0.25)] bg-white hover:bg-[#fbf9f5] font-sans font-bold text-xs text-[#1a1510] transition-colors shadow-xs"
            >
              Browse Competitions
            </Link>
          </div>
        </div>
      </main>

      <WebsiteFooter />
    </div>
  );
}
