"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "../../../lib/utils";

const SECTIONS = [
  { id: "introduction", title: "1. Introduction & Controller" },
  { id: "data-we-collect", title: "2. The Data We Collect" },
  { id: "prize-draws-data", title: "3. Prize Draws & Competitions" },
  { id: "marketing-choices", title: "4. Marketing & Opting Out" },
  { id: "cookies-analytics", title: "5. Cookies & Analytics" },
  { id: "disclosure", title: "6. Disclosure of Your Data" },
  { id: "international-transfers", title: "7. International Transfers" },
  { id: "security-retention", title: "8. Data Security & Retention" },
  { id: "your-legal-rights", title: "9. Your Legal Rights (UK GDPR)" },
  { id: "lawful-bases", title: "10. Lawful Bases for Processing" },
];

export default function PrivacyContent() {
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
    <div className="privacy-policy w-full overflow-hidden bg-white pt-20 pb-20 text-[#1a1510]">
      
      {/* Top Banner */}
      <div className="relative isolate overflow-hidden border-b border-[rgba(126,93,47,0.15)] py-16 sm:py-20 mb-12 bg-white">
        <Image src="/images/wedding-hero.png" alt="Wedding Draws Competitions" fill priority className="z-0 object-cover object-center opacity-15" />
        <div className="container-custom relative z-10 max-w-6xl mx-auto px-4">
          <div className="flex max-w-2xl flex-col gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(126,93,47,0.25)] bg-[#fbf9f5] px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#8d632b] w-fit shadow-xs">
              <span>🔒 Data Protection &amp; Compliance</span>
            </div>
            <h1 className="font-['Georgia',serif] font-normal text-4xl sm:text-6xl text-[#1a1510] tracking-tight">
              Privacy Policy
            </h1>
            <p className="rounded-2xl border border-[rgba(126,93,47,0.18)] bg-[#fbf9f5] p-4 font-sans text-sm sm:text-base leading-relaxed text-[#6e6255] max-w-2xl shadow-xs">
              Learn how Wedding Draws collects, protects, processes, and respects your personal data under UK GDPR and data protection laws.
            </p>
            <div className="flex items-center gap-4 text-xs font-sans font-medium text-[#6e6255] pt-1">
              <span>Last Updated: 01/04/2026</span>
              <span>•</span>
              <span>Compliant with UK GDPR &amp; DPA 2018</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Sticky Toc + Content */}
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
                  href="/contact"
                  className="w-full btn-racing-red py-2.5 px-4 rounded-xl text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  ✉️ Contact Data Privacy Manager
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Main Text Content */}
          <main className="lg:col-span-8 space-y-12 text-sm leading-relaxed text-[#E5DCCD]">
            
            {/* 1. Introduction & Controller */}
            <section id="introduction" className="bg-[#211C18] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h2 className="font-heading font-bold text-xl text-white border-b border-white/10 pb-3">
                1. Introduction & Data Controller
              </h2>
              <p>
                Welcome to the <strong className="text-white">Wedding Draws</strong> Privacy Policy.
              </p>
              <p>
                Wedding Draws respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, process, and safeguard your personal data when you visit our website (regardless of where you access it from) and outlines your privacy rights under UK GDPR.
              </p>
              <div className="bg-[#302820] border border-white/10 rounded-xl p-5 space-y-2 mt-4">
                <h3 className="font-heading font-bold text-sm text-white">Data Controller & Privacy Contact</h3>
                <p className="text-xs text-white">
                  Legal Entity Name: <strong>Wedding Draws Ltd</strong>
                </p>
                <p className="text-xs text-[#B6AA9C]">
                  Company No: <strong>17521527</strong>
                </p>
                <p className="text-xs text-[#B6AA9C]">
                  Data Privacy Manager: <strong>Platform Compliance Office</strong>
                </p>
                <p className="text-xs text-[#B6AA9C]">
                  Correspondence Address: Synergy House, Lawson Street, North Shields, NE29 6TG, United Kingdom
                </p>
                <p className="text-xs text-[#B6AA9C]">
                  Email: <a href="mailto:info@weddingdraws.com" className="text-[#D4A863] hover:underline">info@weddingdraws.com</a>
                </p>
              </div>
              <p className="text-xs text-[#B6AA9C]">
                Note: This website is not intended for children, and we do not knowingly collect personal data relating to individuals under 18 years of age.
              </p>
            </section>

            {/* 2. The Data We Collect */}
            <section id="data-we-collect" className="bg-[#211C18] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h2 className="font-heading font-bold text-xl text-white border-b border-white/10 pb-3">
                2. The Data We Collect About You
              </h2>
              <p>
                Personal data means any information that can identify an individual. We may collect, use, store, and transfer the following categories of personal data:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#302820] p-4 rounded-xl border border-white/10">
                  <h4 className="font-heading font-bold text-xs text-white uppercase">Identity Data</h4>
                  <p className="text-xs text-[#B6AA9C] mt-1">First name, last name, username (or similar identifier), date of birth.</p>
                </div>
                <div className="bg-[#302820] p-4 rounded-xl border border-white/10">
                  <h4 className="font-heading font-bold text-xs text-white uppercase">Contact Data</h4>
                  <p className="text-xs text-[#B6AA9C] mt-1">Billing address, delivery address, email address, telephone number.</p>
                </div>
                <div className="bg-[#302820] p-4 rounded-xl border border-white/10">
                  <h4 className="font-heading font-bold text-xs text-white uppercase">Financial Data</h4>
                  <p className="text-xs text-[#B6AA9C] mt-1">We do not store full credit card data. Payments are processed by independent PCI-DSS compliant providers (Stripe, Cashflows).</p>
                </div>
                <div className="bg-[#302820] p-4 rounded-xl border border-white/10">
                  <h4 className="font-heading font-bold text-xs text-white uppercase">Technical Data</h4>
                  <p className="text-xs text-[#B6AA9C] mt-1">IP address, login data, browser type/version, time zone, location, platform technology.</p>
                </div>
                <div className="bg-[#302820] p-4 rounded-xl border border-white/10">
                  <h4 className="font-heading font-bold text-xs text-white uppercase">Transaction & Profile Data</h4>
                  <p className="text-xs text-[#B6AA9C] mt-1">Order history, purchased tickets, competition entries, wins claimed, account preferences.</p>
                </div>
                <div className="bg-[#302820] p-4 rounded-xl border border-white/10">
                  <h4 className="font-heading font-bold text-xs text-white uppercase">Marketing & Usage Data</h4>
                  <p className="text-xs text-[#B6AA9C] mt-1">Communication preferences, website interaction metrics, marketing opt-ins.</p>
                </div>
              </div>
            </section>

            {/* 3. Prize Draws & Competitions */}
            <section id="prize-draws-data" className="bg-[#211C18] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h2 className="font-heading font-bold text-xl text-white border-b border-white/10 pb-3">
                3. Prize Draws & Competition Processing
              </h2>
              <p>
                We collect the minimum personal data necessary to allow you to participate in competitions and administer draw entries. If you win a major prize or instant win:
              </p>
              <ul className="list-disc list-inside space-y-2 text-xs text-[#E5DCCD] pl-2">
                <li>We will verify your identity, age (18+), and UK residency before delivering your prize.</li>
                <li>If the prize involves a cash transfer, we verify your nominated UK bank account details.</li>
                <li>Failure to provide required verification data may prevent prize fulfillment in accordance with competition rules.</li>
              </ul>
            </section>

            {/* 4. Marketing Choices */}
            <section id="marketing-choices" className="bg-[#211C18] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h2 className="font-heading font-bold text-xl text-white border-b border-white/10 pb-3">
                4. Marketing & Communication Preferences
              </h2>
              <p>
                You will receive marketing communications from Wedding Draws if you have requested information, purchased tickets, entered a competition, or explicitly subscribed to our newsletter.
              </p>
              <p>
                <strong className="text-white">Opting Out:</strong> You can unsubscribe from marketing communications at any time by clicking the "Unsubscribe" link in any promotional email or contacting us directly at <a href="mailto:info@weddingdraws.com" className="text-[#D4A863] underline">info@weddingdraws.com</a>. Opting out of marketing does not affect essential transaction emails (e.g. ticket purchase receipts or winner notifications).
              </p>
            </section>

            {/* 5. Cookies & Analytics */}
            <section id="cookies-analytics" className="bg-[#211C18] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h2 className="font-heading font-bold text-xl text-white border-b border-white/10 pb-3">
                5. Cookies & Tracking Technologies
              </h2>
              <p>
                We use cookies and analytical tracking technologies to optimize platform security, account verification, and session persistence.
              </p>
              <p>
                For complete details on cookie categories, purposes, and how to manage your browser settings, please visit our dedicated{" "}
                <Link href="/cookie-policy" className="text-[#D4A863] font-semibold underline">
                  Cookie Policy
                </Link>.
              </p>
            </section>

            {/* 6. Disclosure & 7. International */}
            <section id="disclosure" className="bg-[#211C18] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h2 className="font-heading font-bold text-xl text-white border-b border-white/10 pb-3">
                6. Disclosure & International Data Transfers
              </h2>
              <p>
                We may share your personal data with trusted third parties who assist our business operations:
              </p>
              <ul className="list-disc list-inside space-y-1.5 text-xs text-[#B6AA9C] pl-2">
                <li>Payment Processors (Stripe, Cashflows)</li>
                <li>Transactional Email & Notification Services</li>
                <li>Campaign Optimization & Anti-Fraud Security Providers</li>
                <li>Professional Advisers, Auditors, Insurers, and Legal Counsel</li>
                <li>Regulators & Authorities (HMRC, Advertising Standards Authority - ASA)</li>
              </ul>
              <p id="international-transfers" className="pt-3 text-xs text-[#B6AA9C]">
                When third-party providers operate outside the UK, we enforce approved international transfer safeguards (such as UK Standard Contractual Clauses) to ensure your data receives the exact same protection.
              </p>
            </section>

            {/* 8. Data Security & Retention */}
            <section id="security-retention" className="bg-[#211C18] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h2 className="font-heading font-bold text-xl text-white border-b border-white/10 pb-3">
                8. Data Security & Retention
              </h2>
              <p>
                We implement robust technical and organizational security measures (256-bit SSL encryption, restricted administrative access, rate limiting) to prevent unauthorized access or data loss.
              </p>
              <p>
                Personal data is retained only as long as necessary to fulfill the purposes for which it was collected, including legal, accounting, anti-money laundering, or tax requirements.
              </p>
            </section>

            {/* 9. Your Legal Rights */}
            <section id="your-legal-rights" className="bg-[#211C18] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h2 className="font-heading font-bold text-xl text-white border-b border-white/10 pb-3">
                9. Your Legal Rights Under UK GDPR
              </h2>
              <p>Under UK Data Protection law, you have the right to:</p>
              <ul className="list-disc list-inside space-y-2 text-xs text-[#E5DCCD] pl-2">
                <li><strong>Request Access:</strong> Receive a copy of the personal data we hold about you.</li>
                <li><strong>Request Correction:</strong> Have any incomplete or inaccurate data corrected.</li>
                <li><strong>Request Erasure:</strong> Ask us to delete personal data where there is no good reason for us continuing to process it.</li>
                <li><strong>Object to Processing:</strong> Object where we rely on a legitimate interest or direct marketing.</li>
                <li><strong>Request Restriction:</strong> Suspend processing of your personal data under specific scenarios.</li>
                <li><strong>Data Portability:</strong> Request transfer of your data in a structured, machine-readable format.</li>
              </ul>
              <p className="text-xs text-[#B6AA9C] pt-2">
                To exercise any of your rights, contact our Data Privacy Manager at <a href="mailto:info@weddingdraws.com" className="text-[#D4A863] underline">info@weddingdraws.com</a>. We aim to respond within 30 days.
              </p>
            </section>

            {/* 10. Lawful Bases */}
            <section id="lawful-bases" className="bg-[#211C18] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h2 className="font-heading font-bold text-xl text-white border-b border-white/10 pb-3">
                10. Lawful Bases for Processing
              </h2>
              <p>We process your data relying on one or more of the following legal grounds:</p>
              <div className="space-y-3 pt-1">
                <div className="bg-[#302820] p-4 rounded-xl border border-white/10">
                  <h4 className="font-heading font-bold text-xs text-white">1. Performance of Contract</h4>
                  <p className="text-xs text-[#B6AA9C]">Processing necessary to fulfill ticket orders, competition entry contracts, and prize distributions.</p>
                </div>
                <div className="bg-[#302820] p-4 rounded-xl border border-white/10">
                  <h4 className="font-heading font-bold text-xs text-white">2. Legitimate Interests</h4>
                  <p className="text-xs text-[#B6AA9C]">Necessary for our business interests in fraud prevention, network security, and platform improvement.</p>
                </div>
                <div className="bg-[#302820] p-4 rounded-xl border border-white/10">
                  <h4 className="font-heading font-bold text-xs text-white">3. Legal Obligation</h4>
                  <p className="text-xs text-[#B6AA9C]">Compliance with UK tax, anti-money laundering (AML), and Advertising Standards Authority (ASA) obligations.</p>
                </div>
              </div>
            </section>

          </main>

        </div>
      </div>
    </div>
  );
}
