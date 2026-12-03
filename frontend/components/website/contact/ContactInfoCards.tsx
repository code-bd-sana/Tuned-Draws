import React from "react";
import Link from "next/link";
import { CONTACT_INFO_ITEMS } from "../../../data/contact/contact-info.data";
import { SOCIAL_LINKS } from "../../../lib/constants";

/**
 * Sidebar contact details stack including support schedule, FAQ promo,
 * and WhatsApp / email contact method cards.
 */
export default function ContactInfoCards() {
  // Renders card icon based on type
  const renderIcon = (type: string) => {
    switch (type) {
      case "email":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5 text-text-brand"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
            />
          </svg>
        );
      case "whatsapp":
        return (
          <svg className="w-5 h-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.285-.143-1.685-.832-1.944-.927-.258-.094-.447-.143-.636.143-.189.285-.733.927-.899 1.116-.165.189-.33.214-.615.071-2.034-1.021-3.376-1.815-4.717-4.116-.356-.612.356-.568.955-1.764.107-.214.054-.403-.027-.546-.081-.143-.636-1.534-.871-2.096-.229-.547-.462-.473-.636-.482-.165-.008-.354-.01-.543-.01s-.497.071-.757.356c-.26.285-1.002.979-1.002 2.387 0 1.408 1.025 2.769 1.168 2.96.143.189 2.018 3.081 4.889 4.321 2.871 1.24 2.871.827 3.39.771.519-.057 1.685-.688 1.921-1.354.236-.665.236-1.236.165-1.354-.071-.118-.26-.189-.545-.332z"/>
          </svg>
        );
      case "address":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5 text-text-brand"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
            />
          </svg>
        );
      case "time":
      default:
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5 text-text-brand"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
        );
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      
      {/* Quick Contact Info Cards */}
      {CONTACT_INFO_ITEMS.map((item) => (
        <div
          key={item.id}
          className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#211C18]/80 p-5 shadow-xl backdrop-blur-md transition-all duration-200 hover:border-[#D4A863]/40 hover:shadow-[0_8px_25px_rgba(212,168,99,0.15)]"
        >
          <div className="flex items-center gap-4 min-w-0">
            {/* Rounded Icon Circle */}
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 group-hover:border-[#D4A863]/40 transition-colors">
              {renderIcon(item.type)}
            </div>
            
            {/* Card Body */}
            <div className="flex flex-col min-w-0">
              <span className="font-heading font-black text-xs uppercase tracking-wider text-white">
                {item.title}
              </span>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.type === "whatsapp" ? "_blank" : undefined}
                  rel={item.type === "whatsapp" ? "noopener noreferrer" : undefined}
                  className="font-sans text-xs text-[#B6AA9C] hover:text-[#D4A863] truncate mt-0.5 transition-colors"
                >
                  {item.value}
                </a>
              ) : item.lines && item.lines.length > 0 ? (
                <div className="font-sans text-xs text-[#B6AA9C] mt-1 space-y-0.5 leading-relaxed">
                  {item.lines.map((line, idx) => (
                    <p
                      key={line}
                      className={idx === 0 ? "font-semibold text-[#E5DCCD]" : undefined}
                    >
                      {line}
                    </p>
                  ))}
                </div>
              ) : (
                <span className="font-sans text-xs text-[#B6AA9C] truncate mt-0.5">
                  {item.value}
                </span>
              )}
            </div>
          </div>

          {/* Action CTA Button for WhatsApp */}
          {item.type === "whatsapp" && (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-xl bg-[#16a34a] hover:bg-[#15803d] text-white font-heading text-xs font-black uppercase tracking-wider transition-all shrink-0 flex items-center gap-1.5 shadow-sm"
            >
              <span>Chat</span>
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </a>
          )}
        </div>
      ))}

      {/* Direct WhatsApp Callout Banner */}
      <a
        href="https://wa.me/447466347548?text=Hello%20Wedding%20Draws%20Customer%20Service%2C%20I%20have%20an%20inquiry"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-callout-banner rounded-2xl border-2 border-[#16a34a]/30 bg-[#edf7ee] p-5 flex items-center justify-between gap-4 group hover:border-[#16a34a] hover:shadow-md transition-all duration-300 shadow-sm"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-[#16a34a] text-white flex items-center justify-center shrink-0 shadow-sm">
            <svg className="w-6 h-6 fill-current text-white" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.285-.143-1.685-.832-1.944-.927-.258-.094-.447-.143-.636.143-.189.285-.733.927-.899 1.116-.165.189-.33.214-.615.071-2.034-1.021-3.376-1.815-4.717-4.116-.356-.612.356-.568.955-1.764.107-.214.054-.403-.027-.546-.081-.143-.636-1.534-.871-2.096-.229-.547-.462-.473-.636-.482-.165-.008-.354-.01-.543-.01s-.497.071-.757.356c-.26.285-1.002.979-1.002 2.387 0 1.408 1.025 2.769 1.168 2.96.143.189 2.018 3.081 4.889 4.321 2.871 1.24 2.871.827 3.39.771.519-.057 1.685-.688 1.921-1.354.236-.665.236-1.236.165-1.354-.071-.118-.26-.189-.545-.332z" />
            </svg>
          </div>
          <div className="min-w-0">
            <h4 className="font-heading font-black text-sm uppercase tracking-wider text-[#14532d] group-hover:text-[#16a34a] transition-colors truncate">
              Chat on WhatsApp
            </h4>
            <p className="font-sans text-xs text-[#27673c] font-medium mt-0.5">
              Instant access to Wedding Draws team (07466 347548)
            </p>
          </div>
        </div>
        <span className="px-4 py-2 rounded-xl bg-[#16a34a] hover:bg-[#15803d] text-white font-heading text-xs font-black uppercase tracking-wider shadow-sm flex items-center gap-1.5 shrink-0 group-hover:scale-105 transition-all">
          <span>Open</span>
          <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
        </span>
      </a>

      {/* FAQ Promo Card */}
      <div className="flex flex-col items-start rounded-2xl border border-white/10 bg-[#211C18]/80 p-6 shadow-xl transition-all duration-300 hover:border-[#D4A863]/40">
        <h4 className="font-heading font-black text-xs uppercase tracking-wider text-white mb-2">
          Looking for quick answers?
        </h4>
        <p className="font-sans text-xs sm:text-[13px] text-[#B6AA9C] leading-relaxed mb-4">
          Our FAQ covers ticket draws, random number generation, postal entries, instant wins, and host subscriptions.
        </p>
        <Link
          href="/pricing#faq"
          className="font-heading text-xs font-black uppercase tracking-wider text-[#D4A863] hover:underline flex items-center gap-1.5 group"
        >
          <span>Visit our Knowledge Base</span>
          <span className="transition-transform duration-200 group-hover:translate-x-1">&#8594;</span>
        </Link>
      </div>

      {/* Support Hours Card */}
      <div className="flex flex-col rounded-2xl border border-white/10 bg-[#211C18]/80 p-6 shadow-xl">
        <h4 className="font-heading font-black text-xs uppercase tracking-wider text-white mb-4">
          Concierge Support Hours
        </h4>
        <div className="flex flex-col font-sans text-xs md:text-sm">
          {/* Mon-Fri */}
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-[#B6AA9C]">Monday – Friday</span>
            <span className="font-heading font-bold text-xs uppercase text-white">9:00am – 6:00pm GMT</span>
          </div>
          {/* Sat */}
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-[#B6AA9C]">Saturday</span>
            <span className="font-heading font-bold text-xs uppercase text-white">10:00am – 2:00pm GMT</span>
          </div>
          {/* Sun */}
          <div className="flex justify-between py-2">
            <span className="text-[#B6AA9C]">Sunday</span>
            <span className="font-heading font-bold text-xs uppercase text-[#D4A863]">Closed</span>
          </div>
        </div>
      </div>

      {/* Official Social Channels Card */}
      <div className="flex flex-col rounded-2xl border border-white/10 bg-[#211C18]/80 p-6 shadow-xl">
        <h4 className="font-heading font-black text-xs uppercase tracking-wider text-white mb-2">
          Connect With Us
        </h4>
        <p className="font-sans text-xs sm:text-[13px] text-[#B6AA9C] leading-relaxed mb-4">
          Follow official channels for live draw streams, prize previews, and winner reveals.
        </p>
        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.platform}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-heading text-xs font-black uppercase hover:border-[#D4A863]/40 hover:bg-[#D4A863]/10 hover:shadow-[0_0_15px_rgba(212,168,99,0.2)] transition-all"
            >
              {link.platform.toLowerCase() === 'facebook' ? (
                <svg className="w-4 h-4 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-[#E4405F]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01" />
                </svg>
              )}
              <span>{link.platform}</span>
            </a>
          ))}
        </div>
      </div>

    </div>
  );
}
