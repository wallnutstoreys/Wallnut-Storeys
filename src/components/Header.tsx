"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Ghar", href: "/#ghar" },
        { name: "Daftar", href: "/#daftar" },
        { name: "About Us", href: "/#about-us" },
        { name: "Contact Us", href: "/#contact" },
    ];

    const openContactPopup = () => {
        window.dispatchEvent(new CustomEvent("open-contact-popup"));
    };

    return (
        <>
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 lg:px-12 transition-all duration-300 ${scrolled
                    ? "bg-[#0d3b3c]/80 backdrop-blur-lg lg:py-4 shadow-2xl border-b border-white/5"
                    : "bg-transparent lg:py-8"
                    }`}
            >
                <div className="flex items-center">
                    <Link href="/" className="relative h-10 w-40 md:h-12 md:w-48">
                        <Image
                            src="/logo.svg"
                            alt="Wallnut Storeys"
                            fill
                            className="object-contain object-left"
                            priority
                        />
                    </Link>
                </div>

                <div className="hidden lg:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-white/80 text-sm font-medium hover:text-white transition-colors duration-200 uppercase tracking-widest"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-6">
                    <button
                        onClick={openContactPopup}
                        className="hidden md:flex items-center gap-2 bg-white text-[#0d3b3c] px-6 py-3 rounded-md font-bold text-xs uppercase tracking-widest hover:bg-white/90 transition-all group"
                    >
                        Let&apos;s Talk
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </button>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden text-white p-2"
                        aria-label="Toggle Menu"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-[60] bg-dark flex flex-col p-8 lg:hidden"
                    >
                        <div className="flex justify-between items-center mb-12">
                            <Link href="/" onClick={() => setIsOpen(false)} className="relative h-8 w-32">
                                <Image
                                    src="/logo.svg"
                                    alt="Wallnut Storeys"
                                    fill
                                    className="object-contain object-left"
                                />
                            </Link>
                            <button onClick={() => setIsOpen(false)} className="text-white">
                                <X size={24} />
                            </button>
                        </div>

                        <nav className="flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-3xl font-bold text-white hover:text-gold transition-colors"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>

                        <div className="mt-auto">
                            <Link
                                href="/#contact"
                                onClick={() => setIsOpen(false)}
                                className="inline-block w-full text-center py-4 bg-gold text-dark font-bold rounded-xl"
                            >
                                Let&apos;s Talk
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
