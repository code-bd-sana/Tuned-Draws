import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import WebsiteNavbar from "../../components/website/layout/WebsiteNavbar";
import ComingSoonHero from "../../components/website/coming-soon/ComingSoonHero";
import EarlyAccessForm from "../../components/website/coming-soon/EarlyAccessForm";
import InterestBenefits from "../../components/website/coming-soon/InterestBenefits";
import TunedDrawsBrandLogo from "../../components/shared/TunedDrawsBrandLogo";
import {
  COMPANY_LEGAL_NAME,
  COMPANY_NUMBER,
  COMPANY_ADDRESS_SINGLE_LINE,
  CONTACT_EMAIL,
} from "../../lib/constants";

export const metadata: Metadata = {
  title: "Early Access VIP | Wedding Draws",
  description:
    "Join the official VIP waitlist for Wedding Draws. Win dream wedding venues, bridal wear packages, and luxury honeymoons.",
};

/**
 * Public 'Coming Soon' lead registration landing page at `/raffle-coming-soon`.
 * Premium dark automotive split layout with vehicle showcase, countdown, form, and benefits grid.
 */
export default function RaffleComingSoonPage() {
  return (
    <>
      <WebsiteNavbar />

      <main className="wedding-page min-h-screen bg-white pt-24 lg:pt-28 relative overflow-hidden text-[#1a1510] selection:bg-[#94632F] selection:text-white">

        {/* Ambient background glows */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-[20%] -left-[15%] w-[70%] h-[70%] bg-[#8d632b]/5 rounded-full blur-[160px]" />
          <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-[#b8843d]/4 rounded-full blur-[130px]" />
        </div>

        {/* HERO */}
        <div className="container-custom relative z-10 pb-16 pt-4">
          <ComingSoonHero />
        </div>

        {/* Divider accent */}
        <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-[rgba(126,93,47,0.25)] to-transparent" />

        {/* FORM SECTION */}
        <div className="relative z-10 py-16">
          <div className="container-custom">
            <div className="text-center mb-10">
              <span className="text-[11px] font-heading font-black uppercase tracking-[0.2em] text-[#8d632b]">
                Step 1 of 1
              </span>
              <h2 className="font-['Georgia',serif] font-normal text-3xl sm:text-4xl text-[#1a1510] tracking-tight mt-1">
                Reserve Your Spot
              </h2>
              <p className="font-sans text-sm text-[#6e6255] mt-2 max-w-sm mx-auto">
                Takes 30 seconds. No payment required.
              </p>
            </div>
            <EarlyAccessForm />
          </div>
        </div>

        {/* Divider accent */}
        <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-[rgba(126,93,47,0.15)] to-transparent" />

        {/* BENEFITS SECTION */}
        <div className="relative z-10 py-16">
          <div className="container-custom">
            <InterestBenefits />
          </div>
        </div>

        {/* FOOTER STRIP */}
        <div className="relative z-10 border-t border-[rgba(126,93,47,0.15)] py-8 bg-[#fbf9f5]">
          <div className="container-custom flex flex-col sm:flex-row items-center justify-between gap-4">
            <TunedDrawsBrandLogo size="sm" href="/" />
            <p className="font-sans text-xs text-[#6e6255] text-center sm:text-right">
              © {new Date().getFullYear()} {COMPANY_LEGAL_NAME} · Company No. {COMPANY_NUMBER} · {COMPANY_ADDRESS_SINGLE_LINE} ·{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#8d632b] hover:underline">
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </div>

      </main>
    </>
  );
}
