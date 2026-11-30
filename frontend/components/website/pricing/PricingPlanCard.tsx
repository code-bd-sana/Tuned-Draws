"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { PricingPlan, BillingCycle } from "../../../types/pricing.types";
import PrimaryButton from "../shared/PrimaryButton";
import SecondaryButton from "../shared/SecondaryButton";
import { cn } from "../../../lib/utils";
import { useAuthUser } from "../../../hooks/useAuthHooks";
import { useCreateCheckoutSessionMutation } from "../../../hooks/useSubscriptionHooks";
import { SubscriptionPlan } from "../../../services/subscription.service";
import { toast } from "sonner";

interface PricingPlanCardProps {
  plan: PricingPlan;
  billingCycle: BillingCycle;
  dbPlan?: SubscriptionPlan; // Passed from backend if available
}

/**
 * Pricing plan card component matching the Figma layouts.
 * Highlights the Premium plan. Handles pricing calculations.
 */
export default function PricingPlanCard({ plan, billingCycle, dbPlan }: PricingPlanCardProps) {
  const isYearly = billingCycle === "yearly";
  const price = isYearly && plan.yearlyPrice !== undefined ? plan.yearlyPrice : plan.monthlyPrice;
  const router = useRouter();
  const { data: user } = useAuthUser();
  const createCheckout = useCreateCheckoutSessionMutation();
  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSubscribe = () => {
    if (!user) {
      router.push('/host/register');
      return;
    }
    if (user.role !== 'HOST') {
      toast.error('Only Host accounts can activate subscriptions. Please create a Host account.');
      return;
    }

    const targetPlanId = dbPlan?.id || plan.id;
    if (!targetPlanId) {
      toast.error('Subscription plan not found in database.');
      return;
    }

    setLoading(true);
    createCheckout.mutate(targetPlanId, {
      onSuccess: (data: any) => {
        if (data.isFree) {
          toast.success(data.message || 'Free subscription activated!');
          window.location.href = data.url || '/dashboard/host/billing?status=success';
        } else if (data.isTest) {
          setTimeout(() => {
            setLoading(false);
            setShowSuccessModal(true);
          }, 2500); // Simulate network loading
        } else if (data.url) {
          window.location.href = data.url;
        } else {
          setLoading(false);
          toast.error('No checkout URL returned.');
        }
      },
      onError: (err: any) => {
        setLoading(false);
        const msg = err?.response?.data?.message || 'Failed to process subscription.';
        toast.error(msg);
      }
    });
  };

  return (
    <div
      className={cn(
        "relative flex w-full flex-col rounded-2xl p-7 sm:p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-1",
        plan.isFeatured
          ? "border-2 border-[#8d632b] bg-white shadow-xl ring-1 ring-[#8d632b]/40"
          : "border border-[rgba(126,93,47,0.18)] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:border-[rgba(126,93,47,0.35)] hover:shadow-[0_8px_30px_rgba(148,103,40,0.1)]"
      )}
    >
      {/* Featured Ribbon Badge */}
      {plan.isFeatured && plan.badgeLabel && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#b8843d] to-[#8d632b] text-white rounded-full px-4 py-1 shadow-sm font-heading font-bold text-[10px] tracking-widest uppercase flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
          <span>{plan.badgeLabel}</span>
        </div>
      )}

      {/* Plan Header */}
      <div className="flex flex-col items-start mb-6">
        <h3 className="font-serif font-bold text-2xl text-[#1a1510]">
          {plan.name}
        </h3>

        {/* Price Tag */}
        <div className="flex items-baseline gap-1.5 mt-3">
          <span className="font-serif font-bold text-4xl sm:text-5xl text-[#1a1510] select-none tracking-tight">
            £{price}
          </span>
          <span className="font-sans text-xs font-bold text-[#6e6255] select-none">
            {price === 0 ? " forever" : "/month"}
          </span>
        </div>

        {isYearly && plan.monthlyPrice > 0 ? (
          <span className="font-heading font-bold text-[10px] uppercase tracking-wider text-[#8d632b] mt-2 select-none bg-[#fbf5e9] border border-[rgba(126,93,47,0.22)] px-2.5 py-0.5 rounded-full shadow-xs">
            £{price * 12}/yr billed annually (Save 20%)
          </span>
        ) : !isYearly && plan.monthlyPrice > 0 ? (
          <span className="font-sans text-xs text-[#6e6255] mt-2 select-none">
            Billed monthly
          </span>
        ) : null}
      </div>

      {/* Commission Level Label */}
      <div className="inline-flex items-center bg-[#fbf5e9] border border-[rgba(126,93,47,0.22)] px-3.5 py-1.5 rounded-full text-xs font-heading font-bold text-[#8d632b] select-none w-fit mb-6 uppercase tracking-wider">
        <span className="text-[#8d632b] mr-1.5">●</span> {plan.commissionLabel}
      </div>

      {/* Divider */}
      <div className="h-px bg-[rgba(126,93,47,0.12)] w-full mb-6" />

      {/* Feature List */}
      <ul className="flex-1 flex flex-col gap-3.5 mb-8">
        {plan.features.map((feature) => (
          <li
            key={feature.id}
            className={cn(
              "flex items-center gap-3 font-sans text-xs md:text-sm font-medium transition-all duration-200",
              feature.included ? "text-[#1a1510]" : "text-[#6e6255]/40 line-through"
            )}
          >
            {/* Check or Dash SVG icon */}
            {feature.included ? (
              <div className="w-5 h-5 rounded-full bg-[#fbf5e9] border border-[rgba(126,93,47,0.25)] flex items-center justify-center shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={3}
                  stroke="currentColor"
                  className="w-3.5 h-3.5 text-[#8d632b]"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              </div>
            ) : (
              <div className="w-5 h-5 rounded-full bg-[#fbf9f5] border border-[rgba(126,93,47,0.15)] flex items-center justify-center shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.5}
                  stroke="currentColor"
                  className="w-3.5 h-3.5 text-[#6e6255]/30"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
                </svg>
              </div>
            )}
            <span>{feature.label}</span>
          </li>
        ))}
      </ul>

      {/* CTA Action Button */}
      <div className="mt-auto">
        {plan.isFeatured ? (
          <button
            type="button"
            className="btn-racing-red w-full py-3.5 rounded-xl font-heading text-xs font-bold uppercase tracking-wider text-[#241a0e] shadow-md transition-all duration-300 hover:scale-[1.01] active:scale-98 disabled:opacity-50 cursor-pointer flex justify-center items-center gap-2"
            onClick={handleSubscribe}
            disabled={loading}
          >
            {loading ? 'Processing...' : plan.ctaLabel}
          </button>
        ) : (
          <button
            type="button"
            className="w-full py-3.5 rounded-xl font-heading text-xs font-bold uppercase tracking-wider text-[#1a1510] border border-[rgba(126,93,47,0.25)] bg-white transition-all duration-300 hover:border-[#8d632b] hover:text-[#8d632b] hover:scale-[1.01] active:scale-98 disabled:opacity-50 cursor-pointer flex justify-center items-center gap-2 shadow-xs"
            onClick={handleSubscribe}
            disabled={loading}
          >
            {loading ? 'Processing...' : plan.ctaLabel}
          </button>
        )}
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-[#211C18] border border-white/10 p-8 rounded-2xl shadow-[0_0_50px_rgba(212,168,99,0.3)] w-[90%] max-w-md flex flex-col items-center text-center animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-[#D4A863]/20 border border-[#D4A863]/40 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(212,168,99,0.4)]">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8 text-[#D4A863]">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
            </div>
            <h2 className="font-heading font-black text-2xl text-white mb-3 uppercase tracking-wide">Payment Successful</h2>
            <p className="font-sans text-sm text-[#B6AA9C] mb-8 leading-relaxed">Your hosting subscription has been activated successfully. You are now ready to launch performance draws.</p>
            <button
              type="button"
              className="w-full py-3.5 rounded-xl font-heading text-xs font-black uppercase tracking-wider text-white bg-gradient-to-r from-[#94632F] to-[#70471F] shadow-[0_0_20px_rgba(212,168,99,0.4)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,168,99,0.7)] cursor-pointer"
              onClick={() => {
                window.location.href = '/dashboard/host/billing?status=success';
              }}
            >
              Continue to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
