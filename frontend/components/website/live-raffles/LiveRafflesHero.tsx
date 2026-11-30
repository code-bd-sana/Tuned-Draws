"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Gauge, Flame, Sparkles } from "lucide-react";
import { usePublicLiveStats } from "../../../hooks/useRaffleHooks";

interface LiveRafflesHeroProps {
  liveCount?: number;
  closingTodayCount?: number;
  totalPrizesValue?: string;
}

/** 
 * High-performance automotive hero header for the Tuned Draws live competitions arena.
 * Matches Homepage & Auth page dark obsidian aesthetic with tachometer grid and racing red glow.
 */
export default function LiveRafflesHero({
  liveCount,
  closingTodayCount,
  totalPrizesValue,
}: LiveRafflesHeroProps) {
  const { data: stats, isLoading } = usePublicLiveStats();

  const displayLiveCount = liveCount ?? stats?.liveCount ?? 0;
  const displayClosingTodayCount = closingTodayCount ?? stats?.closingTodayCount ?? 0;
  const displayTotalPrizesValue = totalPrizesValue ?? stats?.totalPrizesValue ?? "£0";

  return (
    <section className="wedding-hero relative isolate overflow-hidden border-b border-[rgba(126,93,47,0.18)] bg-[#171310] pt-24 sm:pt-28">
      {/* Background competition hero image with high clarity */}
      <Image
        src="/images/wedding-hero.png"
        alt="A couple celebrating their wedding"
        fill
        priority
        className="-z-20 object-cover object-[75%_center] lg:object-center opacity-85 contrast-110 brightness-105"
      />

      {/* Atmospheric lighting falloff & luxury golden gradients */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#14110F] via-[#14110F]/80 to-[#14110F]/40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#14110F] via-transparent to-[#14110F]/60" />
      <div className="absolute -top-32 left-1/3 w-[650px] h-[450px] bg-[#D4A863]/15 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-10 w-[450px] h-[350px] bg-[#9B6A2F]/12 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="container-custom py-10 sm:py-14 relative z-10">
        {/* Breadcrumb Navigation */}
        <nav className="mb-6" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-wider text-[#eee7db]/80">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li className="text-[#D4A863]" aria-hidden="true">/</li>
            <li className="text-white font-semibold">Live Competitions</li>
          </ol>
        </nav>

        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          {/* Main Title Block */}
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D4A863]/30 bg-[#211C18]/90 px-4 py-1.5 font-heading text-[11px] font-bold tracking-widest text-[#edca8d] uppercase shadow-[0_0_15px_rgba(212,168,99,0.2)]">
              <span className="h-2 w-2 rounded-full bg-[#D4A863] animate-pulse shadow-[0_0_8px_rgba(212,168,99,0.8)]" />
              DISCOVER OUR COMPETITIONS
            </div>
            <h1 className="font-serif text-4xl leading-[1.05] tracking-tight text-[#fffaf1] sm:text-5xl md:text-6xl">
              Find something<br />
              <span className="text-[#e6bd7c] drop-shadow-[0_0_25px_rgba(212,168,99,0.45)]">
                <em className="font-normal">wonderful.</em>
              </span>
            </h1>
            <p className="mt-4 font-sans text-xs sm:text-sm text-[#eee7db]/90 max-w-lg leading-relaxed">
              Explore live competitions and discover memorable prizes from our hosts.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid w-full grid-cols-3 overflow-hidden rounded-2xl border border-[rgba(212,168,99,0.3)] bg-[#211C18]/90 shadow-[0_12px_36px_rgba(0,0,0,0.6)] backdrop-blur-xl lg:w-auto lg:min-w-[460px]">
            {[
              {
                icon: <Gauge className="w-4 h-4 text-[#D4A863]" />,
                value: isLoading && !stats ? "..." : `${displayLiveCount}`,
                label: "Live Draws",
              },
              {
                icon: <Flame className="w-4 h-4 text-[#D4A863]" />,
                value: isLoading && !stats ? "..." : `${displayClosingTodayCount}`,
                label: "Closing Today",
              },
              {
                icon: <Sparkles className="w-4 h-4 text-[#D4A863]" />,
                value: isLoading && !stats ? "..." : displayTotalPrizesValue,
                label: "In Prizes",
              },
            ].map((metric, index) => (
              <div
                key={metric.label}
                className={`px-4 py-4 sm:py-5 text-center ${
                  index < 2 ? "border-r border-[rgba(212,168,99,0.2)]" : ""
                }`}
              >
                <div className="mb-1.5 flex justify-center">{metric.icon}</div>
                <div className="font-heading text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {metric.value}
                </div>
                <div className="mt-0.5 font-sans text-[9px] font-bold tracking-wider text-[#edca8d] uppercase sm:text-[10px]">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
