import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import WebsiteNavbar from "../../components/website/layout/WebsiteNavbar";
import WebsiteFooter from "../../components/website/layout/WebsiteFooter";
import { ShieldCheck, Award, Radio, Truck, ArrowLeft, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Host Rules & Guidelines | Wedding Draws",
  description:
    "Official operational rules, prize authenticity, live draw protocols, and fulfillment standards for verified Wedding Draws hosts.",
};

export default function HostRulesPage() {
  return (
    <>
      <WebsiteNavbar />
      <main className="wedding-page flex-grow bg-white pt-28 pb-24 text-[#1a1510] selection:bg-[#94632F] selection:text-white">
        <div className="container-custom max-w-4xl mx-auto px-4">
          <Link
            href="/"
            className="text-xs font-semibold text-[#6e6255] hover:text-[#8d632b] transition-colors inline-flex items-center gap-1.5 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="rounded-2xl border border-[rgba(126,93,47,0.18)] bg-white p-6 sm:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.05)] relative overflow-hidden">
            {/* Header accent */}
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#fbf9f5] border border-[rgba(126,93,47,0.25)] text-[#8d632b]">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified Merchant Standard
              </span>
            </div>

            <h1 className="font-['Georgia',serif] font-normal text-3xl sm:text-4xl text-[#1a1510] tracking-tight mb-4">
              Host Rules &amp; Operational Standards
            </h1>

            <p className="font-sans text-sm text-[#6e6255] leading-relaxed mb-8">
              As a Verified Host on <strong className="text-[#1a1510]">Wedding Draws</strong>, you are expected to maintain the highest standards of integrity, transparency, and timely customer service. Please review our mandatory guidelines below.
            </p>

            {/* Operational Standards Grid */}
            <div className="space-y-6 text-sm text-[#6e6255] leading-relaxed font-sans">
              {/* Rule 1 */}
              <div className="p-5 rounded-xl bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] hover:border-[rgba(126,93,47,0.3)] transition-colors">
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-8 h-8 rounded-lg bg-white border border-[rgba(126,93,47,0.25)] flex items-center justify-center text-[#8d632b] shrink-0 shadow-xs">
                    <Award className="w-4 h-4" />
                  </div>
                  <h3 className="font-['Georgia',serif] font-bold text-base text-[#1a1510] tracking-wide">
                    1. Prize Authenticity &amp; Accuracy
                  </h3>
                </div>
                <p>
                  All items offered as prizes—including bespoke bridal wear, honeymoon vouchers, venue hire, photography packages, and luxury wedding accessories—must be 100% authentic, brand-new or accurately documented, and strictly match the descriptions and media uploaded to your competition.
                </p>
              </div>

              {/* Rule 2 */}
              <div className="p-5 rounded-xl bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] hover:border-[rgba(126,93,47,0.3)] transition-colors">
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0">
                    <Radio className="w-4 h-4" />
                  </div>
                  <h3 className="font-['Georgia',serif] font-bold text-base text-[#1a1510] tracking-wide">
                    2. Live Draws &amp; Random Number Audit
                  </h3>
                </div>
                <p>
                  Every scheduled manual draw must be broadcast live via verified streams with clear, unfiltered screen sharing of the provably fair random selection tool. Automated system draws are powered by tamper-proof server-side random seeds that are publicly inspectable.
                </p>
              </div>

              {/* Rule 3 */}
              <div className="p-5 rounded-xl bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] hover:border-[rgba(126,93,47,0.3)] transition-colors">
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
                    <Truck className="w-4 h-4" />
                  </div>
                  <h3 className="font-['Georgia',serif] font-bold text-base text-[#1a1510] tracking-wide">
                    3. Dispatch &amp; Prize Delivery Timeline
                  </h3>
                </div>
                <p>
                  Hosts are required to dispatch physical prizes or confirm service booking details within 7 working days of winner verification. Valid courier tracking numbers or service confirmations must be submitted through your host portal to verify fulfillment and release host proceeds.
                </p>
              </div>

              {/* Rule 4 */}
              <div className="p-5 rounded-xl bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] hover:border-[rgba(126,93,47,0.3)] transition-colors">
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shrink-0">
                    <AlertCircle className="w-4 h-4" />
                  </div>
                  <h3 className="font-['Georgia',serif] font-bold text-base text-[#1a1510] tracking-wide">
                    4. Anti-Fraud &amp; Zero Shill Policy
                  </h3>
                </div>
                <p>
                  Hosts, their immediate family members, and business associates are strictly prohibited from purchasing tickets in their own hosted competitions. Any detected manipulation will result in immediate account suspension, forfeiture of host balance, and referral to regulatory authorities.
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-[rgba(126,93,47,0.15)] flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-[#6e6255]">
                  Need guidance on host compliance or draw scheduling?
                </p>
                <Link
                  href="/contact"
                  className="btn-racing-red px-5 py-2.5 rounded-xl text-white font-heading font-black text-xs uppercase tracking-wider transition-all shadow-[0_4px_14px_rgba(141,99,43,0.3)] shrink-0"
                >
                  Contact Concierge Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <WebsiteFooter />
    </>
  );
}
