import { NavLink, SocialLink } from "../types/common.types";

export const BRAND_NAME = "Wedding Draws";
export const COMPANY_LEGAL_NAME = "Wedding Draws Ltd";
export const COMPANY_NUMBER = "17521527";
export const CONTACT_EMAIL = "info@weddingdraws.com";
export const COMPANY_ADDRESS = {
  line1: "Synergy House",
  line2: "Lawson Street",
  city: "North Shields",
  postcode: "NE29 6TG",
  country: "United Kingdom",
} as const;
export const COMPANY_ADDRESS_SINGLE_LINE =
  "Synergy House, Lawson Street, North Shields, NE29 6TG, United Kingdom";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Competitions", href: "/live-raffles" },
  { label: "Winners", href: "/winners" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Verified Hosts", href: "/verified-hosts" },
  { label: "Contact", href: "/contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "Facebook", href: "https://facebook.com", iconName: "facebook" },
  { platform: "Instagram", href: "https://instagram.com", iconName: "instagram" },
];

export const FOOTER_SECTIONS = [
  {
    title: "Competitions",
    links: [
      { label: "All Live Draws", href: "/live-raffles" },
    ],
  },
  {
    title: "For Hosts",
    links: [
      { label: "Start Hosting", href: "/#host-info" },
      { label: "Pricing & Fees", href: "/pricing" },
      { label: "Verified Hosts", href: "/verified-hosts" },
    ],
  },
  {
    title: "Support & Legal",
    links: [
      { label: "FAQ", href: "/#faq" },
      { label: "Contact Support", href: "/contact" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Cookie Policy", href: "/cookie-policy" },
      { label: "Free Entry Method", href: "/terms#free-entry" },
    ],
  },
];
