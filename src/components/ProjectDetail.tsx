import Image from "next/image";
import Link from "next/link";
import { MapPin, Calendar, User, Maximize, ArrowLeft } from "lucide-react";
import type { Project } from "@/data/projects";
import { allProjects, projectHref } from "@/data/projects";
import { breadcrumbJsonLd, projectJsonLd } from "@/lib/seo";
import JsonLd from "./JsonLd";
import Header from "./Header";
import Footer from "./Footer";
import CTA from "./CTA";
import ProjectGrid from "./ProjectGrid";
import ProjectGallery from "./ProjectGallery";

const SECTION = {
    ghar: { name: "Ghar", path: "/ghar", label: "Residential", service: { name: "Turnkey Interiors", href: "/services/turnkey-interiors" } },
    daftar: { name: "Daftar", path: "/daftar", label: "Commercial", service: { name: "Architecture & Commercial Interiors", href: "/services/architecture" } },
} as const;

export default function ProjectDetail({ project }: { project: Project }) {
    const section = SECTION[project.section];
    const path = projectHref(project);
    const related = allProjects.filter((p) => p.section === project.section && p.slug !== project.slug).slice(0, 3);

    return (
        <>
            <JsonLd
                data={[
                    projectJsonLd(project, path),
                    breadcrumbJsonLd([
                        { name: "Home", path: "/" },
                        { name: section.name, path: section.path },
                        { name: project.title, path },
                    ]),
                ]}
            />
            <Header />
            <main className="min-h-screen bg-dark">
                <section className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden">
                    <Image src={project.image} alt={project.imageAlt} fill sizes="100vw" className="object-cover" priority />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/30 to-transparent" />

                    <div className="absolute inset-0 container mx-auto px-6 lg:px-12 flex flex-col justify-end pb-12 md:pb-24">
                        <nav aria-label="Breadcrumb" className="mb-6">
                            <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-white/60">
                                <li><Link href="/" className="hover:text-gold">Home</Link></li>
                                <li aria-hidden="true">/</li>
                                <li><Link href={section.path} className="hover:text-gold">{section.name}</Link></li>
                                <li aria-hidden="true">/</li>
                                <li aria-current="page" className="text-gold">{project.code}</li>
                            </ol>
                        </nav>
                        <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4">
                            {project.category}{project.style ? ` · ${project.style}` : ""} · {project.location}
                        </p>
                        <h1 className="text-4xl md:text-7xl lg:text-8xl font-sans font-bold text-white leading-tight max-w-5xl">{project.title}</h1>
                    </div>
                </section>

                <section className="py-20 bg-dark relative z-10">
                    <div className="container mx-auto px-6 lg:px-12">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
                            <div className="lg:col-span-7">
                                <h2 className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-8">About the Project</h2>
                                <p className="text-white/80 text-xl md:text-2xl font-light leading-relaxed">{project.description}</p>
                                <p className="mt-8 text-white/60 leading-relaxed">
                                    Planning something similar? See how our{" "}
                                    <Link href={section.service.href} className="text-gold underline underline-offset-4">{section.service.name}</Link>{" "}
                                    service works, or browse more <Link href={section.path} className="text-gold underline underline-offset-4">{section.label.toLowerCase()} projects</Link>.
                                </p>
                            </div>

                            <div className="lg:col-span-5">
                                <dl className="grid grid-cols-2 gap-y-12 gap-x-8 p-10 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm">
                                    {[
                                        { icon: MapPin, label: "Location", value: project.location },
                                        { icon: Calendar, label: "Year", value: project.year },
                                        { icon: User, label: "Client", value: project.client },
                                        { icon: Maximize, label: "Area", value: project.area },
                                    ].map(({ icon: Icon, label, value }) => (
                                        <div key={label} className="space-y-2">
                                            <dt className="flex items-center gap-3 text-gold">
                                                <Icon size={18} aria-hidden="true" />
                                                <span className="text-xs uppercase tracking-widest font-bold">{label}</span>
                                            </dt>
                                            <dd className="text-white text-lg">{value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        </div>
                    </div>
                </section>

                {project.images.length > 1 && <ProjectGallery images={project.images} title={project.title} />}

                {related.length > 0 && (
                    <ProjectGrid label={`More ${section.label} Projects`} title={`More from ${section.name}`} projects={related} dark />
                )}

                <div className="bg-dark pb-16 container mx-auto px-6 lg:px-12">
                    <Link href={section.path} className="inline-flex items-center gap-2 text-white/70 hover:text-gold text-sm uppercase tracking-widest font-bold">
                        <ArrowLeft size={16} aria-hidden="true" /> All {section.name} projects
                    </Link>
                </div>

                <CTA />
            </main>
            <Footer />
        </>
    );
}
