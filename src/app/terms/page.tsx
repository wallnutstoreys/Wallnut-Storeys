import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
    title: "Terms of Use",
    description: "Terms that apply to your use of the Wallnut Storeys website.",
    path: "/terms",
});

export default function TermsPage() {
    return (
        <>
            <Header />
            <main>
                <PageHero label="Legal" title="Terms of Use" crumbs={[{ name: "Terms of Use", path: "/terms" }]} />
                <article className="bg-white py-16 md:py-24">
                    <div className="container mx-auto px-6 lg:px-12 max-w-3xl space-y-6 text-teal/80 leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-teal [&_h2]:mt-12 [&_h2]:mb-4">
                        <p className="text-sm text-teal/50">Last updated: 30 November 2026</p>
                        <p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>

                        <h2>About this website</h2>
                        <p>
                            This website showcases the work and services of {site.name}. Content is for general information only
                            and does not form an offer or contract. The scope, timelines and cost of any project are agreed separately in writing.
                        </p>

                        <h2>Intellectual property</h2>
                        <p>
                            All designs, photographs, text and graphics on this site belong to {site.name} or are used with
                            permission. You may not copy, reproduce or use them commercially without our written consent.
                        </p>

                        <h2>Project images</h2>
                        <p>Project images represent completed or designed work. Materials, finishes and products may vary in individual projects.</p>

                        <h2>Links to other sites</h2>
                        <p>We are not responsible for the content or practices of external websites linked from this site.</p>

                        <h2>Limitation of liability</h2>
                        <p>We work to keep the information on this site accurate, but we do not guarantee it is complete or current and are not liable for decisions made based on it.</p>

                        <h2>Governing law</h2>
                        <p>These terms are governed by the laws of India, and courts in Gurugram, Haryana have jurisdiction.</p>

                        <h2>Contact</h2>
                        <p>
                            Questions about these terms? Email <a href={`mailto:${site.email}`} className="text-gold underline">{site.email}</a>.
                        </p>
                    </div>
                </article>
            </main>
            <Footer />
        </>
    );
}
