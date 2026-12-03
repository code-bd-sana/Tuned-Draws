'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { 
  Gauge, 
  ArrowLeft, 
  ShieldCheck, 
  Flame, 
  Sparkles, 
  Gift, 
  Lock 
} from 'lucide-react';
import TunedDrawsBrandLogo from '../../components/shared/TunedDrawsBrandLogo';
import {
  COMPANY_LEGAL_NAME,
  COMPANY_NUMBER,
  COMPANY_ADDRESS_SINGLE_LINE,
  CONTACT_EMAIL,
} from '../../lib/constants';

function ComingSoonContent() {
  const searchParams = useSearchParams();
  const rawTarget = searchParams.get('target') || '';
  
  // Format target route name for user clarity
  const formattedTarget = rawTarget
    ? rawTarget.replace(/^\//, '').split('/')[0].replace(/-/g, ' ').toUpperCase()
    : 'EXPERIENCE';

  return (
    <div className="wedding-page min-h-screen bg-white text-[#1a1510] relative overflow-hidden flex flex-col justify-between selection:bg-[#94632F] selection:text-white">
      {/* Subtle warm champagne backdrop illumination */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[450px] bg-gradient-to-b from-[#8d632b]/8 via-[#b8843d]/3 to-transparent blur-[140px] -z-0" />

      {/* Top Header */}
      <header className="relative z-10 w-full border-b border-[rgba(126,93,47,0.15)] bg-white/90 backdrop-blur-xl">
        <div className="container-custom py-4 flex items-center justify-between">
          <TunedDrawsBrandLogo size="md" href="/" />

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#fbf9f5] border border-[rgba(126,93,47,0.25)] text-[#8d632b]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              Platform Launch Preview
            </span>
            <Link
              href="/"
              className="text-xs font-bold uppercase tracking-wider px-3.5 py-2 inline-flex items-center gap-1.5 rounded-xl border border-[rgba(126,93,47,0.25)] bg-[#fbf9f5] hover:bg-white text-[#1a1510] transition-colors shadow-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">Back to</span> Home
            </Link>
          </div>
        </div>
      </header>

      {/* Main Hero Card Container */}
      <main className="relative z-10 container-custom py-16 lg:py-24 flex-1 flex items-center justify-center">
        <div className="w-full max-w-3xl">
          {/* Main Card */}
          <div className="bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] p-8 sm:p-12 md:p-14 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] relative overflow-hidden text-center">
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[rgba(126,93,47,0.25)] shadow-xs mb-6">
              <Sparkles className="w-4 h-4 text-[#8d632b]" />
              <span className="text-[11px] font-sans font-bold uppercase tracking-widest text-[#8d632b]">
                PREPARING {formattedTarget}
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-['Georgia',serif] font-normal text-3xl sm:text-4xl md:text-5xl text-[#1a1510] tracking-tight mb-5">
              Something Beautiful Is Coming
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base text-[#6e6255] max-w-xl mx-auto leading-relaxed mb-10 font-sans">
              The <span className="text-[#1a1510] font-semibold">{formattedTarget}</span> portal is currently undergoing final preparations before opening. Luxury wedding draws, live ticket allocations, and instant win releases will unlock shortly.
            </p>

            {/* Quick Action Navigation Buttons */}
            <div className="pt-8 border-t border-[rgba(126,93,47,0.15)] flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Link
                href="/"
                className="btn-racing-red px-6 py-3 text-xs sm:text-sm font-heading font-black uppercase tracking-wider inline-flex items-center gap-2 shadow-[0_4px_14px_rgba(141,99,43,0.3)] text-white rounded-xl"
              >
                <ArrowLeft className="w-4 h-4" />
                Return to Live Draws
              </Link>

              <Link
                href="/login"
                className="px-6 py-3 text-xs sm:text-sm font-sans font-bold uppercase tracking-wider inline-flex items-center gap-2 rounded-xl border border-[rgba(126,93,47,0.25)] bg-white hover:bg-[#fbf9f5] text-[#1a1510] transition-colors shadow-xs"
              >
                <Lock className="w-4 h-4 text-[#8d632b]" />
                Sign In
              </Link>

              <Link
                href="/host/register"
                className="px-6 py-3 text-xs sm:text-sm font-sans font-bold uppercase tracking-wider inline-flex items-center gap-2 rounded-xl border border-[rgba(126,93,47,0.25)] bg-white hover:bg-[#fbf9f5] text-[#1a1510] transition-colors shadow-xs"
              >
                <Flame className="w-4 h-4 text-[#8d632b]" />
                Host a Draw
              </Link>
            </div>
          </div>

          {/* Three Feature Highlight Badges Below Card */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-6">
            <div className="rounded-xl bg-white border border-[rgba(126,93,47,0.18)] p-4 flex items-center gap-3 shadow-xs">
              <div className="w-9 h-9 rounded-lg bg-[#fbf9f5] border border-[rgba(126,93,47,0.2)] flex items-center justify-center text-[#8d632b] shrink-0">
                <Gift className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-['Georgia',serif] font-normal text-[#1a1510]">Wedding Prizes</p>
                <p className="text-[11px] text-[#6e6255]">Bridal &amp; honeymoon packages</p>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-[rgba(126,93,47,0.18)] p-4 flex items-center gap-3 shadow-xs">
              <div className="w-9 h-9 rounded-lg bg-[#fbf9f5] border border-[rgba(126,93,47,0.2)] flex items-center justify-center text-[#8d632b] shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-['Georgia',serif] font-normal text-[#1a1510]">Certified Fair</p>
                <p className="text-[11px] text-[#6e6255]">RNG verified draws</p>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-[rgba(126,93,47,0.18)] p-4 flex items-center gap-3 shadow-xs">
              <div className="w-9 h-9 rounded-lg bg-[#fbf9f5] border border-[rgba(126,93,47,0.2)] flex items-center justify-center text-[#8d632b] shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-['Georgia',serif] font-normal text-[#1a1510]">Instant Wins</p>
                <p className="text-[11px] text-[#6e6255]">Real-time prize claims</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Strip */}
      <footer className="relative z-10 border-t border-[rgba(126,93,47,0.15)] py-5 bg-[#fbf9f5]">
        <div className="container-custom flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-xs text-[#6e6255]">
            © {new Date().getFullYear()} {COMPANY_LEGAL_NAME} (Company No. {COMPANY_NUMBER}) · {COMPANY_ADDRESS_SINGLE_LINE} ·{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#8d632b] hover:underline">
              {CONTACT_EMAIL}
            </a>
          </p>
          <div className="flex items-center gap-4 text-xs font-sans text-[#6e6255]">
            <Link href="/" className="hover:text-[#1a1510] transition-colors">Home</Link>
            <span>·</span>
            <Link href="/login" className="hover:text-[#1a1510] transition-colors">Sign In</Link>
            <span>·</span>
            <Link href="/register" className="hover:text-[#1a1510] transition-colors">Create Account</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function ComingSoonPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white flex items-center justify-center text-[#1a1510] font-sans text-sm">
        Initializing Wedding Draws...
      </div>
    }>
      <ComingSoonContent />
    </Suspense>
  );
}
