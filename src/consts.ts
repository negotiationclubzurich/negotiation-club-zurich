export const SITE = {
  name: "Negotiation Club Zurich",
  url: "https://negotiationclubzurich.ch",
  logo: "https://negotiationclubzurich.ch/Logo_6.png",
  themeColor: "#1565C0",
  googleSiteVerification: "5R4KOsqJTBlId9h5zFzoo8ND9vYx8_zgcZgYb7NBeJQ",
} as const;

export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mjygnaog";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/universities/", label: "Universities" },
  { href: "/companies/", label: "Companies" },
  { href: "/workshops/", label: "Workshops" },
] as const;

export const CONTACT_LINK = { href: "/contact/", label: "Get in touch" } as const;

export const CONTACT_SUBJECTS = [
  "Becoming a member",
  "Upcoming events",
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
