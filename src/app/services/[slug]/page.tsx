import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ProjectGrid from "@/components/ProjectGrid";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import OpenPopupButton from "@/components/OpenPopupButton";
import { services, getService } from "@/data/services";
import { residentialProjects, commercialProjects } from "@/data/projects";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const service = getService(slug);
    if (!service) return {};
    return pageMetadata({ title: service.metaTitle, description: service.metaDescription, path: `/services/${service.slug}` });
}

export default async function ServicePage({ params }: Props) {
    const { slug } = await params;
    const service = getService(slug);
    if (!service) notFound();

    const projects = service.slug === "architecture" ? commercialProjects : residentialProjects;
    const others = services.filter((s) => s.slug !== service.slug);

    return (
        <>
            <JsonLd data={serviceJsonLd(service)} />
            <Header />
            <main>
                <PageHero
                    label={service.name}
                    title={service.h1}
                    crumbs={[
                        { name: "Services", path: "/services" },
                        { name: service.name, path: `/services/${service.slug}` },
                    ]}
                    intro={service.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
                >
                    <div className="mt-10">
                        <OpenPopupButton className="inline-flex items-center gap-3 bg-gold text-dark px-8 py-4 rounded-full font-bold text-sm hover:bg-white transition-colors">
                            Book a Free Consultation
                        </OpenPopupButton>
                    </div>
                </PageHero>

                <section className="bg-white py-20 md:py-28">
                    <div className="container mx-auto px-6 lg:px-12">
                        <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4">What&apos;s Included</p>
                        <h2 className="text-3xl md:text-5xl font-sans font-bold text-teal mb-12 max-w-3xl">What you get with {service.name.toLowerCase()}</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {service.includes.map((item) => (
                                <li key={item.title} className="rounded-3xl bg-cream/70 p-8">
                                    <h3 className="text-xl font-bold text-teal mb-3">{item.title}</h3>
                                    <p className="text-teal/70 text-sm leading-relaxed">{item.desc}</p>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                            <div>
                                <h2 className="text-2xl md:text-3xl font-bold text-teal mb-6">Ideal for</h2>
                                <ul className="space-y-3">
                                    {service.idealFor.map((i) => (
                                        <li key={i} className="flex items-center gap-3 text-teal/80">
                                            <CircleCheck size={20} className="text-gold flex-shrink-0" aria-hidden="true" /> {i}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="rounded-3xl bg-teal p-8 md:p-10 text-white">
                                <h2 className="text-2xl font-bold mb-4">Where we work</h2>
                                <p className="text-white/70 leading-relaxed">
                                    We take {service.name.toLowerCase()} projects across Gurugram, Delhi, Noida, Ghaziabad, Faridabad,
                                    Agra and Chandigarh, and visit you at your home or site for the first consultation.
                                </p>
                                <Link href="/contact" className="mt-6 inline-block text-gold font-bold underline underline-offset-4">
                                    Talk to us about your project
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                <ProjectGrid label="Our Work" title="Recent projects" projects={projects} viewAll={{ href: projects[0]?.section === "daftar" ? "/daftar" : "/ghar", label: "See all projects" }} />

                <FAQ faqs={service.faqs} heading={`${service.name} FAQs`} />

                <section className="bg-white pb-20">
                    <div className="container mx-auto px-6 lg:px-12">
                        <h2 className="text-2xl font-bold text-teal mb-6">Other services</h2>
                        <ul className="flex flex-wrap gap-4">
                            {others.map((s) => (
                                <li key={s.slug}>
                                    <Link href={`/services/${s.slug}`} className="inline-block rounded-full border border-teal/20 px-6 py-3 text-teal font-semibold hover:bg-teal hover:text-white transition-colors">
                                        {s.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <CTA />
            </main>
            <Footer />
        </>
    );
}
