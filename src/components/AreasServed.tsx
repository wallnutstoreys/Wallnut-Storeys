import { MapPin } from "lucide-react";
import { serviceAreas } from "@/lib/site";

/** "Where we work" section. Lists every city we serve (good for local relevance, no thin city pages). */
export default function AreasServed() {
    return (
        <section id="areas-we-serve" className="bg-cream py-20 md:py-28">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                    <div>
                        <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4">Where We Work</p>
                        <h2 className="text-4xl md:text-5xl font-sans font-bold text-teal leading-tight mb-6">
                            Interior Designers Across Gurugram, Delhi NCR &amp; North India
                        </h2>
                        <p className="text-teal/70 text-lg leading-relaxed">
                            Based in Gurugram, we design and deliver homes and workspaces across Delhi NCR, Agra and Chandigarh.
                            We come to you: our team visits your home or site for the first consultation and stays with you through handover.
                        </p>
                        <p className="text-teal/70 text-lg leading-relaxed mt-4">
                            In Gurugram we regularly work along Golf Course Road, Golf Course Extension Road, Dwarka Expressway, Sohna Road and New Gurugram.
                        </p>
                    </div>
                    <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {serviceAreas.map((city) => (
                            <li key={city.name} className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-sm border border-teal/5">
                                <MapPin size={18} className="text-gold flex-shrink-0" aria-hidden="true" />
                                <span className="font-semibold text-teal">{city.name}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
