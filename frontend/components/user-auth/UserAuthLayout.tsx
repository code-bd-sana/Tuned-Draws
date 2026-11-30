"use client";

import React from "react";
import UserAuthBrandPanel from "./UserAuthBrandPanel";

interface UserAuthLayoutProps {
  children: React.ReactNode;
  mode: "login" | "register" | "forgot" | "reset" | "verify";
}

/**
 * Modern dark-themed automotive authentication layout for Tuned Draws.
 * Preserves the exact two-column structure and child form schemas.
 */
export default function UserAuthLayout({
  children,
  mode,
}: UserAuthLayoutProps) {
  return (
    <div className="wedding-page min-h-screen w-full flex flex-col bg-white lg:grid lg:grid-cols-[38%_62%] text-[#1a1510] selection:bg-[#b8843d] selection:text-white">
      {/* Left panel - brand and status */}
      <div className="relative z-10 w-full lg:h-screen lg:sticky lg:top-0">
        <UserAuthBrandPanel mode={mode} />
      </div>

      {/* Right panel - form content card */}
      <main className="relative z-10 flex w-full items-center justify-center overflow-y-auto p-4 sm:p-6 md:p-10 lg:p-14 xl:p-20 bg-white">
        <div className="w-full max-w-xl flex flex-col justify-center">
          {children}
        </div>
      </main>
    </div>
  );
}
