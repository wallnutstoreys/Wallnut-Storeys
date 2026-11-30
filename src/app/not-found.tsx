import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
    title: "Page Not Found",
    robots: { index: false, follow: true },
};

export default function NotFound() {
    return (
        <>
            <Header />
            <main className="bg-[#0d3b3c] min-h-[80vh] flex items-center">
                <div className="container mx-auto px-6 lg:px-12 pt-32 pb-20 text-center">
                    <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4">404</p>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">This room doesn&apos;t exist (yet).</h1>
                    <p className="text-white/70 max-w-xl mx-auto mb-10">The page you&apos;re looking for may have moved. Try one of these instead:</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        {[
                            { href: "/", label: "Home" },
                            { href: "/ghar", label: "Residential projects" },
                            { href: "/daftar", label: "Commercial projects" },
                            { href: "/services", label: "Services" },
                            { href: "/contact", label: "Contact us" },
                        ].map((l) => (
                            <Link key={l.href} href={l.href} className="rounded-full border border-white/30 px-6 py-3 text-white font-semibold hover:bg-white/10 transition-colors">
                                {l.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
