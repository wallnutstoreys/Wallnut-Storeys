"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
    return (
        <section className="bg-cream py-32 overflow-hidden relative">
            <div className="container mx-auto px-6 lg:px-12 flex flex-col items-center text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl"
                >
                    <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4">Start Your Journey</p>
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold text-teal leading-[1.1] mb-10">
                        Let’s create something <span className="italic text-gold font-light">beautiful</span> together.
                    </h2>
                    
                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <button
                            onClick={() => window.dispatchEvent(new CustomEvent("open-contact-popup"))}
                            className="px-10 py-5 bg-teal text-white rounded-full font-bold flex items-center gap-4 hover:bg-dark transition-all duration-300 shadow-xl hover:-translate-y-1"
                        >
                            Get Free Consultation <ArrowRight size={20} />
                        </button>
                    </div>
                </motion.div>

                {/* Decorative background logo */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 opacity-[0.03] select-none pointer-events-none">
                     <h2 className="text-[20rem] font-bold">WNS</h2>
                </div>
            </div>
        </section>
    );
}
