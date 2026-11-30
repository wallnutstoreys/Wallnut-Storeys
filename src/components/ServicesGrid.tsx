import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";

export default function ServicesGrid({
    heading = "What We Do",
    intro = "From a single room to a complete home or workspace, one studio handles design, execution and handover.",
    headingLevel = "h2",
}: {
    heading?: string;
    intro?: string;
    headingLevel?: "h1" | "h2";
}) {
    const Heading = headingLevel;
    return (
        <section id="services" className="bg-white py-20 md:py-32">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="max-w-3xl mb-16">
                    <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4">Services</p>
                    <Heading className="text-4xl md:text-6xl font-sans font-bold text-teal leading-tight mb-6">{heading}</Heading>
                    <p className="text-teal/70 text-lg">{intro}</p>
                </div>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.map((s) => (
                        <li key={s.slug}>
                            <Link
                                href={`/services/${s.slug}`}
                                className="group flex h-full flex-col justify-between rounded-3xl border border-teal/10 bg-cream/60 p-8 md:p-10 transition-colors hover:bg-teal"
                            >
                                <div>
                                    <h3 className="text-2xl md:text-3xl font-bold text-teal group-hover:text-white transition-colors mb-3">{s.name}</h3>
                                    <p className="text-teal/70 group-hover:text-white/70 transition-colors">{s.summary}</p>
                                </div>
                                <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gold">
                                    Learn more <ArrowUpRight size={16} aria-hidden="true" />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
