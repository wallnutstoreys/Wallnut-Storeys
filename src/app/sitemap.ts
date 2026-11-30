import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { allProjects, projectHref } from "@/data/projects";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();

    const staticPages: MetadataRoute.Sitemap = [
        { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
        { url: absoluteUrl("/ghar"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
        { url: absoluteUrl("/daftar"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
        { url: absoluteUrl("/services"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
        { url: absoluteUrl("/about"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
        { url: absoluteUrl("/contact"), lastModified: now, changeFrequency: "yearly", priority: 0.7 },
        { url: absoluteUrl("/privacy-policy"), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
        { url: absoluteUrl("/terms"), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    ];

    const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
        url: absoluteUrl(`/services/${s.slug}`),
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
    }));

    const projectPages: MetadataRoute.Sitemap = allProjects.map((p) => ({
        url: absoluteUrl(projectHref(p)),
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
        images: p.images.map((i) => absoluteUrl(i)),
    }));

    return [...staticPages, ...servicePages, ...projectPages];
}
