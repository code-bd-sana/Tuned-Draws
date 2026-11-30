"use client";

import React, { useState } from "react";
import InputField from "../shared/InputField";
import { cn } from "../../../lib/utils";
import { CheckCircle2, ShieldCheck, Zap, Flame } from "lucide-react";

/**
 * Premium Early Access Lead Form — Tuned Draws.
 * Dark carbon card with Electric Racing Red CTA, role toggle, and VIP success state.
 */
export default function EarlyAccessForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"CUSTOMER" | "HOST">("CUSTOMER");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [generalError, setGeneralError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    let ok = true;
    setNameError(""); setEmailError(""); setGeneralError("");
    if (!fullName.trim()) { setNameError("Full name is required."); ok = false; }
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) { setEmailError("Email address is required."); ok = false; }
    else if (!re.test(email)) { setEmailError("Please enter a valid email."); ok = false; }
    return ok;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: fullName.trim(), email: email.trim(), role }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setIsSuccess(true);
      setFullName(""); setEmail(""); setRole("CUSTOMER");
    } catch (err) {
      setGeneralError(err instanceof Error ? err.message : "Failed to submit. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="w-full max-w-lg mx-auto">
        <div className="bg-white border border-[rgba(126,93,47,0.18)] rounded-2xl p-10 shadow-[0_4px_20px_rgba(0,0,0,0.05)] text-center text-[#1a1510]">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-6 text-emerald-600 shadow-xs">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="font-['Georgia',serif] font-normal text-2xl text-[#1a1510] mb-2">You&apos;re on the VIP Guest List!</h3>
          <p className="font-sans text-sm text-[#6e6255] leading-relaxed max-w-sm mx-auto mb-6">
            Your early-access pass is locked. Check your inbox for exclusive launch day ticket drops and founding member perks.
          </p>
          <div className="h-px bg-[rgba(126,93,47,0.15)] mb-6" />
          <button
            type="button"
            onClick={() => setIsSuccess(false)}
            className="text-xs font-heading font-bold text-[#8d632b] hover:text-[#b8843d] transition-colors uppercase tracking-wider cursor-pointer"
          >
            ← Register Another Email
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="bg-white border border-[rgba(126,93,47,0.18)] rounded-2xl p-8 sm:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.05)] text-[#1a1510]">

        {/* Header */}
        <div className="text-center mb-7">
          <div className="inline-block px-3 py-1 rounded-full bg-[#fbf9f5] border border-[rgba(126,93,47,0.25)] text-[#8d632b] text-[10px] font-heading font-black uppercase tracking-widest mb-3 shadow-xs">
            Founding Members Only
          </div>
          <h3 className="font-['Georgia',serif] font-normal text-2xl sm:text-3xl text-[#1a1510] tracking-tight">
            Secure Early Access
          </h3>
          <p className="font-sans text-sm text-[#6e6255] mt-2">
            Join <strong className="text-[#1a1510]">1,200+ couples</strong> on the official roster.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          {/* General Error */}
          {generalError && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl p-3.5 text-center font-semibold">
              ⚠️ {generalError}
            </div>
          )}

          {/* Inputs */}
          <InputField
            label="Full Name"
            id="fullName"
            name="fullName"
            placeholder="e.g. Eleanor Vance"
            value={fullName}
            onChange={(e) => { setFullName(e.target.value); if (nameError) setNameError(""); }}
            error={nameError}
            disabled={isSubmitting}
            required
          />
          <InputField
            label="Email Address"
            id="email"
            name="email"
            type="email"
            placeholder="eleanor@example.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (emailError) setEmailError(""); }}
            error={emailError}
            disabled={isSubmitting}
            required
          />

          {/* Role Selector */}
          <div className="flex flex-col gap-2">
            <label className="font-heading text-xs font-bold text-[#6e6255] uppercase tracking-wider">
              I want to:
            </label>
            <div className="grid grid-cols-2 gap-2.5 p-1.5 bg-[#fbf9f5] rounded-xl border border-[rgba(126,93,47,0.18)]">
              {(["CUSTOMER", "HOST"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  disabled={isSubmitting}
                  className={cn(
                    "py-3 px-3 rounded-lg text-xs font-heading font-black tracking-wider uppercase transition-all duration-200 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2",
                    role === r
                      ? "bg-[#8d632b] text-white shadow-xs"
                      : "text-[#6e6255] hover:text-[#1a1510]"
                  )}
                >
                  {r === "CUSTOMER" ? (
                    <>
                      <Zap className="w-3.5 h-3.5" />
                      <span>Enter Draws</span>
                    </>
                  ) : (
                    <>
                      <Flame className="w-3.5 h-3.5" />
                      <span>Host Draws</span>
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-racing-red w-full py-4 mt-2 text-white font-heading text-xs font-black tracking-[0.14em] uppercase rounded-xl transition-all duration-200 shadow-[0_4px_14px_rgba(141,99,43,0.3)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Registering…
              </>
            ) : (
              <>
                Lock In VIP Spot
                <span className="text-white text-base">→</span>
              </>
            )}
          </button>

          {/* Trust row */}
          <div className="flex items-center justify-center gap-4 pt-1">
            {[
              { icon: <ShieldCheck className="w-3 h-3 text-emerald-600" />, text: "100% Secure" },
              { icon: <Zap className="w-3 h-3 text-[#8d632b]" />, text: "Zero Spam" },
              { icon: <CheckCircle2 className="w-3 h-3 text-emerald-600" />, text: "Instant Entry" },
            ].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-1 text-[11px] font-sans font-medium text-[#6e6255]">
                {item.icon}
                {item.text}
              </span>
            ))}
          </div>
        </form>
      </div>
    </div>
  );
}
