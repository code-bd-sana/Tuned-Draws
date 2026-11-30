import React from "react";
import type { Metadata } from "next";
import WebsiteNavbar from "../../components/website/layout/WebsiteNavbar";
import WebsiteFooter from "../../components/website/layout/WebsiteFooter";
import PrivacyContent from "../../components/website/legal/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy | Wedding Draws",
  description:
    "Learn how Wedding Draws collects, processes, protects, and respects your personal data under UK GDPR and data protection laws.",
};

export default function PrivacyPage() {
  return (
    <>
      <WebsiteNavbar />
      <main className="wedding-page min-h-screen bg-white text-[#1a1510]">
        <PrivacyContent />
      </main>
      <WebsiteFooter />
    </>
  );
}
