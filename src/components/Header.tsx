"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { openContactPopup } from "./OpenPopupButton";

export const navLinks = [
    { name: "Ghar", href: "/ghar" },
    { name: "Daftar", href: "/daftar" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
];

export default function Header() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

    return (
        <>
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 lg:px-12 transition-all duration-300 ${scrolled
                    ? "bg-[#0d3b3c]/90 backdrop-blur-lg lg:py-4 shadow-2xl border-b border-white/5"
                    : "bg-transparent lg:py-8"
                    }`}
            >
                <Link href="/" className="relative h-10 w-40 md:h-12 md:w-48" aria-label="Wallnut Storeys home">
                    <Image src="/logo.svg" alt="Wallnut Storeys" fill className="object-contain object-left" priority />
                </Link>

                <nav aria-label="Main" className="hidden lg:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            aria-current={isActive(link.href) ? "page" : undefined}
                            className={`text-sm font-medium transition-colors duration-200 uppercase tracking-widest ${isActive(link.href) ? "text-gold" : "text-white/80 hover:text-white"}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-6">
                    <button
                        type="button"
                        onClick={openContactPopup}
                        className="hidden md:flex items-center gap-2 bg-white text-[#0d3b3c] px-6 py-3 rounded-md font-bold text-xs uppercase tracking-widest hover:bg-white/90 transition-all group"
                    >
                        Let&apos;s Talk
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </button>

                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden text-white p-2"
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </motion.header>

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
                            <Link href="/" onClick={() => setIsOpen(false)} className="relative h-8 w-32" aria-label="Wallnut Storeys home">
                                <Image src="/logo.svg" alt="Wallnut Storeys" fill className="object-contain object-left" />
                            </Link>
                            <button type="button" onClick={() => setIsOpen(false)} className="text-white" aria-label="Close menu">
                                <X size={24} />
                            </button>
                        </div>

                        <nav aria-label="Mobile" className="flex flex-col gap-6">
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
                            <button
                                type="button"
                                onClick={() => {
                                    setIsOpen(false);
                                    openContactPopup();
                                }}
                                className="w-full text-center py-4 bg-gold text-dark font-bold rounded-xl"
                            >
                                Let&apos;s Talk
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
