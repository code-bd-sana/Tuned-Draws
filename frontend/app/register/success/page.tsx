import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import UserAuthLayout from "../../../components/user-auth/UserAuthLayout";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Registration Successful | Wedding Draws",
  description: "Your Wedding Draws account has been created successfully.",
};

export default function RegisterSuccessPage() {
  return (
    <UserAuthLayout mode="register">
      <div className="flex flex-col items-center justify-center space-y-6 rounded-2xl border border-[rgba(126,93,47,0.18)] bg-white p-8 sm:p-12 text-center shadow-[0_4px_20px_rgba(0,0,0,0.05)] text-[#1a1510] max-w-md mx-auto">
        <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-center shadow-xs">
          <CheckCircle2 className="w-8 h-8 text-emerald-600" />
        </div>

        <div className="space-y-2">
          <h2 className="font-['Georgia',serif] font-normal text-2xl sm:text-3xl text-[#1a1510] tracking-tight">
            Account Created!
          </h2>
          <p className="text-xs sm:text-sm text-[#6e6255] leading-relaxed max-w-sm">
            Welcome to <strong className="text-[#1a1510]">Wedding Draws</strong>. Your account is configured and ready. You can now enter live competitions and unlock instant-win allocations.
          </p>
        </div>

        <div className="w-full flex flex-col gap-3 pt-2">
          <Link
            href="/login"
            className="btn-racing-red w-full py-3.5 rounded-xl text-white font-heading font-black text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(141,99,43,0.3)]"
          >
            <span>Proceed to Login</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/live-raffles"
            className="w-full py-3 rounded-xl bg-[#fbf9f5] border border-[rgba(126,93,47,0.25)] hover:bg-white text-[#1a1510] font-sans font-bold text-xs uppercase tracking-wider transition-all shadow-xs"
          >
            Explore Competitions
          </Link>
        </div>
      </div>
    </UserAuthLayout>
  );
}
