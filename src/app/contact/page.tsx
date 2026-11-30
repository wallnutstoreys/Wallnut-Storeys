import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
    title: "Contact Us | Book a Free Interior Design Consultation",
    description:
        "Talk to Wallnut Storeys about your home or workspace. We offer home and site visits across Gurugram, Delhi, Noida, Ghaziabad, Faridabad, Agra and Chandigarh.",
    path: "/contact",
});

export default function ContactPage() {
    return (
        <>
            <JsonLd
                data={[
                    breadcrumbJsonLd([
                        { name: "Home", path: "/" },
                        { name: "Contact", path: "/contact" },
                    ]),
                    { "@context": "https://schema.org", "@type": "ContactPage", name: "Contact Wallnut Storeys", url: "https://wallnutstoreys.com/contact" },
                ]}
            />
            <Header />
            <main className="bg-cream">
                <Contact headingLevel="h1" source="Contact page" />
            </main>
            <Footer />
        </>
    );
}
