"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
    return (
        <section id="about-us" className="py-24 bg-dark relative overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    <div className="w-full lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative h-[350px] md:h-[500px] lg:h-[600px] w-full rounded-2xl overflow-hidden"
                        >
                            <Image
                                src="/assets/images/hero.jpg"
                                alt="About Wallnut Storeys"
                                fill
                                className="object-cover"
                            />
                        </motion.div>
                    </div>

                    <div className="w-full lg:w-1/2 text-white">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4"
                        >
                            About Us
                        </motion.p>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl font-sans font-bold mb-8"
                        >
                            Designing Spaces That Feel Like You
                        </motion.h2>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="space-y-6 text-white/70 leading-relaxed"
                        >
                            <p>
                                At Wallnut Storeys, we believe that every space tells a story : your story. With over a decade of experience in crafting residential and commercial interiors, our mission is simple: To design environments that are both beautiful and deeply personal.
                            </p>

                            <div>
                                <h4 className="text-white font-bold mb-2">Our Story</h4>
                                <p>Founded by a team of passionate designers and thinkers with a shared love for soulful spaces, we bring together diverse design sensibilities to create interiors that feel lived-in, layered, and intentional.</p>
                            </div>

                            <div>
                                <h4 className="text-white font-bold mb-2">Our Philosophy</h4>
                                <p>We design for feeling : for the pause when you enter a room and feel instantly at home, or fully in flow. Every element, material, and corner is thoughtfully chosen to balance form and function, mood and movement.</p>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}
