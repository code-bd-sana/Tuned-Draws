"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import TunedDrawsBrandLogo from "../../shared/TunedDrawsBrandLogo";
import { ShieldCheck } from "lucide-react";

const TARGET_LAUNCH_TIMESTAMP = new Date("2026-11-01T12:00:00Z").getTime();

/**
 * High-performance Tuned Draws Early Access Hero.
 * Two-column split: left = brand story, right = vehicle showcase.
 * Countdown timer below.
 */
export default function ComingSoonHero() {
  const [timeLeft, setTimeLeft] = useState({ days: 30, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    let target = TARGET_LAUNCH_TIMESTAMP;
    const stored = localStorage.getItem("tuned_launch_ts");
    if (stored) {
      target = parseInt(stored, 10);
    } else {
      localStorage.setItem("tuned_launch_ts", String(TARGET_LAUNCH_TIMESTAMP));
    }

    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="w-full max-w-6xl mx-auto text-[#1a1510]">

      {/* TOP BADGE */}
      <div className="flex justify-center mb-10">
        <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[rgba(126,93,47,0.25)] bg-[#fbf9f5] text-[#8d632b] text-[11px] font-heading font-black uppercase tracking-[0.18em] shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#8d632b] animate-pulse" />
          VIP Early Access — Founding Members Only
        </span>
      </div>

      {/* SPLIT LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* LEFT — Brand Story */}
        <div className="flex flex-col items-start text-left order-2 lg:order-1">
          {/* Official Brand Logo */}
          <div className="mb-6">
            <TunedDrawsBrandLogo subtitle="WEDDING & HONEYMOON COMPETITIONS" />
          </div>

          {/* Tagline */}
          <p className="text-[#6e6255] text-base sm:text-lg leading-relaxed mb-8 max-w-md font-sans">
            Win <strong className="text-[#1a1510] font-semibold">luxury honeymoon packages</strong>, designer bridal gowns, venue hire &amp; exclusive{" "}
            <strong className="text-[#8d632b] font-semibold">wedding supplier experiences</strong> — for couples across the UK.
          </p>

          {/* Stat Pills */}
          <div className="flex flex-wrap gap-3 mb-10">
            {[
              { value: "1,200+", label: "Couples Registered" },
              { value: "£0", label: "Entry Min. Price" },
              { value: "100%", label: "Verified Services" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center px-5 py-3 bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] rounded-2xl shadow-xs min-w-[100px]"
              >
                <span className="font-['Georgia',serif] text-2xl font-normal text-[#1a1510]">{stat.value}</span>
                <span className="font-sans text-[10px] font-bold text-[#6e6255] uppercase tracking-wider mt-0.5">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Trust strip */}
          <div className="flex items-center gap-2 text-xs text-[#6e6255] font-medium">
            <ShieldCheck className="w-4 h-4 text-[#8d632b]" />
            UK Competition Compliant · Provably Fair RNG · Zero Spam
          </div>
        </div>

        {/* RIGHT — Wedding Image Showcase */}
        <div className="relative order-1 lg:order-2 flex justify-center">
          {/* Decorative ring */}
          <div className="absolute inset-[-16px] rounded-[36px] border border-[rgba(126,93,47,0.15)] pointer-events-none" />

          {/* Card */}
          <div className="relative w-full max-w-[480px] aspect-[4/3] rounded-2xl overflow-hidden border border-[rgba(126,93,47,0.2)] shadow-xl group bg-white">
            <Image
              src="/images/wedding-hero.png"
              alt="Wedding Draws Competitions"
              fill
              sizes="(max-width: 768px) 100vw, 480px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              priority
            />
            {/* Bottom gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Floating bottom bar */}
            <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between">
              <div>
                <p className="text-[#e6bd7c] text-[10px] font-heading font-black uppercase tracking-widest mb-1">Inaugural Launch Edition</p>
                <p className="font-['Georgia',serif] text-white text-lg font-normal leading-tight">Luxury Bali Honeymoon Package</p>
              </div>
              <span className="px-3 py-1.5 bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-white text-[10px] font-heading font-bold uppercase tracking-wide">
                Season 1
              </span>
            </div>

            {/* Top-right badge */}
            <div className="absolute top-4 right-4 px-3 py-1 btn-racing-red rounded-full text-white text-[10px] font-heading font-black uppercase tracking-wide shadow-md">
              Featured
            </div>
          </div>
        </div>
      </div>

      {/* COUNTDOWN TIMER */}
      <div className="mt-14 flex flex-col items-center">
        <p className="text-[11px] font-heading font-bold text-[#6e6255] uppercase tracking-[0.2em] mb-5">
          Official Launch Countdown
        </p>
        <div className="flex items-stretch gap-3 sm:gap-5">
          {[
            { value: pad(timeLeft.days), label: "Days" },
            { value: pad(timeLeft.hours), label: "Hours" },
            { value: pad(timeLeft.minutes), label: "Mins" },
            { value: pad(timeLeft.seconds), label: "Secs", accent: true },
          ].map((unit, i) => (
            <React.Fragment key={unit.label}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-[68px] sm:w-[84px] h-[72px] sm:h-[88px] flex items-center justify-center rounded-2xl border shadow-sm ${
                    unit.accent
                      ? "bg-[#8d632b] border-[#b8843d] text-white"
                      : "bg-[#fbf9f5] border-[rgba(126,93,47,0.2)] text-[#1a1510]"
                  }`}
                >
                  <span
                    className={`font-['Georgia',serif] text-3xl sm:text-4xl font-normal tabular-nums ${
                      unit.accent ? "text-white" : "text-[#1a1510]"
                    }`}
                  >
                    {unit.value}
                  </span>
                </div>
                <span className="mt-2 text-[10px] sm:text-[11px] font-sans font-bold text-[#6e6255] uppercase tracking-widest">
                  {unit.label}
                </span>
              </div>
              {i < 3 && (
                <div className="flex items-center pb-7">
                  <span className="text-2xl font-bold text-[#8d632b]/40">:</span>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

    </section>
  );
}
