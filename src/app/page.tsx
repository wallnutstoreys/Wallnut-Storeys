import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectGrid from "@/components/ProjectGrid";
import ServicesGrid from "@/components/ServicesGrid";
import AreasServed from "@/components/AreasServed";
import Features from "@/components/Features";
import About from "@/components/About";
import Contact from "@/components/Contact";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { residentialProjects, commercialProjects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
    title: "Interior Designers in Gurugram & Delhi NCR | Wallnut Storeys",
    absoluteTitle: true,
    description:
        "Gurugram-based interior design, architecture and turnkey studio. Personalised interiors for new homes, villas, renovations and offices across Delhi NCR, Agra and Chandigarh.",
    path: "/",
});

export default function Home() {
    return (
        <>
            <Header />
            <main className="min-h-screen">
                <Hero />

                <ProjectGrid
                    id="ghar"
                    label="Residential"
                    title="Ghar : Designing Homes with Heart"
                    description="Every home tells a unique story. From Japandi minimalism to contemporary elegance, we design apartments, villas and independent floors that reflect the way you live."
                    projects={residentialProjects}
                    viewAll={{ href: "/ghar", label: "Explore residential projects" }}
                />

                <ProjectGrid
                    id="daftar"
                    label="Commercial"
                    title="Daftar : Workspaces that Inspire"
                    description="A well-designed workspace lifts productivity and creativity. We design offices, hospitality, fitness and retail spaces that people enjoy being in."
                    projects={commercialProjects}
                    dark
                    viewAll={{ href: "/daftar", label: "Explore commercial projects" }}
                />

                <ServicesGrid />
                <About />
                <Features />
                <AreasServed />
                <Contact source="Homepage contact section" />
                <CTA />
            </main>
            <Footer />
        </>
    );
}
