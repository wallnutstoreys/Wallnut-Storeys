import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
    title: "Privacy Policy",
    description: "How Wallnut Storeys collects, uses and protects the personal information you share through our website.",
    path: "/privacy-policy",
});

const UPDATED = "30 November 2026";

export default function PrivacyPolicyPage() {
    return (
        <>
            <Header />
            <main>
                <PageHero label="Legal" title="Privacy Policy" crumbs={[{ name: "Privacy Policy", path: "/privacy-policy" }]} />
                <article className="bg-white py-16 md:py-24">
                    <div className="container mx-auto px-6 lg:px-12 max-w-3xl space-y-8 text-teal/80 leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-teal [&_h2]:mt-12 [&_h2]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2">
                        <p className="text-sm text-teal/50">Last updated: {UPDATED}</p>
                        <p>
                            This policy explains how {site.name} (&quot;we&quot;, &quot;us&quot;) collects and uses personal information
                            when you visit {site.url.replace("https://", "")} or contact us. We process personal data in line with
                            India&apos;s Digital Personal Data Protection Act, 2023.
                        </p>

                        <h2>Information we collect</h2>
                        <ul>
                            <li><strong>Details you share with us:</strong> your name, phone number, email address, city, type of space and anything you write in our enquiry forms.</li>
                            <li><strong>Usage information:</strong> anonymous data about how the website is used (pages visited, device and browser type, approximate location), collected through analytics tools.</li>
                        </ul>

                        <h2>How we use it</h2>
                        <ul>
                            <li>To respond to your enquiry and arrange consultations or site visits.</li>
                            <li>To prepare proposals and deliver the services you request.</li>
                            <li>To send you a confirmation of your enquiry and project-related updates.</li>
                            <li>To understand and improve how our website performs.</li>
                        </ul>
                        <p>We do not sell your personal information. We do not send marketing messages without your consent.</p>

                        <h2>Sharing</h2>
                        <p>
                            We share information only with service providers who help us run our business (such as email,
                            hosting and analytics providers), and only as needed for those services, or where required by law.
                        </p>

                        <h2>Cookies and analytics</h2>
                        <p>
                            We use Microsoft Clarity and may use Google Analytics to understand how visitors use our
                            website. Clarity captures usage data such as clicks, scrolling and page interactions (including
                            session replays and heatmaps) to help us improve the site; text you type into forms is masked.
                            These tools use cookies and similar technologies to collect this information. For more detail, see the{" "}
                            <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer" className="text-gold underline">Microsoft Privacy Statement</a>.
                            You can block or delete cookies through your browser settings.
                        </p>

                        <h2>How long we keep it</h2>
                        <p>We keep enquiry details only as long as needed to respond to you and for our legitimate business and legal record-keeping requirements.</p>

                        <h2>Your rights</h2>
                        <p>
                            You can ask us to access, correct or delete your personal information, or withdraw your consent, by
                            writing to <a href={`mailto:${site.email}`} className="text-gold underline">{site.email}</a>. We will respond within a reasonable time.
                        </p>

                        <h2>Contact</h2>
                        <p>
                            For any privacy questions or grievances, email <a href={`mailto:${site.email}`} className="text-gold underline">{site.email}</a>.
                        </p>
                    </div>
                </article>
            </main>
            <Footer />
        </>
    );
}
