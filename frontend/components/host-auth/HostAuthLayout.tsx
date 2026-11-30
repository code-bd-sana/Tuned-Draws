"use client";

import React from "react";
import HostAuthBrandPanel from "./HostAuthBrandPanel";

interface HostAuthLayoutProps {
  children: React.ReactNode;
  mode: "login" | "register";
  currentStep?: number;
}

export default function HostAuthLayout({
  children,
  mode,
  currentStep = 1,
}: HostAuthLayoutProps) {
  return (
    <div className="wedding-page min-h-screen w-full flex flex-col bg-white lg:grid lg:grid-cols-[38%_62%] text-[#1a1510] selection:bg-[#b8843d] selection:text-white">
      {/* Left panel - brand and status */}
      <div className="relative z-10 w-full lg:h-screen lg:sticky lg:top-0">
        <HostAuthBrandPanel mode={mode} currentStep={currentStep} />
      </div>

      {/* Right panel - form content card */}
      <main className="relative z-10 flex w-full items-center justify-center overflow-y-auto p-4 sm:p-6 md:p-10 lg:p-14 xl:p-20 bg-white">
        <div className="w-full max-w-2xl flex flex-col justify-center">
          {children}
        </div>
      </main>
    </div>
  );
}
