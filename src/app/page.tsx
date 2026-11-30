"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectGrid from "@/components/ProjectGrid";
import Features from "@/components/Features";
import About from "@/components/About";
import Contact from "@/components/Contact";
import ContactPopup from "@/components/ContactPopup";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

import { residentialProjects, commercialProjects } from "@/data/projects";

export default function Home() {
    return (
        <main className="min-h-screen">
            <Header />
            <Hero />

            <div id="ghar">
                <ProjectGrid
                    label="Residential"
                    title="Ghar : Designing Homes with Heart"
                    description="Every home tells a unique story. From Japandi-style minimalism to contemporary elegance, your home is a reflection of your life, your style."
                    projects={residentialProjects}
                />
            </div>

            <div id="daftar">
                <ProjectGrid
                    label="Commercial"
                    title="Daftar : Workspaces that Inspire"
                    description="We believe a well-designed office enhances productivity and fosters creativity. Spaces that inspire collaboration and innovation."
                    projects={commercialProjects}
                    dark
                />
            </div>

            <About />
            <Features />
            <Contact />
            <ContactPopup />
            <CTA />
            <Footer />
        </main>
    );
}
