import type { FAQ as FAQItem } from "@/data/services";
import JsonLd from "./JsonLd";
import { faqJsonLd } from "@/lib/seo";

/** Accessible FAQ list (native <details>) with FAQPage structured data. */
export default function FAQ({ faqs, heading = "Frequently Asked Questions" }: { faqs: FAQItem[]; heading?: string }) {
    if (!faqs.length) return null;
    return (
        <section className="bg-white py-20 md:py-28">
            <JsonLd data={faqJsonLd(faqs)} />
            <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
                <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4">FAQs</p>
                <h2 className="text-3xl md:text-5xl font-sans font-bold text-teal mb-12">{heading}</h2>
                <div className="divide-y divide-teal/10 border-y border-teal/10">
                    {faqs.map((f) => (
                        <details key={f.q} className="group py-6">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg md:text-xl font-semibold text-teal">
                                <h3 className="text-left">{f.q}</h3>
                                <span aria-hidden="true" className="text-gold text-2xl transition-transform group-open:rotate-45">+</span>
                            </summary>
                            <p className="mt-4 text-teal/70 leading-relaxed">{f.a}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
