import { ContactInfoCardItem } from "../../types/contact.types";
import {
  COMPANY_ADDRESS,
  COMPANY_ADDRESS_SINGLE_LINE,
  COMPANY_LEGAL_NAME,
  COMPANY_NUMBER,
  CONTACT_EMAIL,
} from "../../lib/constants";

export const CONTACT_INFO_ITEMS: ContactInfoCardItem[] = [
  {
    id: "email",
    title: "Email Support",
    description: "Get in touch via official email.",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    type: "email",
  },
  {
    id: "address",
    title: "Registered Office & Address",
    description: `${COMPANY_LEGAL_NAME} · Company No. ${COMPANY_NUMBER}`,
    value: COMPANY_ADDRESS_SINGLE_LINE,
    lines: [
      `${COMPANY_LEGAL_NAME} · Company No. ${COMPANY_NUMBER}`,
      `${COMPANY_ADDRESS.line1}, ${COMPANY_ADDRESS.line2}`,
      `${COMPANY_ADDRESS.city}, ${COMPANY_ADDRESS.postcode}`,
      COMPANY_ADDRESS.country,
    ],
    type: "address",
  },
  {
    id: "whatsapp",
    title: "Wedding Support",
    description: "Chat directly with Wedding Draws Support on WhatsApp.",
    value: "07466 347548",
    href: "https://wa.me/447466347548?text=Hello%20Wedding%20Draws%20Customer%20Service%2C%20I%20have%20an%20inquiry",
    type: "whatsapp",
  },
  {
    id: "time",
    title: "Response Time",
    description: "Average turnaround time.",
    value: "Within 24 hours",
    type: "time",
  },
];
