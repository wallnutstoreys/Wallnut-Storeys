"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { openContactPopup } from "./OpenPopupButton";

const stats = [
    { value: site.stats.years, label: "Years Experience" },
    { value: site.stats.cities, label: "Cities Served" },
    { value: site.stats.sqft, label: "Sq Ft Designed" },
    { value: site.stats.projects, label: "Projects Delivered" },
];

export default function Hero() {
    return (
        <section className="relative min-h-screen w-full flex flex-col lg:flex-row bg-[#0d3b3c] overflow-hidden">
            <div className="flex-1 flex flex-col justify-start lg:justify-center px-6 lg:px-20 pt-40 lg:pt-32 pb-20 relative z-10">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-6"
                >
                    Interior Design · Architecture · Turnkey Projects
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold text-white leading-[1.1] mb-8 max-w-2xl"
                >
                    Interior Designers in Gurugram for Homes that{" "}
                    <span className="text-[#c8a480] italic font-normal">Define You</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-white/70 text-base md:text-lg max-w-xl mb-10 leading-relaxed"
                >
                    Whether it&apos;s your home (Ghar) or your office (Daftar), we design and deliver personalised,
                    turnkey interiors across Gurugram, Delhi NCR, Agra and Chandigarh, from the first sketch to the day you move in.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-wrap gap-4 mb-14"
                >
                    <button
                        type="button"
                        onClick={openContactPopup}
                        className="inline-flex items-center gap-3 bg-gold text-dark px-8 py-4 rounded-full font-bold text-sm hover:bg-white transition-colors"
                    >
                        Book a Free Consultation <ArrowRight size={18} aria-hidden="true" />
                    </button>
                    <Link
                        href="/ghar"
                        className="inline-flex items-center gap-3 border border-white/30 text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-white/10 transition-colors"
                    >
                        See Our Homes
                    </Link>
                </motion.div>

                <motion.dl
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 border-t border-white/10"
                >
                    {stats.map((s, i) => (
                        <div key={s.label} className={`relative md:pr-4 ${i < stats.length - 1 ? "md:border-r border-white/10" : ""}`}>
                            <dt className="sr-only">{s.label}</dt>
                            <dd className="text-3xl font-bold text-[#c8a480] mb-1">{s.value}</dd>
                            <dd className="text-white text-[10px] uppercase tracking-widest font-semibold" aria-hidden="true">{s.label}</dd>
                        </div>
                    ))}
                </motion.dl>
            </div>

            <div className="flex-1 relative h-[60vh] lg:h-screen min-h-[500px]">
                <Image
                    src="/images/hero-interior-design-gurugram.jpg"
                    alt="Double-height living room with walnut wood panelling, a ring pendant light and large windows"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                    priority
                    fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0d3b3c] lg:from-[#0d3b3c]/80 via-transparent to-transparent" />
            </div>
        </section>
    );
}
