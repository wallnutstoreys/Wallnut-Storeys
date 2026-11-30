import Link from "next/link";
import Image from "next/image";
import { Instagram, Linkedin, Mail, MapPin, Phone, Clock } from "lucide-react";
import { site, serviceAreaNames } from "@/lib/site";
import { services } from "@/data/services";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-dark pt-24 pb-12 text-white/50">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
                    <div className="space-y-6">
                        <Link href="/" className="relative block h-10 w-40" aria-label="Wallnut Storeys home">
                            <Image src="/logo.svg" alt="Wallnut Storeys" fill className="object-contain object-left" />
                        </Link>
                        <p className="text-sm leading-relaxed max-w-xs">
                            Interior design, architecture and turnkey projects studio based in Gurugram, designing homes and workspaces across North India.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href={site.social.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Wallnut Storeys on Instagram"
                                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-teal hover:border-gold transition-all duration-300"
                            >
                                <Instagram size={18} aria-hidden="true" />
                            </a>
                            <a
                                href={site.social.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Wallnut Storeys on LinkedIn"
                                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-teal hover:border-gold transition-all duration-300"
                            >
                                <Linkedin size={18} aria-hidden="true" />
                            </a>
                        </div>
                    </div>

                    <nav aria-label="Footer">
                        <p className="font-sans font-bold text-white text-lg mb-8">Explore</p>
                        <ul className="space-y-4 text-sm">
                            {[
                                { name: "Home", href: "/" },
                                { name: "Ghar – Residential", href: "/ghar" },
                                { name: "Daftar – Commercial", href: "/daftar" },
                                { name: "About Us", href: "/about" },
                                { name: "Contact Us", href: "/contact" },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="hover:text-gold transition-colors">{link.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <p className="font-sans font-bold text-white text-lg mb-8">Services</p>
                        <ul className="space-y-4 text-sm">
                            {services.map((s) => (
                                <li key={s.slug}>
                                    <Link href={`/services/${s.slug}`} className="hover:text-gold transition-colors">{s.name}</Link>
                                </li>
                            ))}
                            <li>
                                <Link href="/daftar" className="hover:text-gold transition-colors">Commercial Interiors</Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <p className="font-sans font-bold text-white text-lg mb-8">Get in Touch</p>
                        <ul className="space-y-6 text-sm">
                            <li className="flex gap-4 items-start">
                                <MapPin className="text-gold flex-shrink-0" size={18} aria-hidden="true" />
                                <span>Home visits across {serviceAreaNames.join(", ")}</span>
                            </li>
                            <li className="flex gap-4 items-center">
                                <Mail className="text-gold flex-shrink-0" size={18} aria-hidden="true" />
                                <a href={`mailto:${site.email}`} className="hover:text-gold transition-colors">{site.email}</a>
                            </li>
                            {site.phone && (
                                <li className="flex gap-4 items-center">
                                    <Phone className="text-gold flex-shrink-0" size={18} aria-hidden="true" />
                                    <a href={`tel:${site.phone}`} className="hover:text-gold transition-colors">{site.phone}</a>
                                </li>
                            )}
                            <li className="flex gap-4 items-center">
                                <Clock className="text-gold flex-shrink-0" size={18} aria-hidden="true" />
                                <span>{site.hours.label}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-xs">
                    <p>
                        &copy; {year} <span className="text-white">{site.name}</span>. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Link href="/privacy-policy" className="hover:text-gold transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-gold transition-colors">Terms of Use</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
