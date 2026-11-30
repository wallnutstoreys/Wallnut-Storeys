"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Homepage "About" teaser. The full story lives on /about. */
export default function About({ showLink = true }: { showLink?: boolean }) {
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
                                src="/images/projects/ghar-0002-japandi-minimalism-gurugram.jpg"
                                alt="Japandi living room designed by Wallnut Storeys in Gurugram"
                                fill
                                sizes="(min-width: 1024px) 50vw, 100vw"
                                className="object-cover"
                            />
                        </motion.div>
                    </div>

                    <div className="w-full lg:w-1/2 text-white">
                        <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4">About Us</p>
                        <h2 className="text-4xl md:text-5xl font-sans font-bold mb-8">Designing Spaces That Feel Like You</h2>

                        <div className="space-y-6 text-white/70 leading-relaxed">
                            <p>
                                At Wallnut Storeys, we believe every space tells a story: your story. With over a decade of experience crafting residential and commercial interiors across Gurugram, Delhi NCR and North India, our mission is simple: to design environments that are both beautiful and deeply personal.
                            </p>
                            <div>
                                <h3 className="text-white font-bold mb-2">Our Story</h3>
                                <p>Founded by a team of passionate designers and thinkers with a shared love for soulful spaces, we bring together diverse design sensibilities to create interiors that feel lived-in, layered, and intentional.</p>
                            </div>
                            <div>
                                <h3 className="text-white font-bold mb-2">Our Philosophy</h3>
                                <p>We design for feeling: the pause when you enter a room and feel instantly at home, or fully in flow. Every element, material and corner is chosen to balance form and function, mood and movement.</p>
                            </div>
                        </div>

                        {showLink && (
                            <Link href="/about" className="mt-10 inline-flex items-center gap-2 text-gold font-bold text-sm uppercase tracking-widest hover:gap-4 transition-all">
                                More about our studio <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
