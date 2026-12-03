"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "../../../lib/utils";

const SECTIONS = [
  { id: "introduction", title: "1. Introduction & Consent" },
  { id: "what-are-cookies", title: "2. What Are Cookies?" },
  { id: "how-we-use-cookies", title: "3. How We Use Cookies" },
  { id: "types-of-cookies", title: "4. Types of Cookies We Use" },
  { id: "control-preferences", title: "5. Controlling Cookie Preferences" },
];

export default function CookieContent() {
  const [activeSection, setActiveSection] = useState("introduction");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const section of SECTIONS) {
        const element = document.getElementById(section.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="cookie-policy w-full overflow-hidden bg-white pt-20 pb-20 text-[#1a1510]">
      
      {/* Top Banner */}
      <div className="relative isolate overflow-hidden border-b border-[rgba(126,93,47,0.15)] py-16 sm:py-20 mb-12 bg-white">
        <Image src="/images/wedding-hero.png" alt="Wedding Draws Competitions" fill priority className="z-0 object-cover object-center opacity-15" />
        <div className="container-custom relative z-10 max-w-6xl mx-auto px-4">
          <div className="flex max-w-2xl flex-col gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(126,93,47,0.25)] bg-[#fbf9f5] px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#8d632b] w-fit shadow-xs">
              <span>🍪 Cookie Transparency</span>
            </div>
            <h1 className="font-['Georgia',serif] font-normal text-4xl sm:text-6xl text-[#1a1510] tracking-tight">
              Cookie Policy
            </h1>
            <p className="rounded-2xl border border-[rgba(126,93,47,0.18)] bg-[#fbf9f5] p-4 font-sans text-sm sm:text-base leading-relaxed text-[#6e6255] max-w-2xl shadow-xs">
              This policy details what cookies are, how Wedding Draws uses them, the categories of cookies deployed, and how to manage your cookie preferences.
            </p>
            <div className="flex items-center gap-4 text-xs font-sans font-medium text-[#6e6255] pt-1">
              <span>Last Updated: November 2026</span>
              <span>•</span>
              <span>Applies to Domain: weddingdraws.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Toc + Content */}
      <div className="container-custom max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Table of Contents */}
          <aside className="lg:col-span-4 hidden lg:block">
            <div className="sticky top-28 bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] rounded-2xl p-5 space-y-2 shadow-sm">
              <h3 className="font-sans font-bold text-xs text-[#1a1510] uppercase tracking-wider mb-3 px-2">
                Table of Contents
              </h3>
              <nav className="flex flex-col space-y-1">
                {SECTIONS.map((sec) => (
                  <button
                    key={sec.id}
                    onClick={() => scrollTo(sec.id)}
                    className={cn(
                      "text-left px-3 py-2 rounded-xl text-xs font-sans transition-all duration-200 truncate cursor-pointer",
                      activeSection === sec.id
                        ? "bg-white text-[#8d632b] font-bold border-l-2 border-[#8d632b] pl-3 shadow-xs"
                        : "text-[#6e6255] hover:bg-white hover:text-[#1a1510]"
                    )}
                  >
                    {sec.title}
                  </button>
                ))}
              </nav>
              
              <div className="pt-4 border-t border-[rgba(126,93,47,0.15)] mt-4">
                <Link
                  href="/privacy"
                  className="w-full btn-racing-red py-2.5 px-4 rounded-xl text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  🔒 View Privacy Policy
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Main Text Content */}
          <main className="lg:col-span-8 space-y-12 text-sm leading-relaxed text-[#E5DCCD]">
            
            {/* 1. Introduction & Scope */}
            <section id="introduction" className="bg-[#211C18] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h2 className="font-heading font-bold text-xl text-white border-b border-white/10 pb-3">
                1. Introduction & Consent
              </h2>
              <p>
                This Cookie Policy explains what cookies are and how <strong className="text-white">Wedding Draws</strong> uses them. It details the types of cookies we deploy (i.e. the information we collect using cookies and how that information is used) and how to control your cookie preferences.
              </p>
              <p>
                For further information on how we use, store, and keep your personal data secure, please refer to our{" "}
                <Link href="/privacy" className="text-[#D4A863] font-semibold underline">
                  Privacy Policy
                </Link>.
              </p>
              <p>
                You can at any time change or withdraw your consent from the Cookie Declaration on our website. You can also learn more about who we are, how you can contact us, and how we process personal data in our Privacy Policy.
              </p>
              <div className="bg-[#302820] border border-white/10 rounded-xl p-4 mt-2">
                <span className="font-sans text-xs text-white font-semibold block">Consent Domain Scope:</span>
                <span className="font-sans text-xs text-[#B6AA9C]">Your cookie consent applies to the following domain: <strong>weddingdraws.com</strong></span>
              </div>
            </section>

            {/* 2. What Are Cookies */}
            <section id="what-are-cookies" className="bg-[#211C18] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h2 className="font-heading font-bold text-xl text-white border-b border-white/10 pb-3">
                2. What Are Cookies?
              </h2>
              <p>
                Cookies are small text files that are used to store small pieces of information. They are stored on your device when the website is loaded on your browser.
              </p>
              <p>
                These cookies help us make the website function properly, make it more secure, provide a better user experience, and understand how the website performs so we can analyze what works and where improvements are needed.
              </p>
            </section>

            {/* 3. How Do We Use Cookies */}
            <section id="how-we-use-cookies" className="bg-[#211C18] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h2 className="font-heading font-bold text-xl text-white border-b border-white/10 pb-3">
                3. How Do We Use Cookies?
              </h2>
              <p>
                Similar to most online services, our website uses first-party and third-party cookies for several purposes.
              </p>
              <div className="space-y-3 pt-1">
                <div className="bg-[#302820] p-4 rounded-xl border border-white/10">
                  <h4 className="font-heading font-bold text-xs text-white">First-Party Cookies</h4>
                  <p className="text-xs text-[#B6AA9C] mt-1">
                    First-party cookies are mostly necessary for the website to function the right way, and they do not collect any of your personally identifiable data.
                  </p>
                </div>
                <div className="bg-[#302820] p-4 rounded-xl border border-white/10">
                  <h4 className="font-heading font-bold text-xs text-white">Third-Party Cookies</h4>
                  <p className="text-xs text-[#B6AA9C] mt-1">
                    The third-party cookies used on our website are mainly for understanding how the website performs, how you interact with our website, keeping our services secure, providing relevant announcements/promotions, providing a better user experience, and speeding up your future interactions with our site.
                  </p>
                </div>
              </div>
            </section>

            {/* 4. What Types of Cookies Do We Use */}
            <section id="types-of-cookies" className="bg-[#211C18] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h2 className="font-heading font-bold text-xl text-white border-b border-white/10 pb-3">
                4. What Types of Cookies Do We Use?
              </h2>

              <div className="space-y-4 pt-2">
                
                {/* Essential */}
                <div className="bg-[#302820] p-5 rounded-xl border border-white/10 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h4 className="font-heading font-bold text-sm text-white">Essential Cookies</h4>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#211C18] text-[#D4A863] border border-[#D4A863]/30">Strictly Necessary</span>
                  </div>
                  <p className="text-xs text-[#B6AA9C]">
                    Some cookies are essential for you to experience the full functionality of our site. They allow us to maintain user sessions and prevent security threats. They do not collect or store personal information. For example, these cookies allow you to log in to your Wedding Draws account, add tickets to your cart, and check out securely.
                  </p>
                </div>

                {/* Functional */}
                <div className="bg-[#302820] p-5 rounded-xl border border-white/10 space-y-1.5">
                  <h4 className="font-heading font-bold text-sm text-white">Functional Cookies</h4>
                  <p className="text-xs text-[#B6AA9C]">
                    These cookies support non-essential functionalities on our website, such as remembering your preferences or embedding interactive content.
                  </p>
                </div>

                {/* Statistics */}
                <div className="bg-[#302820] p-5 rounded-xl border border-white/10 space-y-1.5">
                  <h4 className="font-heading font-bold text-sm text-white">Statistics Cookies</h4>
                  <p className="text-xs text-[#B6AA9C]">
                    These cookies store information like visitor counts, unique visitors, pages visited, referral sources, etc. This data helps us understand and analyze how well the website performs and where improvements are needed.
                  </p>
                </div>

                {/* Preferences */}
                <div className="bg-[#302820] p-5 rounded-xl border border-white/10 space-y-1.5">
                  <h4 className="font-heading font-bold text-sm text-white">Preferences Cookies</h4>
                  <p className="text-xs text-[#B6AA9C]">
                    These cookies help us store your settings and browsing preferences (such as theme or regional settings) so you enjoy an efficient experience on future visits.
                  </p>
                </div>

              </div>
            </section>

            {/* 5. How Can I Control Cookie Preferences */}
            <section id="control-preferences" className="bg-[#211C18] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h2 className="font-heading font-bold text-xl text-white border-b border-white/10 pb-3">
                5. How Can I Control Cookie Preferences?
              </h2>
              <p>
                Should you decide to change your preferences later through your browsing session, you can clear your cookies in your browser and reload the page. This will display the consent notice again, enabling you to customize your preferences or withdraw your consent entirely.
              </p>
              <p>
                In addition, different web browsers provide different methods to block and delete cookies used by websites. You can change your browser settings to block or delete cookies:
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-[#302820] p-3 rounded-xl border border-white/10 text-center">
                  <span className="font-sans font-bold text-xs text-white block">Google Chrome</span>
                  <span className="text-[10px] text-[#B6AA9C]">Settings &gt; Privacy</span>
                </div>
                <div className="bg-[#302820] p-3 rounded-xl border border-white/10 text-center">
                  <span className="font-sans font-bold text-xs text-white block">Apple Safari</span>
                  <span className="text-[10px] text-[#B6AA9C]">Preferences &gt; Privacy</span>
                </div>
                <div className="bg-[#302820] p-3 rounded-xl border border-white/10 text-center">
                  <span className="font-sans font-bold text-xs text-white block">Mozilla Firefox</span>
                  <span className="text-[10px] text-[#B6AA9C]">Options &gt; Privacy</span>
                </div>
                <div className="bg-[#302820] p-3 rounded-xl border border-white/10 text-center">
                  <span className="font-sans font-bold text-xs text-white block">Microsoft Edge</span>
                  <span className="text-[10px] text-[#B6AA9C]">Settings &gt; Cookies</span>
                </div>
              </div>

              <p className="text-xs text-[#B6AA9C] pt-3">
                For further information on managing your data, please contact Wedding Draws Ltd (Company No. 17521527), Synergy House, Lawson Street, North Shields, NE29 6TG, United Kingdom, or email our team at <a href="mailto:info@weddingdraws.com" className="text-[#D4A863] underline">info@weddingdraws.com</a>.
              </p>
            </section>

          </main>

        </div>
      </div>
    </div>
  );
}
