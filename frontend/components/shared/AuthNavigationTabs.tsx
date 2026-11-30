"use client";

import React from "react";
import Link from "next/link";
import { Lock, User, Building2 } from "lucide-react";
import { cn } from "../../lib/utils";

interface AuthNavigationTabsProps {
  activeTab: "login" | "register" | "host-register";
  className?: string;
}

export default function AuthNavigationTabs({
  activeTab,
  className,
}: AuthNavigationTabsProps) {
  const tabs = [
    {
      id: "login" as const,
      label: "Sign In",
      mobileLabel: "Sign In",
      href: "/login",
      icon: <Lock className="w-4 h-4 shrink-0" />,
    },
    {
      id: "register" as const,
      label: "User Register",
      mobileLabel: "User",
      href: "/register",
      icon: <User className="w-4 h-4 shrink-0" />,
    },
    {
      id: "host-register" as const,
      label: "Host Register",
      mobileLabel: "Host",
      href: "/host/register",
      icon: <Building2 className="w-4 h-4 shrink-0" />,
    },
  ];

  return (
    <div
      className={cn(
        "w-full bg-[#fbf9f5] border border-[rgba(126,93,47,0.2)] p-1.5 rounded-2xl flex items-center shadow-sm relative overflow-hidden",
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <Link
            key={tab.id}
            href={tab.href}
            className={cn(
              "flex-1 py-3 text-center rounded-xl font-heading font-black text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 select-none",
              isActive
                ? "btn-racing-red text-white shadow-[0_4px_14px_rgba(141,99,43,0.3)]"
                : "text-[#6e6255] hover:text-[#1a1510] hover:bg-white"
            )}
          >
            {tab.icon}
            <span className="hidden sm:inline">{tab.label}</span>
            <span className="inline sm:hidden">{tab.mobileLabel}</span>
          </Link>
        );
      })}
    </div>
  );
}
