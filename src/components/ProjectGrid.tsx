"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { projectHref } from "@/data/projects";

interface ProjectGridProps {
    title?: string;
    label?: string;
    description?: string;
    projects: Project[];
    dark?: boolean;
    /** Optional "view all" link shown under the grid */
    viewAll?: { href: string; label: string };
    id?: string;
}

export default function ProjectGrid({ title, label, description, projects, dark = false, viewAll, id }: ProjectGridProps) {
    return (
        <section id={id} className={`py-20 md:py-32 ${dark ? "bg-[#1a2f36]" : "bg-cream"}`}>
            <div className="container mx-auto px-6 lg:px-12">
                {(title || description) && (
                    <div className="flex flex-col lg:flex-row justify-between lg:items-end mb-16 md:mb-20 gap-8">
                        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="max-w-2xl">
                            {label && (
                                <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4 flex items-center gap-4">
                                    <span className="w-12 h-[1px] bg-gold" aria-hidden="true" /> {label}
                                </p>
                            )}
                            {title && (
                                <h2 className={`text-4xl md:text-6xl font-sans font-bold leading-tight ${dark ? "text-white" : "text-teal"}`}>{title}</h2>
                            )}
                        </motion.div>
                        {description && (
                            <motion.p
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className={`max-w-md text-lg ${dark ? "text-white/60" : "text-teal/70"}`}
                            >
                                {description}
                            </motion.p>
                        )}
                    </div>
                )}

                <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <motion.li
                            key={project.slug}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.15 }}
                        >
                            <Link
                                href={projectHref(project)}
                                className="group relative block h-[450px] md:h-[500px] lg:h-[600px] rounded-xl overflow-hidden focus:outline-none focus-visible:ring-4 focus-visible:ring-gold"
                            >
                                <Image
                                    src={project.image}
                                    alt={project.imageAlt}
                                    fill
                                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#1a2f36]/90 via-[#1a2f36]/20 to-transparent" />

                                <div className="absolute inset-0 p-8 pb-10 flex flex-col justify-end">
                                    <p className="text-gold uppercase tracking-widest text-xs font-bold mb-2">{project.category}</p>
                                    <h3 className="text-white text-2xl md:text-3xl font-sans font-bold mb-1">{project.title}</h3>
                                    <p className="text-white/70 text-sm flex items-center justify-between">
                                        <span>{project.location} | {project.area}</span>
                                        <ArrowUpRight size={20} className="text-gold transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                                    </p>
                                </div>
                            </Link>
                        </motion.li>
                    ))}
                </ul>

                {viewAll && (
                    <div className="mt-14 text-center">
                        <Link
                            href={viewAll.href}
                            className={`inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm border transition-colors ${dark ? "border-white/30 text-white hover:bg-white/10" : "border-teal/30 text-teal hover:bg-teal hover:text-white"}`}
                        >
                            {viewAll.label} <ArrowUpRight size={16} aria-hidden="true" />
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
}
