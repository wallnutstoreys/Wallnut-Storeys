"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Linkedin, Twitter, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-dark pt-24 pb-12 text-white/40">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
                    <div className="space-y-6">
                        <Link href="/" className="relative block h-10 w-40">
                            <Image
                                src="/logo.svg"
                                alt="Wallnut Storeys"
                                fill
                                className="object-contain object-left"
                            />
                        </Link>
                        <p className="text-sm leading-relaxed max-w-xs">
                            Crafting bespoke interior experiences that transform spaces into timeless Storeys of elegance and comfort.
                        </p>
                        <div className="flex gap-4">
                            <Link 
                                href="https://www.instagram.com/wallnutstoreys?igsh=MWNsdWI4ZGNsdm0yYw%3D%3D&utm_source=qr" 
                                target="_blank"
                                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-teal hover:border-gold transition-all duration-300"
                            >
                                <Instagram size={18} />
                            </Link>
                            <Link 
                                href="https://www.linkedin.com/company/wallnut-storeys/" 
                                target="_blank"
                                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-teal hover:border-gold transition-all duration-300"
                            >
                                <Linkedin size={18} />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-sans font-bold text-white text-lg mb-8">Quick Links</h4>
                        <ul className="space-y-4 text-sm">
                            {[
                                { name: "Home", href: "/" },
                                { name: "Ghar", href: "/#ghar" },
                                { name: "Daftar", href: "/#daftar" },
                                { name: "About Us", href: "/#about-us" },
                                { name: "Contact Us", href: "/#contact" }
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="hover:text-gold transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-sans font-bold text-white text-lg mb-8">Services</h4>
                        <ul className="space-y-4 text-sm">
                            {["Space Planning", "Interior Styling", "3D Visualization", "Furniture Sourcing", "Turnkey Projects"].map((item) => (
                                <li key={item}><Link href="#" className="hover:text-gold transition-colors">{item}</Link></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-sans font-bold text-white text-lg mb-8">Get in Touch</h4>
                        <ul className="space-y-6 text-sm">
                            <li className="flex gap-4 items-start">
                                <MapPin className="text-gold flex-shrink-0" size={18} />
                                <span>Registerd Office Address: <br />Sector 11, Gurugram, Haryana, India</span>
                            </li>
                            
                            <li className="flex gap-4 items-center">
                                <Mail className="text-gold flex-shrink-0" size={18} />
                                <span>contact@wallnutstoreys.com</span>
                            </li>
                        
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-xs">
                        &copy; 2026 <span className="text-white">Wallnut Storeys</span>. All rights reserved.
                    </p>
                    
                </div>
            </div>
        </footer>
    );
}
