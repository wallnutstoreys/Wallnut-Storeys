import { notFound, permanentRedirect } from "next/navigation";
import { allProjects, findProjectByAnySlug, projectHref } from "@/data/projects";

/**
 * Legacy URL: /project/[slug] → /ghar/[slug] or /daftar/[slug] (308 permanent).
 * Keeps old links and any indexed URLs working.
 */
export function generateStaticParams() {
    return allProjects.flatMap((p) => [p.slug, ...(p.legacySlugs ?? [])]).map((slug) => ({ slug }));
}

export default async function LegacyProjectRedirect({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = findProjectByAnySlug(slug);
    if (!project) notFound();
    permanentRedirect(projectHref(project));
}
