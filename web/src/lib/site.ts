/* Site-wide settings. Set the NEXT_PUBLIC_ values at build time. */

export type Office = { city: string; street?: string; locality?: string; postalCode?: string };

/** The office's address as lines ("Villa 18, ...", "Vengadamangalam, Chennai 600127"). */
export function officeLines(office: Office): string[] {
  if (!office.street) return [];
  const place = [office.locality, [office.city, office.postalCode].filter(Boolean).join(" ")].filter(Boolean).join(", ");
  return [office.street, place];
}

/** A Google Maps search for the office's full address. */
export function officeMapUrl(office: Office): string {
  const q = [...officeLines(office), "Tamil Nadu", "India"].join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export const SITE = {
  name: "True North IT Consulting",
  short: "True North",
  origin: (process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://truenorthitc.com").replace(/\/$/, ""),
  email: "support@truenorthitc.com",
  phone: "+91 95665 56056",
  phoneHref: "tel:+919566556056",
  whatsapp: "https://wa.me/919566556056",
  linkedin: "https://www.linkedin.com/company/truenorth-it",
  office: "Tirunelveli, Chennai and Coimbatore, Tamil Nadu",
  /* Each office, with its full address where the team has given one (the
     Contact page shows it with a directions link; the footer shows cities). */
  offices: [
    { city: "Tirunelveli" },
    {
      city: "Chennai",
      street: "Villa 18, Casa Grande Urbano Phase 2",
      locality: "Vengadamangalam",
      postalCode: "600127",
    },
    {
      city: "Coimbatore",
      street: "A407, Parsns Keystone",
      locality: "GV Residency",
      postalCode: "641015",
    },
  ] as Office[],
  /* The existing contact API (backend/routes/contact.js) on Vercel. It
     allows requests from truenorthitc.com; elsewhere the form falls back to
     a prefilled email so no enquiry is lost. */
  contactApi: (process.env.NEXT_PUBLIC_CONTACT_API || "https://truenorthwebsite.vercel.app/api/contact").replace(/\/$/, ""),
  /* GRIT's own website. Paste the address here (or set NEXT_PUBLIC_GRIT_URL)
     once it is hosted; every "Visit the GRIT website" link on this site uses
     it. While it is empty those links are hidden and GRIT links go to /grit/. */
  gritUrl: process.env.NEXT_PUBLIC_GRIT_URL || "",
};
