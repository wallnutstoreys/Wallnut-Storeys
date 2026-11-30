import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, residentialProjects, projectHref } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
import ProjectDetail from "@/components/ProjectDetail";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return residentialProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const project = getProject("ghar", slug);
    if (!project) return {};
    return pageMetadata({
        title: `${project.name} Interior Design, ${project.location} | ${project.code}`,
        description: project.summary,
        path: projectHref(project),
        image: project.image,
        imageAlt: project.imageAlt,
    });
}

export default async function GharProjectPage({ params }: Props) {
    const { slug } = await params;
    const project = getProject("ghar", slug);
    if (!project) notFound();
    return <ProjectDetail project={project} />;
}
