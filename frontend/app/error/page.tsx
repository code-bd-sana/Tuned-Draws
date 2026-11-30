"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import WebsiteNavbar from "../../components/website/layout/WebsiteNavbar";
import WebsiteFooter from "../../components/website/layout/WebsiteFooter";

function ErrorContent() {
  const searchParams = useSearchParams();

  const errorMessage =
    searchParams.get("message") ||
    searchParams.get("reason") ||
    searchParams.get("error") ||
    "Your payment was declined, cancelled, or could not be completed by your payment provider.";

  const orderNumber =
    searchParams.get("ordernumber") ||
    searchParams.get("orderNumber") ||
    searchParams.get("ref");

  return (
    <div className="container-custom max-w-2xl mx-auto px-4 sm:px-6">
      <div className="bg-white border border-[rgba(126,93,47,0.18)] rounded-2xl p-6 sm:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col items-center text-center animate-fadeIn">
        
        {/* Decline / Alert Icon */}
        <div className="w-16 h-16 rounded-full bg-red-50 border border-red-200 text-red-600 flex items-center justify-center mb-4 shadow-sm">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.2}
            stroke="currentColor"
            className="w-8 h-8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
            />
          </svg>
        </div>

        {/* Status Badge */}
        <span className="px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-600 font-sans font-bold text-[10px] uppercase tracking-wider mb-2">
          Payment Incomplete
        </span>

        {/* Main Heading */}
        <h1 className="font-['Georgia',serif] font-normal text-2xl sm:text-3xl text-[#1a1510] tracking-tight mb-2">
          Payment Not Completed
        </h1>

        {/* Subtitle */}
        <p className="font-sans text-xs sm:text-sm text-[#6e6255] max-w-md mb-6 leading-relaxed">
          {errorMessage}
        </p>

        {/* Order Reference (if available) */}
        {orderNumber && (
          <div className="mb-6 px-4 py-2 rounded-xl bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] text-xs font-sans text-[#6e6255]">
            Order Reference: <strong className="text-[#1a1510] font-mono">{orderNumber}</strong>
          </div>
        )}

        {/* Informative Guidance Box */}
        <div className="w-full mb-8 text-left bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] rounded-xl p-5 flex flex-col gap-3.5">
          <span className="font-['Georgia',serif] font-normal text-xs uppercase tracking-wider text-[#1a1510]">
            Common Reasons For Declined Transactions
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans text-[#6e6255]">
            <div className="flex items-start gap-2">
              <span className="text-[#8d632b] font-bold">•</span>
              <span><strong className="text-[#1a1510]">3D Secure / OTP:</strong> Verification was cancelled, timed out, or not approved in your banking app.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#8d632b] font-bold">•</span>
              <span><strong className="text-[#1a1510]">Bank Security:</strong> Your card issuer may have blocked the transaction for routine fraud protection.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#8d632b] font-bold">•</span>
              <span><strong className="text-[#1a1510]">Card Details:</strong> Ensure your card number, expiration date, and CVV code were entered accurately.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#8d632b] font-bold">•</span>
              <span><strong className="text-[#1a1510]">Available Balance:</strong> Insufficient funds or exceeding daily card spending limits.</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
          <Link
            href="/dashboard"
            className="btn-racing-red w-full sm:w-auto px-8 py-3 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-white shadow-[0_4px_14px_rgba(141,99,43,0.3)] active:scale-98 transition-all flex items-center justify-center gap-2"
          >
            <span>Go to Dashboard</span>
            <span>→</span>
          </Link>

          <Link
            href="/basket"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white border border-[rgba(126,93,47,0.25)] hover:bg-[#fbf9f5] text-[#1a1510] font-sans font-bold text-xs uppercase tracking-wider transition-all text-center shadow-xs"
          >
            Return to Basket
          </Link>

          <Link
            href="/contact"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white border border-[rgba(126,93,47,0.25)] hover:bg-[#fbf9f5] text-[#6e6255] hover:text-[#1a1510] font-sans font-bold text-xs uppercase tracking-wider transition-all text-center shadow-xs"
          >
            Contact Support
          </Link>
        </div>

        {/* Security Reassurance */}
        <p className="mt-8 text-[11px] font-sans text-[#6e6255] max-w-sm">
          No funds have been charged from your account and no tickets were allocated. Your items remain safely in your basket.
        </p>

      </div>
    </div>
  );
}

export default function ErrorPage() {
  return (
    <div className="wedding-page min-h-screen flex flex-col bg-white text-[#1a1510]">
      <WebsiteNavbar />

      <main className="flex-1 pt-28 pb-20 bg-white">
        <Suspense
          fallback={
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-3 border-[#8d632b] border-t-transparent rounded-full animate-spin" />
            </div>
          }
        >
          <ErrorContent />
        </Suspense>
      </main>

      <WebsiteFooter />
    </div>
  );
}
