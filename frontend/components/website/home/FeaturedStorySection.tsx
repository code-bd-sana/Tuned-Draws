import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';

export default function FeaturedStorySection() {
  return (
    <section className="border-t border-white/10 bg-[#14110F] bg-tachometer-grid px-4 py-14 sm:px-5 sm:py-24 text-white">
      <div className="mx-auto grid max-w-[1200px] items-center gap-7 rounded-2xl border border-white/10 bg-[#211C18] p-4 shadow-[0_20px_65px_rgba(0,0,0,0.5)] sm:gap-10 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#14110F] shadow-[0_20px_45px_rgba(0,0,0,0.5)]">
          <div className="relative aspect-[3/2] sm:aspect-[4/3]">
            <Image
              src="/images/featured-couple.png"
              alt="A couple walking together in a garden"
              fill
              sizes="(max-width: 640px) calc(100vw - 64px), (max-width: 1024px) calc(100vw - 120px), 520px"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#14110F]/80 backdrop-blur px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#D4A863] sm:left-5 sm:top-5 sm:px-4 sm:text-[10px]">
              <Sparkles className="h-3 w-3" /> A moment to remember
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white sm:bottom-6 sm:left-6 sm:right-6">
              <p className="font-serif text-2xl leading-tight text-white sm:text-3xl">Every love story is special.</p>
              <p className="mt-1 text-xs text-white/90 sm:mt-2 sm:text-sm">Celebrating the moments that matter most.</p>
            </div>
          </div>
        </div>

        <div className="py-1">
          <p className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4A863]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4A863]" /> Made for memorable moments
          </p>
          <h2 className="max-w-xl font-serif text-3xl leading-[1.12] text-white sm:text-5xl">
            Your dream day deserves a little <span className="italic text-[#D4A863]">extra magic.</span>
          </h2>
          <p className="mt-6 border-l-2 border-[#D4A863] bg-[#14110F]/60 px-5 py-4 text-sm leading-7 text-[#B6AA9C]">
            From the smallest details to unforgettable celebrations, discover opportunities to make your wedding story your own.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-6">
            <div className="rounded-xl border border-white/10 bg-[#14110F]/60 p-4">
              <Heart className="mb-2 h-5 w-5 text-[#D4A863]" strokeWidth={1.5} />
              <p className="font-serif text-lg text-white">Special moments</p>
              <p className="mt-1 text-xs leading-relaxed text-[#B6AA9C]">For your big day</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#14110F]/60 p-4">
              <Sparkles className="mb-2 h-5 w-5 text-[#D4A863]" strokeWidth={1.5} />
              <p className="font-serif text-lg text-white">Lovely prizes</p>
              <p className="mt-1 text-xs leading-relaxed text-[#B6AA9C]">Discover what&apos;s on offer</p>
            </div>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/winners" className="btn-racing-red inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-xs font-bold uppercase tracking-wider">
              See winner stories <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/live-raffles" className="inline-flex items-center rounded-full border border-white/20 bg-[#14110F]/40 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#E5DCCD] transition hover:border-[#D4A863] hover:text-[#D4A863]">
              Browse competitions
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
