"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Zap, BarChart3, Check } from "lucide-react";
import { cn } from "../../lib/utils";
import TunedDrawsBrandLogo from "../shared/TunedDrawsBrandLogo";

interface HostAuthBrandPanelProps {
  mode: "login" | "register";
  currentStep?: number;
}

export default function HostAuthBrandPanel({
  mode,
  currentStep = 1,
}: HostAuthBrandPanelProps) {
  // Trust stats for Login screen
  const trustStats = [
    {
      label: "2,400+ Verified Draws Completed",
      description: "A platform for creating and managing competitions",
      icon: <ShieldCheck className="w-5 h-5 text-[#D4A863]" />,
    },
    {
      label: "£500K+ Fast Host Payouts",
      description: "Direct settlements to verified UK business bank accounts",
      icon: <Zap className="w-5 h-5 text-[#D4A863]" />,
    },
    {
      label: "Real-Time Telemetry & Sales Analytics",
      description: "Live conversion tracking, ticket heatmaps, and entrant data",
      icon: <BarChart3 className="w-5 h-5 text-[#D4A863]" />,
    },
  ];

  // 5 Synchronized Steps matching HostRegistrationForm 1:1
  const registrationSteps = [
    { order: 1, stepId: 1, label: "Account Credentials" },
    { order: 2, stepId: 2, label: "Host Profile" },
    { order: 3, stepId: 3, label: "Business Information" },
    { order: 4, stepId: 4, label: "Logo & Business Bio" },
    { order: 5, stepId: 8, label: "Review & Go Live" },
  ];

  const stepOrderMap: Record<number, number> = {
    1: 1,
    2: 2,
    3: 3,
    4: 4,
    8: 5,
  };

  const currentStepOrder = stepOrderMap[currentStep] || 1;

  const getStepStatus = (order: number) => {
    if (currentStepOrder === order) return "active";
    if (currentStepOrder > order) return "completed";
    return "inactive";
  };

  return (
    <div className="relative isolate flex h-full flex-col justify-between overflow-hidden border-b border-[rgba(126,93,47,0.18)] bg-[#fbf9f5] px-6 py-8 md:px-[60px] lg:px-[70px] md:py-[50px] lg:py-[64px] lg:min-h-screen lg:border-r lg:border-b-0 text-[#1a1510]">
      {/* Top Branding Logo */}
      <div className="relative z-10">
        <TunedDrawsBrandLogo subtitle="HOST PARTNER NETWORK" />
      </div>

      {/* Center Body Panel */}
      <div className="relative z-10 my-10 lg:my-auto flex flex-col gap-8 w-full max-w-[560px]">
        {/* Header Text Group */}
        <div className="flex flex-col gap-4 items-start">
          {/* Badge */}
          <div className="self-start bg-[#fbf5e9] border border-[rgba(126,93,47,0.25)] px-3.5 py-1.5 rounded-full shadow-xs flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#8d632b] animate-pulse" />
            <p className="font-sans font-bold text-[10px] md:text-xs text-[#8d632b] tracking-widest uppercase">
              {mode === "login" ? "HOST COMMAND CENTER" : "VERIFIED HOST NETWORK"}
            </p>
          </div>

          {/* Hero Headlines */}
          <div className="flex flex-col gap-2">
            <h1 className="font-serif font-bold text-3xl md:text-[40px] text-[#1a1510] leading-[1.15] tracking-tight select-none">
              {mode === "login" ? (
                <>
                  <span className="block">Manage your draws.</span>
                  <span className="italic text-[#8d632b]">
                    Host portal login.
                  </span>
                </>
              ) : (
                <>
                  <span className="block">Host your competitions.</span>
                  <span className="italic text-[#8d632b]">
                    Become a verified host.
                  </span>
                </>
              )}
            </h1>
            <p className="font-sans font-normal text-sm md:text-base text-[#6e6255] leading-relaxed max-w-md">
              {mode === "login"
                ? "Log in to manage your competitions, monitor live ticket sales, and track your host earnings."
                : "Apply to share your business and create competitions for your audience."}
            </p>
          </div>
        </div>

        {/* Feature Details / Tracker */}
        <div className="mt-2">
          {mode === "login" ? (
            /* Login Trust Stats list */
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
          ) : (
            /* Registration stepper */
            <div className="flex flex-col gap-0 select-none">
              {registrationSteps.map((stepItem, index) => {
                const status = getStepStatus(stepItem.order);
                const isLast = index === registrationSteps.length - 1;

                return (
                  <div key={stepItem.order} className="flex gap-3.5 items-start">
                    {/* Visual Connector Column */}
                    <div className="flex flex-col items-center">
                      <div
                        className={cn(
                          "flex items-center justify-center w-8 h-8 rounded-xl border transition-all duration-300 font-heading text-xs font-bold",
                          status === "active" &&
                            "bg-[#8d632b] border-[#8d632b] text-white shadow-sm ring-4 ring-[#8d632b]/20",
                          status === "completed" &&
                            "bg-[#fbf5e9] border-[#8d632b] text-[#8d632b]",
                          status === "inactive" &&
                            "bg-white border-[rgba(126,93,47,0.2)] text-[#9c8e7f]"
                        )}
                      >
                        {status === "completed" ? (
                          <Check className="w-4 h-4 stroke-[3]" />
                        ) : (
                          stepItem.order
                        )}
                      </div>
                      {!isLast && (
                        <div className="py-1">
                          <div
                            className={cn(
                              "w-0.5 h-7 transition-colors duration-300",
                              status === "completed" || status === "active"
                                ? "bg-[#8d632b]/60"
                                : "bg-[rgba(126,93,47,0.18)]"
                            )}
                          />
                        </div>
                      )}
                    </div>

                    {/* Step Label Column */}
                    <div className="pt-1 pb-6">
                      <p
                        className={cn(
                          "font-sans text-sm transition-colors duration-300 whitespace-nowrap",
                          status === "active" && "text-[#1a1510] font-bold tracking-tight",
                          status === "completed" && "text-[#1a1510] font-medium",
                          status === "inactive" && "text-[#9c8e7f] font-normal"
                        )}
                      >
                        {stepItem.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Footer Copy */}
      <div className="relative z-10 mt-8 lg:mt-0 pt-6 border-t border-[rgba(126,93,47,0.15)] lg:border-t-0 flex flex-wrap items-center gap-3 text-[11px] text-[#6e6255]">
        <span>© {new Date().getFullYear()} Wedding Draws Ltd</span>
        <span>•</span>
        <Link href="/privacy" className="hover:text-[#1a1510] transition-colors">
          Privacy Policy
        </Link>
        <span>•</span>
        <Link href="/terms" className="hover:text-[#1a1510] transition-colors">
          Terms & Conditions
        </Link>
        <span>•</span>
        <Link href="/login" className="text-[#8d632b] hover:underline font-semibold ml-auto">
          Player Login →
        </Link>
      </div>
    </div>
  );
}
