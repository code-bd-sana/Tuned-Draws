"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Sparkles, Heart } from "lucide-react";
import TunedDrawsBrandLogo from "../shared/TunedDrawsBrandLogo";

interface UserAuthBrandPanelProps {
  mode: "login" | "register" | "forgot" | "reset" | "verify";
}

export default function UserAuthBrandPanel({ mode }: UserAuthBrandPanelProps) {
  const trustStats = [
    {
      label: "100% Secure & Verified Live Draws",
      description: "UK-regulated competitions with provably fair winner selection",
      icon: <ShieldCheck className="w-5 h-5 text-[#D4A863]" />,
    },
    {
      label: "Wonderful Wedding Prizes",
      description: "Discover special prizes and experiences for your celebration",
      icon: <Sparkles className="w-5 h-5 text-[#D4A863]" />,
    },
    {
      label: "Made for Special Moments",
      description: "Explore ideas and opportunities for your wedding day",
      icon: <Heart className="w-5 h-5 text-[#D4A863]" />,
    },
  ];

  return (
    <div className="relative isolate flex h-full flex-col justify-between overflow-hidden border-b border-[rgba(126,93,47,0.18)] bg-[#fbf9f5] px-6 py-8 md:px-[60px] lg:px-[70px] md:py-[50px] lg:py-[64px] lg:min-h-screen lg:border-r lg:border-b-0 text-[#1a1510]">
      {/* Top Branding Logo */}
      <div className="relative z-10">
        <TunedDrawsBrandLogo />
      </div>

      {/* Center Body Panel */}
      <div className="relative z-10 my-10 lg:my-auto flex flex-col gap-7 w-full max-w-lg">
        {/* Community Pill Badge */}
        <div className="self-start bg-[#fbf5e9] border border-[rgba(126,93,47,0.25)] px-3.5 py-1.5 rounded-full shadow-xs flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#8d632b] animate-pulse" />
          <p className="font-sans font-bold text-[10px] md:text-xs text-[#8d632b] tracking-widest uppercase">
            WEDDING COMPETITIONS
          </p>
        </div>

        {/* Hero Headlines */}
        <div className="flex flex-col gap-3">
          <h1 className="font-serif font-bold text-3xl md:text-[40px] text-[#1a1510] leading-[1.15] tracking-tight select-none">
            {mode === "login" ? (
              <>
                <span className="block">Welcome back.</span>
                <span className="italic text-[#8d632b]">
                  Your next prize awaits.
                </span>
              </>
            ) : (
              <>
                <span className="block">Dream a little bigger.</span>
                <span className="italic text-[#8d632b]">
                  Discover wedding prizes.
                </span>
              </>
            )}
          </h1>
          <p className="font-sans font-normal text-sm md:text-base text-[#6e6255] leading-relaxed">
            {mode === "login"
              ? "Access your dashboard, manage active ticket entries, and monitor upcoming live draws in real time."
              : "Create your official account to enter draws, track ticket purchases, and view live verifiable winners."}
          </p>
        </div>

        {/* Feature Details / Trust Highlights */}
        <div className="flex flex-col gap-3">
          {trustStats.map((stat, i) => (
            <div
              key={i}
              className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-[rgba(126,93,47,0.18)] shadow-xs transition-all duration-200 group"
            >
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#fbf5e9] border border-[rgba(126,93,47,0.22)] shrink-0 shadow-xs">
                {stat.icon}
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-serif font-bold text-sm text-[#1a1510] group-hover:text-[#8d632b] transition-colors">
                  {stat.label}
                </span>
                <span className="font-sans text-[11px] text-[#6e6255] leading-snug">
                  {stat.description}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Footer Copy */}
      <div className="relative z-10 mt-8 lg:mt-0 pt-6 border-t border-white/10 lg:border-t-0 flex flex-wrap items-center gap-3 text-[11px] text-[#B6AA9C]">
        <span>© {new Date().getFullYear()} Wedding Draws Ltd</span>
        <span>•</span>
        <Link href="/privacy-policy" className="hover:text-white transition-colors">
          Privacy Policy
        </Link>
        <span>•</span>
        <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
          Terms & Conditions
        </Link>
        <span>•</span>
        <Link href="/host/register" className="text-[#D4A863] hover:underline font-semibold ml-auto">
          Host Portal →
        </Link>
      </div>
    </div>
  );
}
