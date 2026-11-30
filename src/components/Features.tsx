"use client";

import { motion } from "framer-motion";
import { Layers, Settings, Heart, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";

const features = [
    {
        icon: <Layers size={28} aria-hidden="true" />,
        title: `${site.stats.years} Years Experience`,
        desc: `Over a decade of residential and commercial interior design, with ${site.stats.projects} projects delivered across North India.`,
    },
    {
        icon: <Heart size={28} aria-hidden="true" />,
        title: "Personalised Design",
        desc: "Homes designed around your family, routines and style, from Japandi calm to neoclassical richness.",
    },
    {
        icon: <Settings size={28} aria-hidden="true" />,
        title: "End-to-End Turnkey",
        desc: "Design, civil work, joinery, furniture and styling managed by one team, from concept to completion.",
    },
    {
        icon: <ShieldCheck size={28} aria-hidden="true" />,
        title: "Quality You Can Count On",
        desc: `${site.stats.qualityChecks} quality checks on every project and warranty of ${site.stats.warranty.toLowerCase()} on eligible work.`,
    },
];

export default function Features() {
    return (
        <section className="bg-teal py-20 md:py-32 relative overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center mb-16 md:mb-24">
                    <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-gold uppercase tracking-[0.4em] font-semibold text-xs mb-4">
                        Why Choose Us
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-white text-4xl md:text-6xl font-sans font-bold"
                    >
                        The Wallnut Storeys Difference
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.8 }}
                            className="p-10 rounded-3xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl relative overflow-hidden"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center text-gold mb-8 shadow-lg">{feature.icon}</div>
                            <h3 className="text-white text-xl font-sans font-bold mb-4 tracking-tight">{feature.title}</h3>
                            <p className="text-white/60 leading-relaxed text-sm">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div aria-hidden="true" className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
            <div aria-hidden="true" className="absolute -top-24 -right-24 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDelay: "1s" }} />
        </section>
    );
}
