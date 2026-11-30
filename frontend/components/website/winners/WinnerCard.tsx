import React from "react";
import Image from "next/image";
import { Winner } from "../../../types/winner.types";
import { CheckCircle2 } from "lucide-react";

interface WinnerCardProps {
  winner: Winner;
}

/**
 * Renders a completed raffle winner record card with ticket and avatar details.
 * Formatted in Tuned Draws dark carbon glass and Electric Racing Red design.
 */
export default function WinnerCard({ winner }: WinnerCardProps) {
  const { name, location, avatar, competitionImage, initials, prizeTitle, drawDate, ticketNumber } = winner;
  const displayImage = competitionImage;

  return (
    <div className="relative min-h-[195px] w-full rounded-2xl border border-[rgba(126,93,47,0.18)] bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(126,93,47,0.35)] hover:shadow-[0_8px_30px_rgba(148,103,40,0.12)] group flex flex-col justify-between">
      
      <div>
        {/* Top Header Block: Initials & User Details */}
        <div className="flex items-center gap-3 pr-24">
          {/* Initials Placeholder or Avatar */}
          {avatar && avatar !== "/placeholder-avatar.jpg" ? (
            <div className="relative h-11 w-11 shrink-0 rounded-xl overflow-hidden border border-[rgba(126,93,47,0.2)] shadow-sm">
              <Image src={avatar} alt={name} fill unoptimized sizes="44px" className="object-cover" />
            </div>
          ) : (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[rgba(126,93,47,0.22)] bg-[#fbf5e9] font-heading text-sm font-bold text-[#8d632b] group-hover:border-[#8d632b] transition-colors select-none shadow-sm">
              {initials}
            </div>
          )}

          {/* Name & Location Details */}
          <div className="flex flex-col min-w-0">
            <span className="font-serif font-bold text-sm text-[#1a1510] group-hover:text-[#8d632b] transition-colors truncate">
              {name}
            </span>
            {location && location !== "Unknown Location" && location !== "Unknown" && (
              <span className="font-sans text-xs text-[#6e6255] truncate mt-0.5">
                {location}
              </span>
            )}
          </div>
        </div>

        {/* Horizontal Divider Line */}
        <div className="my-3.5 h-px w-full bg-[rgba(126,93,47,0.12)]" />

        {/* Body Section: Prize Name & Draw Date */}
        <div className="flex flex-col justify-between pr-24">
          <div>
            <h3 className="font-serif font-bold text-sm text-[#1a1510] line-clamp-2 leading-snug group-hover:text-[#8d632b] transition-colors">
              {prizeTitle}
            </h3>
            <p className="font-sans text-[11px] text-[#6e6255] mt-1 leading-normal">
              {drawDate}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Row: Delivered status pill & ticket ref */}
      <div className="flex items-center justify-between mt-4 pr-24 sm:pr-0 pt-2 border-t border-[rgba(126,93,47,0.12)]">
        {/* Verification Status Badge */}
        <div className="flex w-fit items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1">
          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
          <span className="text-[9px] font-heading font-bold leading-none tracking-wider text-emerald-800 uppercase">
            Delivered
          </span>
        </div>

        {/* Masked Ticket Reference Number (For transparency) */}
        <span className="font-mono text-[10px] text-[#6e6255] tracking-wider font-semibold mr-1">
          {ticketNumber}
        </span>
      </div>

      {/* Competition/Prize photo (Absolute positioning on the top-right corner) */}
      {displayImage && (
        <div className="absolute right-5 top-5 w-20 h-20 rounded-xl border border-[rgba(126,93,47,0.18)] overflow-hidden bg-[#fbf9f5] shrink-0 shadow-sm select-none group-hover:scale-105 transition-transform duration-300">
          <Image
            src={displayImage}
            alt={`${prizeTitle} prize image`}
            fill
            sizes="80px"
            className="object-cover group-hover:opacity-95 transition-opacity duration-200"
            unoptimized
          />
        </div>
      )}

    </div>
  );
}
