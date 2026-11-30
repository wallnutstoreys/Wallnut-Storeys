export interface Project {
    slug: string;
    title: string;
    category: string;
    location: string;
    image: string;
    description: string;
    year: string;
    client: string;
    area: string;
    images?: string[];
}

export const residentialProjects: Project[] = [
    {
        slug: "ghar-0002",
        title: "Ghar 0002 : Japandi Minimalism",
        category: "Residential",
        location: "Gurugram",
        image: "/Ghar/Ghar 0002 Japandi Minimalism.jpg",
        description: "A serene blend of Japanese minimalism and Scandinavian functionality. This Japandi-inspired home focuses on clean lines, natural warmth, and a clutter-free aesthetic that promotes peace and mindfulness.",
        year: "2024",
        client: "Private Client",
        area: "1826 Sq.ft",
        images: ["/Ghar/Ghar 0002 Japandi Minimalism.jpg"]
    },
    {
        slug: "ghar-a1-702",
        title: "Ghar A1 702 : Modern Contemporary Home",
        category: "Residential",
        location: "Delhi NCR",
        image: "/Ghar/Ghar A1 702 Modern Contemporary Home.jpg",
        description: "A bold statement in modern living. This contemporary residence features expansive spaces, sleek finishes, and sophisticated lighting design that highlights the home's architectural excellence.",
        year: "2023",
        client: "Private Client",
        area: "1950 Sq.ft",
        images: ["/Ghar/Ghar A1 702 Modern Contemporary Home.jpg"]
    },
    {
        slug: "ghar-e-1604",
        title: "Ghar E 1604 : Neoclassical Abode",
        category: "Residential",
        location: "Delhi NCR",
        image: "/Ghar/Ghar E1604 Neoclassical abobe.jpg",
        description: "A timeless expression of luxury and grandeur. This Neoclassical abode harmonizes classic proportions with modern amenities, featuring ornate detailing and a palette of rich, layered materials.",
        year: "2023",
        client: "Private Client",
        area: "2210 Sq.ft",
        images: ["/Ghar/Ghar E1604 Neoclassical abobe.jpg"]
    }
];

export const commercialProjects: Project[] = [
    {
        slug: "daftar-01",
        title: "Daftar 01 : Highway Hospitality",
        category: "Commercial Office",
        location: "Rohtak",
        image: "/Daftar/Daftar 01 Highway Hospitality.jpg",
        description: "A large-scale hospitality project designed for comfort and efficiency. This highway landmark features robust architecture and fluid interiors that cater to transient travelers and long-stay guests alike.",
        year: "2023",
        client: "Private Client",
        area: "16000 Sq.ft",
        images: ["/Daftar/Daftar 01 Highway Hospitality.jpg"]
    },
    {
        slug: "daftar-02",
        title: "Daftar 02 : Gymnasium",
        category: "Commercial Office",
        location: "Hoshiarpur",
        image: "/Daftar/Daftar 02 Gymnasium.jpg",
        description: "A high-energy fitness destination. This gymnasium combines industrial aesthetics with ergonomic layout, ensuring a motivating environment that balances state-of-the-art equipment with ample open-floor movement.",
        year: "2024",
        client: "Private Client",
        area: "5700 Sq.ft",
        images: ["/Daftar/Daftar 02 Gymnasium.jpg"]
    },
    {
        slug: "daftar-03",
        title: "Daftar 03 : Printing Place",
        category: "Commercial Office",
        location: "Delhi NCR",
        image: "/Daftar/Daftar 03 Printing Place.jpg",
        description: "A compact, highly functional production space. We optimized every square inch to accommodate industrial printing machinery while maintaining a clean, professional client-facing front.",
        year: "2023",
        client: "Private Client",
        area: "900 Sq.ft",
        images: ["/Daftar/Daftar 03 Printing Place.jpg"]
    }
];

export const allProjects = [...residentialProjects, ...commercialProjects];
