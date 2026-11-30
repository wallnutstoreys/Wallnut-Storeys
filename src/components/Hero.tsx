"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative min-h-screen w-full flex flex-col lg:flex-row bg-[#0d3b3c] overflow-hidden">
            {/* Left Content Column */}
            <div className="flex-1 flex flex-col justify-start lg:justify-center px-6 lg:px-20 pt-48 lg:pt-32 pb-20 relative z-10">


                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold text-white leading-[1.1] mb-8 max-w-2xl"
                >
                    <span className="text-[#c8a480] font-normal italic">Transform</span> Your Living Space with <span className="text-white/80 font-serif">Timeless Elegance</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-white/60 text-base md:text-lg max-w-xl mb-12 leading-relaxed"
                >
                    At Wallnut Storeys, we create exquisite interiors that blend sophistication with comfort,
                    tailored to reflect your unique personality and style. Our experienced designers
                    ensure your living space is both beautiful and functional.
                </motion.p>

                {/* Stats Row - Reverted Style */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-white/10"
                >
                    <div className="relative md:pr-4 md:border-r border-white/10">
                        <h3 className="text-3xl font-bold text-[#c8a480] mb-1">10+</h3>
                        <p className="text-white text-[10px] uppercase tracking-widest font-semibold">Years Experience</p>
                    </div>
                    <div className="relative md:pr-4 md:border-r border-white/10">
                        <h3 className="text-3xl font-bold text-[#c8a480] mb-1">8+</h3>
                        <p className="text-white text-[10px] uppercase tracking-widest font-semibold">Cities Coverage</p>
                    </div>
                    <div className="relative md:pr-4 md:border-r border-white/10">
                        <h3 className="text-3xl font-bold text-[#c8a480] mb-1">150K+</h3>
                        <p className="text-white text-[10px] uppercase tracking-widest font-semibold">Sq Ft. Designed</p>
                    </div>
                    <div>
                        <h3 className="text-3xl font-bold text-[#c8a480] mb-1">80+</h3>
                        <p className="text-white text-[10px] uppercase tracking-widest font-semibold">Projects Delivered</p>
                    </div>
                </motion.div>
            </div>

            {/* Right Image Column */}
            <div className="flex-1 relative h-[60vh] lg:h-screen min-h-[500px]">
                <Image
                    src="/assets/images/hero.jpg"
                    alt="Luxury Interior Design"
                    fill
                    className="object-cover transition-transform duration-[2s] hover:scale-105"
                    priority
                />

                {/* Decorative Elements */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#0d3b3c] lg:from-[#0d3b3c]/80 via-transparent to-transparent" />

                {/* Top Right "GET STARTED" button overlay if needed - wait, the image had it in the header area */}
            </div>
        </section>
    );
}
