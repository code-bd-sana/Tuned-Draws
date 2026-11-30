import React from "react";
import WebsiteNavbar from "@/components/website/layout/WebsiteNavbar";
import WebsiteFooter from "@/components/website/layout/WebsiteFooter";
import { UserCheck, ShieldCheck, Ticket, Trophy, DollarSign, ArrowRight } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    id: 1,
    title: "Host Onboarding & Competition Creation",
    role: "Host",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
    icon: <UserCheck className="w-5 h-5 text-emerald-400" />,
    description: "Verified operators and artisan builders register and select an active hosting tier. Once active, hosts configure competitions, ticket quantities, and instant-win tiers.",
    details: [
      "Merchant registers with verified HOST profile.",
      "Selects subscription tier (Free, Premium, or Pro).",
      "Drafts a new Competition with media, ticket volume, and draw schedule.",
      "Assigns instant-win prizes to designated ticket numbers."
    ]
  },
  {
    id: 2,
    title: "Admin Moderation & Quality Approval",
    role: "Admin",
    badgeColor: "bg-[#D4A863]/10 text-[#D4A863] border-[#D4A863]/30",
    icon: <ShieldCheck className="w-5 h-5 text-[#D4A863]" />,
    description: "Platform administrators review newly submitted competitions to audit prize documentation, rules, and regulatory compliance before publication.",
    details: [
      "Admin reviews pending submissions in the Moderation Queue.",
      "Audits prize authenticity, terms, and instant-win tables.",
      "Approves the competition (Status promoted to ACTIVE).",
      "Competition goes live immediately on the public board."
    ]
  },
  {
    id: 3,
    title: "Entrant Ticket Purchase & Instant Wins",
    role: "Client",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/25",
    icon: <Ticket className="w-5 h-5 text-blue-400" />,
    description: "Entrants browse live draws, select ticket counts, and complete secure checkout. The engine calculates instant wins in real-time.",
    details: [
      "Client selects lucky numbers or triggers quick-pick auto allocator.",
      "Completes secure checkout via PCI-compliant gateway.",
      "System verifies ticket numbers against instant-win tables instantly.",
      "Instant win claims are dispatched to winner portals in real-time."
    ]
  },
  {
    id: 4,
    title: "Provably Fair Live Draw & Winner Selection",
    role: "System / Host",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/25",
    icon: <Trophy className="w-5 h-5 text-amber-400" />,
    description: "At the scheduled draw date or when sellout is reached, the main prize draw executes via automated cryptographic random seeds or verified live streams.",
    details: [
      "Draw schedule reaches countdown expiration or 100% sellout.",
      "Provably fair random number generator selects the winning ticket.",
      "Winner is notified immediately via SMS, email, and portal notification.",
      "Result is recorded permanently on the public Winners Gallery."
    ]
  },
  {
    id: 5,
    title: "Prize Fulfillment & Host Payout",
    role: "Fulfillment",
    badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/25",
    icon: <DollarSign className="w-5 h-5 text-purple-400" />,
    description: "The host dispatches the physical prize or confirms the service booking for the verified winner. Once fulfillment is confirmed, host proceeds are released.",
    details: [
      "Winner completes identity & delivery address verification.",
      "Host ships item via tracked courier or issues workshop booking voucher.",
      "Admin audits fulfillment confirmation.",
      "Net payout is transferred to host merchant bank account."
    ]
  }
];

export default function OverviewPage() {
  return (
    <div className="wedding-page min-h-screen flex flex-col bg-white font-sans text-[#1a1510] selection:bg-[#b8843d] selection:text-white">
      <WebsiteNavbar />

      <main className="flex-grow pt-28 pb-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 sm:mb-20">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#fbf5e9] border border-[rgba(126,93,47,0.25)] text-[#8d632b] mb-3">
              Platform Architecture
            </span>
            <h1 className="text-4xl md:text-5xl font-serif text-[#1a1510] tracking-tight mb-4">
              Lifecycle &amp; System Flow
            </h1>
            <p className="text-sm md:text-base text-[#6e6255] max-w-2xl mx-auto leading-relaxed">
              Interactive high-level overview of the Wedding Draws platform. Understand how Hosts, Admins, and Entrants interact securely from launch to prize delivery.
            </p>
          </div>

          {/* Timeline Container */}
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[rgba(126,93,47,0.2)] before:to-transparent">
            {steps.map((step) => (
              <div
                key={step.id}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
              >
                {/* Timeline Icon */}
                <div className="flex items-center justify-center w-11 h-11 rounded-2xl border border-[rgba(126,93,47,0.22)] bg-[#fbf5e9] shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform duration-300 group-hover:scale-110">
                  {step.icon}
                </div>

                {/* Timeline Card */}
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 sm:p-7 rounded-2xl bg-white border border-[rgba(126,93,47,0.18)] hover:border-[rgba(126,93,47,0.35)] shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-3.5">
                    <span
                      className={`text-[10px] font-heading font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${step.badgeColor}`}
                    >
                      {step.role}
                    </span>
                    <span className="font-heading font-bold text-xs text-[#8d632b]">
                      Step 0{step.id}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-xl text-[#1a1510] tracking-normal mb-2.5">
                    {step.title}
                  </h3>

                  <p className="text-xs text-[#6e6255] leading-relaxed mb-4">
                    {step.description}
                  </p>

                  <ul className="space-y-1.5 pt-3 border-t border-[rgba(126,93,47,0.12)]">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[11px] text-[#1a1510]">
                        <span className="text-[#8d632b] font-bold mt-0.5">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Callout */}
          <div className="mt-20 p-8 rounded-2xl bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] text-center max-w-2xl mx-auto shadow-md">
            <h3 className="font-serif font-bold text-2xl text-[#1a1510] mb-2">
              Ready to Experience Wedding Draws?
            </h3>
            <p className="text-xs text-[#6e6255] mb-6">
              Browse live competitions or apply to become an authorized hosting merchant.
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <Link
                href="/live-raffles"
                className="btn-racing-red px-6 py-2.5 rounded-xl text-[#241a0e] font-heading font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 shadow-md"
              >
                <span>Live Competitions</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/host/register"
                className="px-6 py-2.5 rounded-xl bg-white border border-[rgba(126,93,47,0.25)] hover:border-[#8d632b] hover:text-[#8d632b] text-[#1a1510] font-heading font-bold text-xs uppercase tracking-wider transition-all shadow-xs"
              >
                Become a Host
              </Link>
            </div>
          </div>
        </div>
      </main>

      <WebsiteFooter />
    </div>
  );
}
