"use client";

import { motion } from "framer-motion";
import { Layers, Settings, Heart, Box } from "lucide-react";

const features = [
    {
        icon: <Layers size={28} />,
        title: "10+ Years Experience",
        desc: "Over a decade of expertise in residential and commercial interior design."
    },
    {
        icon: <Box size={28} />,
        title: "80+ Successful Projects",
        desc: "Delivering excellence across homes and offices in Delhi NCR."
    },
    {
        icon: <Heart size={28} />,
        title: "Personalized Approach",
        desc: "Design that reflects your unique needs, lifestyle, and personality."
    },
    {
        icon: <Settings size={28} />,
        title: "End-to-End Management",
        desc: "Seamless execution from initial concept to final completion."
    }
];

export default function Features() {
    return (
        <section className="bg-teal py-20 md:py-32 relative overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center mb-16 md:mb-24">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-gold uppercase tracking-[0.4em] font-semibold text-xs mb-4"
                    >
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
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.8 }}
                            className="p-10 rounded-3xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl transition-all duration-500 relative overflow-hidden"
                        >
                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center text-gold mb-8 shadow-lg">
                                    {feature.icon}
                                </div>
                                <h3 className="text-white text-xl font-sans font-bold mb-4 tracking-tight">
                                    {feature.title}
                                </h3>
                                <p className="text-white/40 leading-relaxed text-sm">
                                    {feature.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Premium Mesh Gradients */}
            <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-teal-light/5 rounded-full blur-[100px]" />
            <div className="absolute -top-24 -right-24 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDelay: '1s' }} />
        </section>
    );
}
