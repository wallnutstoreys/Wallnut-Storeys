import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ProjectGrid from "@/components/ProjectGrid";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { commercialProjects, projectHref } from "@/data/projects";
import { itemListJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
    title: "Office & Commercial Interior Designers in Gurugram | Daftar",
    description:
        "Commercial interior design and architecture for offices, hospitality, gyms and retail spaces across Gurugram, Delhi NCR and North India. See our Daftar projects.",
    path: "/daftar",
});

const sectors = [
    { title: "Offices & Studios", desc: "Workspaces planned for focus, collaboration and a strong first impression." },
    { title: "Hospitality", desc: "Hotels and highway hospitality designed for comfort, durability and smooth guest flow." },
    { title: "Fitness & Wellness", desc: "Gyms and wellness spaces with ergonomic layouts and energising design." },
    { title: "Retail & Showrooms", desc: "Spaces that display products well and make customers want to stay." },
];

const faqs = [
    { q: "What types of commercial projects do you design?", a: "Offices, hospitality, gyms and fitness studios, retail and showrooms, and production spaces. We can handle architecture as well as interiors." },
    { q: "Do you take commercial projects outside Delhi NCR?", a: "Yes. Alongside Gurugram and Delhi NCR, we have delivered commercial projects in Rohtak and Hoshiarpur, and work across Agra and Chandigarh." },
    { q: "Can you work around our business operations?", a: "Yes. We plan phased execution and after-hours work where needed so your business keeps running during the fit-out." },
];

export default function DaftarPage() {
    return (
        <>
            <JsonLd data={itemListJsonLd("Commercial interior projects", commercialProjects.map((p) => ({ name: p.title, path: projectHref(p) })))} />
            <Header />
            <main>
                <PageHero
                    label="Daftar · Commercial"
                    title="Commercial & Office Interior Design That Inspires"
                    crumbs={[{ name: "Daftar", path: "/daftar" }]}
                    intro={
                        <p>
                            A well-designed workspace lifts productivity, creativity and how people feel about your brand.
                            We design offices, hospitality, fitness and retail spaces that are functional, durable and a pleasure to be in.
                        </p>
                    }
                />

                <ProjectGrid label="Selected Work" title="Our Commercial Projects" projects={commercialProjects} dark />

                <section className="bg-white py-20 md:py-28">
                    <div className="container mx-auto px-6 lg:px-12">
                        <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4">Sectors</p>
                        <h2 className="text-3xl md:text-5xl font-sans font-bold text-teal mb-12 max-w-3xl">Spaces we design for business</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {sectors.map((s) => (
                                <li key={s.title} className="rounded-3xl bg-cream/70 p-8">
                                    <h3 className="text-xl font-bold text-teal mb-3">{s.title}</h3>
                                    <p className="text-teal/70 text-sm leading-relaxed">{s.desc}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <FAQ faqs={faqs} heading="Commercial Interior FAQs" />
                <CTA heading={<>Let&apos;s design your <span className="italic text-gold font-light">workspace</span>.</>} />
            </main>
            <Footer />
        </>
    );
}
