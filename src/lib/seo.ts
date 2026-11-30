import type { Metadata } from "next";
import { site, serviceAreas, absoluteUrl } from "./site";
import type { Project } from "@/data/projects";
import type { FAQ, Service } from "@/data/services";

const DEFAULT_OG = "/images/og-default.jpg";

/** Builds consistent per-page metadata: title, description, canonical, Open Graph and Twitter. */
export function pageMetadata({
    title,
    description,
    path,
    image = DEFAULT_OG,
    imageAlt,
    absoluteTitle = false,
    noIndex = false,
}: {
    title: string;
    description: string;
    path: string;
    image?: string;
    imageAlt?: string;
    absoluteTitle?: boolean;
    noIndex?: boolean;
}): Metadata {
    const ogTitle = absoluteTitle ? title : `${title} | ${site.name}`;
    return {
        title: absoluteTitle ? { absolute: title } : title,
        description,
        alternates: { canonical: path },
        openGraph: {
            type: "website",
            locale: "en_IN",
            siteName: site.name,
            url: path,
            title: ogTitle,
            description,
            images: [{ url: image, alt: imageAlt ?? ogTitle }],
        },
        twitter: {
            card: "summary_large_image",
            title: ogTitle,
            description,
            images: [image],
        },
        robots: noIndex ? { index: false, follow: true } : undefined,
    };
}

/* ---------------- JSON-LD builders ---------------- */

const ORG_ID = `${site.url}/#organization`;

/**
 * Service-area business (no public street address, home visits only).
 * Only locality/region/country are published, matching the Google Business Profile setup.
 */
export function organizationJsonLd() {
    const sameAs = Object.values(site.social).filter(Boolean);
    return {
        "@context": "https://schema.org",
        "@type": ["InteriorDesigner", "HomeAndConstructionBusiness"],
        "@id": ORG_ID,
        name: site.name,
        legalName: site.legalName,
        slogan: site.tagline,
        description: site.description,
        url: site.url,
        logo: absoluteUrl("/icon-512.png"),
        image: absoluteUrl("/images/og-default.jpg"),
        email: site.email,
        ...(site.phone ? { telephone: site.phone } : {}),
        address: {
            "@type": "PostalAddress",
            addressLocality: site.baseCity,
            addressRegion: site.region,
            addressCountry: site.country,
        },
        areaServed: serviceAreas.map((c) => ({
            "@type": "City",
            name: c.name,
            containedInPlace: { "@type": "State", name: c.region },
        })),
        openingHoursSpecification: [
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: site.hours.days.map((d) => `https://schema.org/${d}`),
                opens: site.hours.opens,
                closes: site.hours.closes,
            },
        ],
        knowsAbout: [
            "Interior design",
            "Turnkey interiors",
            "Architecture",
            "Home renovation",
            "Modular kitchens",
            "Commercial interiors",
            "Japandi interior design",
            "Neoclassical interior design",
            "Modern contemporary interior design",
        ],
        sameAs,
    };
}

export function websiteJsonLd() {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "en-IN",
        publisher: { "@id": ORG_ID },
    };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: absoluteUrl(item.path),
        })),
    };
}

export function faqJsonLd(faqs: FAQ[]) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
    };
}

export function serviceJsonLd(service: Service) {
    return {
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.name,
        serviceType: service.name,
        description: service.metaDescription,
        url: absoluteUrl(`/services/${service.slug}`),
        provider: { "@id": ORG_ID },
        areaServed: serviceAreas.map((c) => ({ "@type": "City", name: c.name })),
    };
}

export function projectJsonLd(project: Project, path: string) {
    return {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.title,
        headline: `${project.name}, ${project.location}`,
        description: project.description,
        url: absoluteUrl(path),
        image: project.images.map((i) => absoluteUrl(i)),
        dateCreated: project.year,
        genre: project.category,
        ...(project.style ? { keywords: `${project.style} interior design, ${project.location}` } : {}),
        locationCreated: { "@type": "Place", name: project.location },
        creator: { "@id": ORG_ID },
    };
}

export function itemListJsonLd(name: string, items: { name: string; path: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name,
        itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            url: absoluteUrl(item.path),
        })),
    };
}
