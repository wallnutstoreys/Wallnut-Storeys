export type ProjectSection = "ghar" | "daftar";

export interface Project {
    /** SEO-friendly URL slug, e.g. /ghar/japandi-minimalism-gurugram */
    slug: string;
    /** Old slugs that should permanently redirect here */
    legacySlugs?: string[];
    section: ProjectSection;
    code: string;
    name: string;
    title: string;
    category: string;
    style?: string;
    location: string;
    image: string;
    imageAlt: string;
    /** One-line summary for meta descriptions and cards (≤160 chars) */
    summary: string;
    description: string;
    year: string;
    client: string;
    area: string;
    images: string[];
}

const IMG = "/images/projects";

export const residentialProjects: Project[] = [
    {
        slug: "japandi-minimalism-gurugram",
        legacySlugs: ["ghar-0002"],
        section: "ghar",
        code: "Ghar 0002",
        name: "Japandi Minimalism",
        title: "Ghar 0002 : Japandi Minimalism",
        category: "Residential Interior",
        style: "Japandi",
        location: "Gurugram",
        image: `${IMG}/ghar-0002-japandi-minimalism-gurugram.jpg`,
        imageAlt: "Japandi style living room with natural wood, soft neutrals and minimalist furniture in a Gurugram home",
        summary: "A 1,826 sq ft Japandi home in Gurugram with clean lines, natural wood and calm, clutter-free living spaces.",
        description:
            "A serene blend of Japanese minimalism and Scandinavian functionality. This Japandi-inspired home focuses on clean lines, natural warmth, and a clutter-free aesthetic that promotes peace and mindfulness.",
        year: "2024",
        client: "Private Client",
        area: "1,826 sq ft",
        images: [`${IMG}/ghar-0002-japandi-minimalism-gurugram.jpg`],
    },
    {
        slug: "modern-contemporary-home-delhi-ncr",
        legacySlugs: ["ghar-a1-702"],
        section: "ghar",
        code: "Ghar A1 702",
        name: "Modern Contemporary Home",
        title: "Ghar A1 702 : Modern Contemporary Home",
        category: "Residential Interior",
        style: "Modern Contemporary",
        location: "Delhi NCR",
        image: `${IMG}/ghar-a1-702-modern-contemporary-home.jpg`,
        imageAlt: "Modern contemporary apartment interior with sleek finishes and layered lighting in Delhi NCR",
        summary: "A 1,950 sq ft modern contemporary apartment in Delhi NCR with sleek finishes, open spaces and layered lighting.",
        description:
            "A bold statement in modern living. This contemporary residence features expansive spaces, sleek finishes, and sophisticated lighting design that highlights the home's architectural excellence.",
        year: "2023",
        client: "Private Client",
        area: "1,950 sq ft",
        images: [`${IMG}/ghar-a1-702-modern-contemporary-home.jpg`],
    },
    {
        slug: "neoclassical-home-delhi-ncr",
        legacySlugs: ["ghar-e-1604"],
        section: "ghar",
        code: "Ghar E 1604",
        name: "Neoclassical Abode",
        title: "Ghar E 1604 : Neoclassical Abode",
        category: "Residential Interior",
        style: "Neoclassical",
        location: "Delhi NCR",
        image: `${IMG}/ghar-e1604-neoclassical-home.jpg`,
        imageAlt: "Neoclassical home interior with mouldings, classic proportions and rich layered materials in Delhi NCR",
        summary: "A 2,210 sq ft neoclassical home in Delhi NCR pairing classic proportions and detailing with modern comfort.",
        description:
            "A timeless expression of grandeur. This Neoclassical abode harmonizes classic proportions with modern amenities, featuring ornate detailing and a palette of rich, layered materials.",
        year: "2023",
        client: "Private Client",
        area: "2,210 sq ft",
        images: [`${IMG}/ghar-e1604-neoclassical-home.jpg`],
    },
];

export const commercialProjects: Project[] = [
    {
        slug: "highway-hospitality-rohtak",
        legacySlugs: ["daftar-01"],
        section: "daftar",
        code: "Daftar 01",
        name: "Highway Hospitality",
        title: "Daftar 01 : Highway Hospitality",
        category: "Hospitality",
        location: "Rohtak",
        image: `${IMG}/daftar-01-highway-hospitality-rohtak.jpg`,
        imageAlt: "Highway hospitality building in Rohtak designed by Wallnut Storeys",
        summary: "A 16,000 sq ft highway hospitality project in Rohtak designed for comfort, efficiency and easy guest flow.",
        description:
            "A large-scale hospitality project designed for comfort and efficiency. This highway landmark features robust architecture and fluid interiors that cater to transient travelers and long-stay guests alike.",
        year: "2023",
        client: "Private Client",
        area: "16,000 sq ft",
        images: [`${IMG}/daftar-01-highway-hospitality-rohtak.jpg`],
    },
    {
        slug: "gymnasium-interior-hoshiarpur",
        legacySlugs: ["daftar-02"],
        section: "daftar",
        code: "Daftar 02",
        name: "Gymnasium",
        title: "Daftar 02 : Gymnasium",
        category: "Fitness & Wellness",
        location: "Hoshiarpur",
        image: `${IMG}/daftar-02-gymnasium-interior-hoshiarpur.jpg`,
        imageAlt: "Industrial style gymnasium interior with open training floor in Hoshiarpur",
        summary: "A 5,700 sq ft gymnasium in Hoshiarpur combining industrial design with an ergonomic, open training floor.",
        description:
            "A high-energy fitness destination. This gymnasium combines industrial aesthetics with ergonomic layout, ensuring a motivating environment that balances state-of-the-art equipment with ample open-floor movement.",
        year: "2024",
        client: "Private Client",
        area: "5,700 sq ft",
        images: [`${IMG}/daftar-02-gymnasium-interior-hoshiarpur.jpg`],
    },
    {
        slug: "printing-studio-interior-delhi-ncr",
        legacySlugs: ["daftar-03"],
        section: "daftar",
        code: "Daftar 03",
        name: "Printing Place",
        title: "Daftar 03 : Printing Place",
        category: "Commercial & Production",
        location: "Delhi NCR",
        image: `${IMG}/daftar-03-printing-studio-interior.jpg`,
        imageAlt: "Compact printing studio interior with production area and client-facing front in Delhi NCR",
        summary: "A compact 900 sq ft printing studio in Delhi NCR planned for heavy machinery and a clean client-facing front.",
        description:
            "A compact, highly functional production space. We optimized every square inch to accommodate industrial printing machinery while maintaining a clean, professional client-facing front.",
        year: "2023",
        client: "Private Client",
        area: "900 sq ft",
        images: [`${IMG}/daftar-03-printing-studio-interior.jpg`],
    },
];

export const allProjects = [...residentialProjects, ...commercialProjects];

export function projectHref(p: Project) {
    return `/${p.section}/${p.slug}`;
}

export function getProject(section: ProjectSection, slug: string) {
    return allProjects.find((p) => p.section === section && p.slug === slug);
}

/** Finds a project by any current or legacy slug (used for redirects from /project/[slug]). */
export function findProjectByAnySlug(slug: string) {
    return allProjects.find((p) => p.slug === slug || p.legacySlugs?.includes(slug));
}
