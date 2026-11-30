"use client";

import { use, useState } from "react";
import { allProjects } from "@/data/projects";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import CTA from "@/components/CTA";
import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Calendar, User, Maximize } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import FsLightbox from "fslightbox-react";

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const project = allProjects.find((p) => p.slug === slug);

    const [lightboxController, setLightboxController] = useState({
        toggler: false,
        slide: 1
    });

    function openLightboxOnSlide(number: number) {
        setLightboxController({
            toggler: !lightboxController.toggler,
            slide: number
        });
    }

    if (!project) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-dark">
            <Header />

            {/* Hero Section */}
            <section className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden">
                <motion.div
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5 }}
                    className="absolute inset-0"
                >
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent" />

                <div className="absolute inset-0 container mx-auto px-6 lg:px-12 flex flex-col justify-end pb-12 md:pb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                    >
                        <h1 className="text-4xl md:text-7xl lg:text-8xl font-sans font-bold text-white leading-tight max-w-4xl">
                            {project.title}
                        </h1>
                    </motion.div>
                </div>
            </section>

            {/* Project Details Section */}
            <section className="py-20 bg-dark relative z-10">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
                        {/* Summary */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-7"
                        >
                            <h2 className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-8">About the Project</h2>
                            <p className="text-white/80 text-xl md:text-2xl font-light leading-relaxed">
                                {project.description}
                            </p>
                        </motion.div>

                        {/* Metadata */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="lg:col-span-5"
                        >
                            <div className="grid grid-cols-2 gap-y-12 gap-x-8 p-10 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-3 text-gold">
                                        <MapPin size={18} />
                                        <span className="text-xs uppercase tracking-widest font-bold">Location</span>
                                    </div>
                                    <p className="text-white text-lg">{project.location}</p>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-3 text-gold">
                                        <Calendar size={18} />
                                        <span className="text-xs uppercase tracking-widest font-bold">Year</span>
                                    </div>
                                    <p className="text-white text-lg">{project.year}</p>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-3 text-gold">
                                        <User size={18} />
                                        <span className="text-xs uppercase tracking-widest font-bold">Client</span>
                                    </div>
                                    <p className="text-white text-lg">{project.client}</p>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-3 text-gold">
                                        <Maximize size={18} />
                                        <span className="text-xs uppercase tracking-widest font-bold">Area</span>
                                    </div>
                                    <p className="text-white text-lg">{project.area}</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Gallery Section - Masonry Layout */}
            {project.images && (
                <section className="pb-32 bg-dark">
                    <div className="container mx-auto px-6 lg:px-12">
                        <h2 className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-12">Project Gallery</h2>
                        <div className="columns-2 md:columns-4 lg:columns-6 gap-4 space-y-4">
                            {project.images.map((img, idx) => {
                                // Dynamic aspect ratios: 1:1 (Post), 9:16 (Story), 4:5 (Post Vertical)
                                const aspectRatios = ['aspect-[1/1]', 'aspect-[9/16]', 'aspect-[4/5]'];
                                const currentAspect = aspectRatios[idx % aspectRatios.length];

                                return (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.05 }}
                                        className={`relative rounded-2xl overflow-hidden cursor-zoom-in group break-inside-avoid shadow-lg ${currentAspect}`}
                                        onClick={() => openLightboxOnSlide(idx + 1)}
                                    >
                                        <Image
                                            src={img}
                                            alt={`${project.title} Gallery ${idx + 1}`}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                                                <Maximize className="text-white" size={20} />
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {project.images && (
                <FsLightbox
                    toggler={lightboxController.toggler}
                    sources={project.images}
                    slide={lightboxController.slide}
                />
            )}

            <Contact />
            <CTA />
            <Footer />
        </main>
    );
}
