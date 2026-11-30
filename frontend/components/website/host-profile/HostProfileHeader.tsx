"use client";

import React from "react";

interface HostProfileHeaderProps {
  name: string;
  bio: string;
  logo: string;
  isVerified: boolean;
  drawsHosted: number;
  rating?: number | null;
  totalReviews?: number;
  memberSince: number;
}

export default function HostProfileHeader({
  name,
  bio,
  logo,
  isVerified,
  drawsHosted = 0,
  rating = null,
  totalReviews,
  memberSince = 2026,
}: HostProfileHeaderProps) {
  const [imgError, setImgError] = React.useState(false);

  const isImage = Boolean(
    logo &&
      !imgError &&
      (logo.startsWith("http://") ||
        logo.startsWith("https://") ||
        logo.startsWith("/") ||
        logo.startsWith("data:image/"))
  );

  const initials = name
    ? name
        .split(" ")
        .filter(Boolean)
        .map((w) => w[0])
        .join("")
        .substring(0, 2)
        .toUpperCase()
    : "FD";

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[rgba(126,93,47,0.18)] bg-white p-6 sm:p-8 md:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.06)] backdrop-blur-md">
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 w-full">
          {/* Avatar Container */}
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#fbf5e9] border-2 border-[rgba(126,93,47,0.3)] p-1.5 shrink-0 shadow-sm group">
            <div className="w-full h-full rounded-xl overflow-hidden bg-white flex items-center justify-center">
              {isImage ? (
                <img
                  src={logo}
                  alt={name}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <span className="font-heading font-bold text-[#8d632b] text-3xl sm:text-4xl tracking-wider">
                  {initials}
                </span>
              )}
            </div>
            {isVerified && (
              <div
                className="absolute -bottom-2 -right-2 bg-[#8d632b] text-white p-1 rounded-full shadow-sm border border-white"
                title="Verified Host"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}
          </div>

          {/* Host Info */}
          <div className="flex flex-col gap-2 flex-grow">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-[#1a1510] tracking-tight">
                {name}
              </h1>
              {isVerified && (
                <span className="inline-flex items-center gap-1.5 bg-[#fbf5e9] border border-[rgba(126,93,47,0.25)] text-[#8d632b] px-3 py-1 rounded-full text-xs font-heading font-bold uppercase tracking-wider shadow-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#8d632b] animate-pulse" />
                  Verified Host
                </span>
              )}
            </div>

            <p className="font-sans text-sm sm:text-base text-[#6e6255] max-w-2xl leading-relaxed">
              {bio}
            </p>

            {/* Stat Pills */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 mt-3">
              <div className="flex items-center gap-2 bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] px-3.5 py-1.5 rounded-xl shadow-xs">
                <span className="text-base">💎</span>
                <span className="font-heading text-xs sm:text-sm font-bold text-[#1a1510] uppercase">
                  {drawsHosted} {drawsHosted === 1 ? "Draw" : "Draws"} Hosted
                </span>
              </div>

              <div className="flex items-center gap-2 bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] px-3.5 py-1.5 rounded-xl shadow-xs">
                <span className="text-[#8d632b] text-base">★</span>
                <span className="font-heading text-xs sm:text-sm font-bold text-[#1a1510] uppercase">
                  {rating !== null && rating !== undefined && totalReviews !== undefined && totalReviews > 0 ? (
                    <span>
                      {Number(rating).toFixed(1)} Host Rating{" "}
                      <span className="text-[#6e6255] font-sans lowercase font-normal">
                        ({totalReviews} {totalReviews === 1 ? "review" : "reviews"})
                      </span>
                    </span>
                  ) : (
                    <span>No reviews yet</span>
                  )}
                </span>
              </div>

              <div className="flex items-center gap-2 bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] px-3.5 py-1.5 rounded-xl shadow-xs">
                <span className="text-base">✨</span>
                <span className="font-heading text-xs sm:text-sm font-bold text-[#1a1510] uppercase">
                  Member since {memberSince}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
