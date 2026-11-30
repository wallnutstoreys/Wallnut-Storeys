import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, commercialProjects, projectHref } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
import ProjectDetail from "@/components/ProjectDetail";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return commercialProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const project = getProject("daftar", slug);
    if (!project) return {};
    return pageMetadata({
        title: `${project.name} Interior Design, ${project.location} | ${project.code}`,
        description: project.summary,
        path: projectHref(project),
        image: project.image,
        imageAlt: project.imageAlt,
    });
}

export default async function DaftarProjectPage({ params }: Props) {
    const { slug } = await params;
    const project = getProject("daftar", slug);
    if (!project) notFound();
    return <ProjectDetail project={project} />;
}
