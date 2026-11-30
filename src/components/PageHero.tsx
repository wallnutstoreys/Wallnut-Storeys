import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export type Crumb = { name: string; path: string };

/** Inner-page header: visible breadcrumbs (+ BreadcrumbList JSON-LD), label, H1 and intro. */
export default function PageHero({
    label,
    title,
    intro,
    crumbs,
    children,
}: {
    label?: string;
    title: React.ReactNode;
    intro?: React.ReactNode;
    crumbs: Crumb[];
    children?: React.ReactNode;
}) {
    const all = [{ name: "Home", path: "/" }, ...crumbs];
    return (
        <section className="bg-[#0d3b3c] pt-36 md:pt-44 pb-16 md:pb-24">
            <JsonLd data={breadcrumbJsonLd(all)} />
            <div className="container mx-auto px-6 lg:px-12">
                <nav aria-label="Breadcrumb" className="mb-10">
                    <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-white/50">
                        {all.map((c, i) => (
                            <li key={c.path} className="flex items-center gap-2">
                                {i < all.length - 1 ? (
                                    <>
                                        <Link href={c.path} className="hover:text-gold transition-colors">{c.name}</Link>
                                        <span aria-hidden="true">/</span>
                                    </>
                                ) : (
                                    <span aria-current="page" className="text-gold">{c.name}</span>
                                )}
                            </li>
                        ))}
                    </ol>
                </nav>
                {label && <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4">{label}</p>}
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold text-white leading-[1.1] max-w-4xl">{title}</h1>
                {intro && <div className="mt-8 max-w-3xl text-white/70 text-lg leading-relaxed space-y-4">{intro}</div>}
                {children}
            </div>
        </section>
    );
}
