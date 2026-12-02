"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "../../lib/utils";

interface TunedDrawsBrandLogoProps {
  className?: string;
  imageClassName?: string;
  subtitle?: string;
  size?: "sm" | "md" | "lg" | "xl";
  href?: string;
  priority?: boolean;
}

export default function TunedDrawsBrandLogo({
  className,
  imageClassName,
  subtitle,
  size = "md",
  href = "/",
  priority = false,
}: TunedDrawsBrandLogoProps) {
  const sizeClasses = {
    sm: "h-[48px] w-[76px]",
    md: "h-[60px] w-[96px] md:h-[64px] md:w-[102px]",
    lg: "h-[100px] w-[160px]",
    xl: "h-[125px] w-[200px]",
  };

  const isCustomSubtitle =
    Boolean(subtitle) &&
    subtitle !== "WEDDING & HONEYMOON COMPETITIONS" &&
    subtitle !== "YOUR WEDDING OUR PLATFORM";

  const content = (
    <div className={cn("inline-flex flex-col items-center select-none", !href && className)}>
      <Image
        src="/final_logo.jpg"
        alt="Wedding Draws"
        width={1254}
        height={1254}
        unoptimized
        priority={priority}
        className={cn("brand-logo-image block object-cover object-[center_45%]", sizeClasses[size], imageClassName)}
      />
      {isCustomSubtitle && (
        <span className="font-heading text-[9px] md:text-[10px] uppercase font-bold tracking-[0.25em] text-[#D4A863] mt-1 pl-1">
          {subtitle}
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className={cn("inline-flex items-center justify-center focus:outline-none shrink-0", className)}>
        {content}
      </Link>
    );
  }

  return content;
}
