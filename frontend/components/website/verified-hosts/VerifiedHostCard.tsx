import React from "react";
import Link from "next/link";
import { VerifiedHost } from "../../../types/host.types";

interface VerifiedHostCardProps {
  host: VerifiedHost;
}

export default function VerifiedHostCard({ host }: VerifiedHostCardProps) {
  const [imgError, setImgError] = React.useState(false);

  const isImage = Boolean(
    host.logo &&
    !imgError &&
    (host.logo.startsWith('http://') ||
     host.logo.startsWith('https://') ||
     host.logo.startsWith('/') ||
     host.logo.startsWith('data:image/'))
  );

  const initials = host.name
    ? host.name
        .split(' ')
        .filter(Boolean)
        .map((w) => w[0])
        .join('')
        .substring(0, 2)
        .toUpperCase()
    : 'FD';

  return (
    <Link href={`/hosts/${host.slug}`} className="block h-full">
      <div className="group relative flex min-h-[220px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[rgba(126,93,47,0.18)] bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[rgba(126,93,47,0.35)] hover:shadow-[0_8px_30px_rgba(148,103,40,0.12)]">
        
        {/* Subtle hover gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#8d632b]/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="flex flex-col gap-4 relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[rgba(126,93,47,0.22)] bg-[#fbf5e9] shadow-sm group-hover:border-[#8d632b] transition-colors duration-300">
              {isImage ? (
                <img
                  src={host.logo}
                  alt={host.name}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <span className="font-heading text-lg font-bold text-[#8d632b] tracking-wider">{initials}</span>
              )}
            </div>
            {host.isVerified && (
              <span className="flex items-center gap-1.5 rounded-full border border-[rgba(126,93,47,0.25)] bg-[#fbf5e9] px-2.5 py-1 text-[10px] font-heading font-bold tracking-wide text-[#8d632b] uppercase shadow-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8d632b] animate-pulse" /> Verified
              </span>
            )}
          </div>
          
          <div className="flex flex-col gap-1.5">
            <h3 className="font-serif font-bold text-xl text-[#1a1510] tracking-normal transition-colors group-hover:text-[#8d632b]">
              {host.name}
            </h3>
            <span className="line-clamp-2 font-sans text-xs sm:text-[13px] leading-relaxed text-[#6e6255]">
              {host.description || "Verified Wedding Draws partner hosting auditable wedding competitions."}
            </span>
          </div>
        </div>
        
        <div className="relative z-10 mt-6 flex items-center justify-between border-t border-[rgba(126,93,47,0.12)] pt-4">
          <div className="flex items-center gap-3 font-heading text-xs font-bold text-[#6e6255]">
            <span className="text-[#1a1510]">{host.competitionCount} Draws</span>
            {host.averageRating && host.totalReviews && host.totalReviews > 0 ? (
              <span className="flex items-center gap-1 text-[#1a1510]">
                <span className="text-[#8d632b]">★</span> {Number(host.averageRating).toFixed(1)}
                <span className="text-[#6e6255] text-[10px]">({host.totalReviews})</span>
              </span>
            ) : (
              <span className="text-[#6e6255] text-[11px] font-sans font-medium">★ New Host</span>
            )}
          </div>
          <span className="flex -translate-x-2 items-center gap-1 font-heading text-xs font-bold uppercase text-[#8d632b] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
            View Host 
            <svg className="w-3 h-3 translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
