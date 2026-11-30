/**
 * Single source of truth for business details (NAP), used by every page,
 * the footer, structured data (JSON-LD), sitemap and metadata.
 * Keep this identical to the Google Business Profile, Instagram and listings.
 */

export const site = {
    name: "Wallnut Storeys",
    legalName: "Wallnut Storeys",
    tagline: "Designs that Define You",
    url: "https://wallnutstoreys.com",
    description:
        "Wallnut Storeys is an interior design, architecture and turnkey projects studio based in Gurugram, designing homes and workspaces across Delhi NCR, Agra and Chandigarh.",
    email: "wallnutstoreys@gmail.com",

    /**
     * Phone / WhatsApp in international format without spaces, e.g. "+918865054023".
     * Leave empty to hide the call / WhatsApp buttons and keep them out of structured data.
     */
    phone: "" as string,
    whatsapp: "" as string,

    /** We work remotely and visit clients at home. No public street address is shown. */
    baseCity: "Gurugram",
    region: "Haryana",
    country: "IN",

    /** Opening hours (24h). Update days here if they change. */
    hours: {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
        label: "Mon – Sat, 10 AM – 7 PM",
    },

    social: {
        instagram: "https://www.instagram.com/wallnutstoreys/",
        linkedin: "https://www.linkedin.com/company/wallnut-storeys/",
    },

    stats: {
        years: "10+",
        cities: "8+",
        sqft: "1,50,000+",
        projects: "80+",
        warranty: "Up to 10 years",
        qualityChecks: "100+",
    },
} as const;

/** Cities we serve. Shown on the homepage and used as `areaServed` in structured data. */
export const serviceAreas = [
    { name: "Gurugram", region: "Haryana" },
    { name: "Delhi", region: "Delhi" },
    { name: "Noida", region: "Uttar Pradesh" },
    { name: "Ghaziabad", region: "Uttar Pradesh" },
    { name: "Faridabad", region: "Haryana" },
    { name: "Agra", region: "Uttar Pradesh" },
    { name: "Chandigarh", region: "Chandigarh" },
] as const;

export const serviceAreaNames = serviceAreas.map((c) => c.name);

export function whatsappLink(message = "Hi Wallnut Storeys, I'd like to discuss interiors for my space.") {
    if (!site.whatsapp) return null;
    return `https://wa.me/${site.whatsapp.replace(/[^\d]/g, "")}?text=${encodeURIComponent(message)}`;
}

export function absoluteUrl(path = "/") {
    return new URL(path, site.url).toString();
}
