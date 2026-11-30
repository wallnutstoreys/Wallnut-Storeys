import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ProjectGrid from "@/components/ProjectGrid";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { residentialProjects, projectHref } from "@/data/projects";
import { itemListJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
    title: "Home Interior Designers in Gurugram & Delhi NCR | Ghar",
    description:
        "Personalised home interiors for 3 and 4 BHK apartments, penthouses, villas and independent floors in Gurugram, Delhi NCR, Agra and Chandigarh. See our residential projects.",
    path: "/ghar",
});

const homeTypes = [
    { title: "3, 4 & 5 BHK Apartments", desc: "Complete interiors for high-rise homes, planned around your family and storage needs.", href: "/services/new-home-interiors" },
    { title: "Villas & Independent Floors", desc: "Larger homes with architecture, interiors and landscape thinking working together.", href: "/services/architecture" },
    { title: "Penthouses", desc: "Double-height living, terraces and statement spaces designed with restraint.", href: "/services/turnkey-interiors" },
    { title: "Home Renovations", desc: "Kitchens, bathrooms or complete makeovers for the home you already love.", href: "/services/home-renovation" },
];

const faqs = [
    { q: "What kind of homes do you design?", a: "We design 3, 4 and 5 BHK apartments, penthouses, villas, independent and builder floors, and renovate existing homes across Gurugram, Delhi, Noida, Ghaziabad, Faridabad, Agra and Chandigarh." },
    { q: "Which interior styles do you work in?", a: "Every home is personalised. Our recent homes include Japandi minimalism, modern contemporary and neoclassical interiors, and we often blend styles to suit the family." },
    { q: "Do you handle everything from design to execution?", a: "Yes. As a turnkey studio we manage design, 3D visualisation, civil work, carpentry, lighting, furniture and styling through to handover." },
    { q: "How do we get started?", a: "Share your details through our form. We'll call you, understand your requirements and schedule a visit to your home or site." },
];

export default function GharPage() {
    return (
        <>
            <JsonLd data={itemListJsonLd("Residential interior projects", residentialProjects.map((p) => ({ name: p.title, path: projectHref(p) })))} />
            <Header />
            <main>
                <PageHero
                    label="Ghar · Residential"
                    title="Home Interior Design in Gurugram & Delhi NCR"
                    crumbs={[{ name: "Ghar", path: "/ghar" }]}
                    intro={
                        <>
                            <p>
                                Every home tells a unique story. We design homes that feel personal, layered and calm, whether
                                you have just received possession of a new apartment or want to reimagine the home you live in.
                            </p>
                            <p>
                                From Japandi minimalism to contemporary elegance and neoclassical detailing, every Ghar we
                                design is a reflection of the family who lives in it.
                            </p>
                        </>
                    }
                />

                <ProjectGrid label="Selected Work" title="Our Residential Projects" projects={residentialProjects} />

                <section className="bg-white py-20 md:py-28">
                    <div className="container mx-auto px-6 lg:px-12">
                        <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4">Homes We Design</p>
                        <h2 className="text-3xl md:text-5xl font-sans font-bold text-teal mb-12 max-w-3xl">Interiors for every kind of home</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {homeTypes.map((t) => (
                                <li key={t.title}>
                                    <Link href={t.href} className="block h-full rounded-3xl bg-cream/70 p-8 hover:bg-cream transition-colors">
                                        <h3 className="text-xl font-bold text-teal mb-3">{t.title}</h3>
                                        <p className="text-teal/70 text-sm leading-relaxed">{t.desc}</p>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <FAQ faqs={faqs} heading="Home Interior FAQs" />
                <CTA heading={<>Let&apos;s design your <span className="italic text-gold font-light">Ghar</span>.</>} />
            </main>
            <Footer />
        </>
    );
}
