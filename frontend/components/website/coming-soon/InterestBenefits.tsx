"use client";

import React from "react";
import { Gift, Percent, ShieldCheck, Trophy, Lock, Sparkles } from "lucide-react";

const BENEFITS = [
  {
    icon: <Gift className="w-6 h-6 text-[#8d632b]" />,
    title: "Launch Day Wedding Packages",
    description:
      "Be first to enter inaugural competitions — luxury honeymoons, couture bridal wear, venue packages & styling services.",
    tag: "Couples",
  },
  {
    icon: <Percent className="w-6 h-6 text-[#8d632b]" />,
    title: "Zero Host Platform Fees",
    description:
      "Bridal boutiques, wedding venues & planners who register early lock in zero platform fees for their first 3 competitions.",
    tag: "Suppliers & Hosts",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-[#8d632b]" />,
    title: "100% Verified Services",
    description:
      "Every wedding supplier and prize package is verified authentic, and fully compliant with UK prize competition regulations.",
    tag: "All Members",
  },
];

export default function InterestBenefits() {
  return (
    <section className="w-full max-w-6xl mx-auto px-2 md:px-0 pb-6 text-[#1a1510]">

      {/* Section header */}
      <div className="text-center mb-10">
        <span className="inline-block text-[11px] font-heading font-black uppercase tracking-[0.22em] text-[#8d632b] mb-3">
          Why Register Early?
        </span>
        <h2 className="font-['Georgia',serif] text-3xl sm:text-4xl font-normal text-[#1a1510] tracking-tight">
          VIP Waitlist Privileges
        </h2>
        <p className="font-sans text-sm text-[#6e6255] mt-3 max-w-lg mx-auto leading-relaxed">
          Founding members unlock exclusive ticket drops, VIP early entry, and zero host commissions.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BENEFITS.map((b) => (
          <div
            key={b.title}
            className="group relative bg-white border border-[rgba(126,93,47,0.18)] rounded-2xl p-7 flex flex-col gap-4 hover:border-[#8d632b]/40 hover:shadow-[0_8px_30px_rgba(141,99,43,0.12)] transition-all duration-300 overflow-hidden shadow-xs"
          >
            {/* Top row */}
            <div className="flex items-center justify-between">
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-[#fbf9f5] border border-[rgba(126,93,47,0.2)] flex items-center justify-center text-xl shrink-0 shadow-xs">
                {b.icon}
              </div>
              {/* Tag */}
              <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#8d632b] border border-[rgba(126,93,47,0.2)] rounded-full px-3 py-1 bg-[#fbf9f5]">
                {b.tag}
              </span>
            </div>

            {/* Text */}
            <div>
              <h4 className="font-['Georgia',serif] text-lg font-bold text-[#1a1510] mb-2 group-hover:text-[#8d632b] transition-colors">{b.title}</h4>
              <p className="font-sans text-sm text-[#6e6255] leading-relaxed">{b.description}</p>
            </div>

            {/* Bottom accent line */}
            <div className="h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-[#8d632b] to-[#b8843d] rounded-full transition-all duration-500 ease-out mt-auto" />
          </div>
        ))}
      </div>

      {/* Bottom strip */}
      <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10 py-5 px-6 bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] rounded-2xl shadow-xs">
        {[
          { icon: <Trophy className="w-4 h-4 text-[#8d632b]" />, text: "UK Prize Competition Compliant" },
          { icon: <Lock className="w-4 h-4 text-emerald-600]" />, text: "GDPR & Encrypted Data Protection" },
          { icon: <Sparkles className="w-4 h-4 text-[#8d632b]" />, text: "Prize Delivery & Verified Supplier Bookings Nationwide" },
        ].map((item, idx) => (
          <div key={idx} className="flex items-center gap-2.5 text-[#1a1510]">
            <span>{item.icon}</span>
            <span className="font-sans font-bold text-xs uppercase tracking-wider">{item.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
