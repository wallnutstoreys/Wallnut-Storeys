"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface Project {
    slug: string;
    title: string;
    category: string;
    location: string;
    area: string;
    image: string;
}

interface ProjectGridProps {
    title: string;
    label: string;
    description: string;
    projects: Project[];
    dark?: boolean;
}

export default function ProjectGrid({ title, label, description, projects, dark = false }: ProjectGridProps) {
    return (
        <section className={`py-20 md:py-32 ${dark ? 'bg-[#1a2f36]' : 'bg-cream'}`}>
            <div className="container mx-auto px-6 lg:px-12">
                <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="max-w-2xl"
                    >
                        <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4 flex items-center gap-4">
                            <span className="w-12 h-[1px] bg-gold" /> {label}
                        </p>
                        <h2 className={`text-4xl md:text-6xl font-sans font-bold leading-tight ${dark ? 'text-white' : 'text-teal'}`}>
                            {title}
                        </h2>
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className={`max-w-md text-lg ${dark ? 'text-white/50' : 'text-teal/60'}`}
                    >
                        {description}
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.15 }}
                            className="group relative h-[450px] md:h-[500px] lg:h-[600px] rounded-xl overflow-hidden"
                        >
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1a2f36]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            <div className="absolute inset-0 p-8 pb-14 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                                <p className="text-gold uppercase tracking-widest text-xs font-bold mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                    {project.category}
                                </p>
                                <h3 className="text-white text-3xl font-sans font-bold mb-1">
                                    {project.title}
                                </h3>
                                <p className="text-white/60 text-sm">
                                    {project.location} | {project.area}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
