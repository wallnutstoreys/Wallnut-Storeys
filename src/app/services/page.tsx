import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ServicesGrid from "@/components/ServicesGrid";
import AreasServed from "@/components/AreasServed";
import CTA from "@/components/CTA";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
    title: "Interior Design, Architecture & Turnkey Services | Gurugram",
    description:
        "Turnkey interiors, new home interiors after possession, home renovation and architecture. One studio for design and execution across Gurugram, Delhi NCR, Agra and Chandigarh.",
    path: "/services",
});

export default function ServicesPage() {
    return (
        <>
            <Header />
            <main>
                <PageHero
                    label="Services"
                    title="Interior Design, Architecture & Turnkey Services"
                    crumbs={[{ name: "Services", path: "/services" }]}
                    intro={
                        <p>
                            One studio for design and execution. Whether you are moving into a new home, renovating the one you
                            have, or building from the ground up, we take your project from concept to handover.
                        </p>
                    }
                />
                <ServicesGrid heading="How we can help" />
                <AreasServed />
                <CTA />
            </main>
            <Footer />
        </>
    );
}
