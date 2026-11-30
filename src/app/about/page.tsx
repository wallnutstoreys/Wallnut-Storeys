import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import About from "@/components/About";
import Features from "@/components/Features";
import AreasServed from "@/components/AreasServed";
import CTA from "@/components/CTA";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
    title: "About Us | Gurugram Interior Design & Architecture Studio",
    description:
        "Wallnut Storeys is a Gurugram-based interior design, architecture and turnkey studio with 10+ years of experience and 80+ projects across Delhi NCR and North India.",
    path: "/about",
});

const pillars = [
    `${site.stats.years} years of grounded, hands-on experience`,
    `${site.stats.projects} projects spanning homes, offices, hospitality and retail`,
    "End-to-end project management, from concept to completion",
    "A collaborative, client-first approach that values your story",
    "Timelines and transparency you can count on",
    `${site.stats.qualityChecks} quality checks and warranty of ${site.stats.warranty.toLowerCase()} on eligible work`,
];

export default function AboutPage() {
    return (
        <>
            <Header />
            <main>
                <PageHero
                    label="About Us"
                    title="An Interior Design & Architecture Studio from Gurugram"
                    crumbs={[{ name: "About", path: "/about" }]}
                    intro={
                        <p>
                            Every space tells a story: your story. For over a decade we have designed homes and workspaces
                            across Gurugram, Delhi NCR, Agra and Chandigarh that are both beautiful and deeply personal.
                        </p>
                    }
                />

                <About showLink={false} />

                <section className="bg-white py-20 md:py-28">
                    <div className="container mx-auto px-6 lg:px-12">
                        <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4">What Sets Us Apart</p>
                        <h2 className="text-3xl md:text-5xl font-sans font-bold text-teal mb-12 max-w-3xl">Why families and businesses choose us</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {pillars.map((p, i) => (
                                <li key={p} className="rounded-3xl bg-cream/70 p-8">
                                    <span className="block text-gold text-3xl font-bold mb-4">{String(i + 1).padStart(2, "0")}</span>
                                    <p className="text-teal font-semibold leading-relaxed">{p}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <Features />
                <AreasServed />
                <CTA />
            </main>
            <Footer />
        </>
    );
}
