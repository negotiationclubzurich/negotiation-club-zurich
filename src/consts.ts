export const LOGO_PATH = "/crests/laurel.svg";

export const SITE = {
  name: "Negotiation Club Zurich",
  url: "https://negotiationclubzurich.ch",
  logo: `https://negotiationclubzurich.ch${LOGO_PATH}`,
  themeColor: "#08274b",
  googleSiteVerification: "5R4KOsqJTBlId9h5zFzoo8ND9vYx8_zgcZgYb7NBeJQ",
} as const;

export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mjygnaog";

export const UNIVERSITY_LINK = { href: "/universities/", label: "Universities" } as const;
export const COMPANY_LINK = { href: "/companies/", label: "Companies" } as const;
export const EVENTS_LINK = { href: "/events/", label: "Events" } as const;
export const ABOUT_LINK = { href: "/about/", label: "About" } as const;
export const WORKSHOPS_LINK = { href: "/workshops/", label: "Workshops" } as const;

/** Main navigation. The logo links home, so Home is left out to keep one row. */
export const NAV_LINKS = [
  EVENTS_LINK,
  ABOUT_LINK,
  UNIVERSITY_LINK,
  COMPANY_LINK,
  WORKSHOPS_LINK,
] as const;

/** Primary call to action in the header. */
export const JOIN_LINK = { href: "/join/", label: "Join the club" } as const;
export const CONTACT_LINK = { href: "/contact/", label: "Contact" } as const;
export const PRIVACY_LINK = { href: "/privacy/", label: "Privacy" } as const;
export const LEGAL_LINK = { href: "/legal-notice/", label: "Legal notice" } as const;

export const CONTACT_SUBJECTS = [
  "University partnership",
  "Corporate partnership",
  "Negotiation workshops",
  "Other enquiry",
] as const;

export type ContactSubject = (typeof CONTACT_SUBJECTS)[number];

/** Link to the contact page with the subject dropdown preselected. */
export const contactHref = (subject?: ContactSubject) =>
  subject ? `${CONTACT_LINK.href}?subject=${encodeURIComponent(subject)}` : CONTACT_LINK.href;

/** Shared schema.org reference to the organisation. */
export const ORGANIZATION = {
  "@type": "Organization",
  name: SITE.name,
  url: `${SITE.url}/`,
  areaServed: { "@type": "City", name: "Zurich" },
} as const;
