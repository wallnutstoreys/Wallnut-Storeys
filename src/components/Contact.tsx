import { Mail, MapPin, Clock, Phone } from "lucide-react";
import { site, serviceAreaNames, whatsappLink } from "@/lib/site";
import ContactForm from "./ContactForm";

/** Contact section with details + enquiry form. Used on the homepage, project pages and /contact. */
export default function Contact({
    headingLevel = "h2",
    source = "Contact section",
}: {
    headingLevel?: "h1" | "h2";
    source?: string;
}) {
    const Heading = headingLevel;
    const wa = whatsappLink();

    return (
        <section id="contact" className={`${headingLevel === "h1" ? "pt-40" : "py-24"} pb-24 bg-cream relative`}>
            <div className="container mx-auto px-6 lg:px-12">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
                    <div className="flex-1 space-y-12">
                        <div>
                            <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4">Contact Us</p>
                            <Heading className="text-4xl md:text-5xl font-sans font-bold text-teal mb-6">Let&apos;s Talk About Your Space.</Heading>
                            <p className="text-teal/70 max-w-lg leading-relaxed">
                                Whether you&apos;re planning your dream home or designing a new workspace, we&apos;re here to help: thoughtfully, personally, and without the fluff.
                            </p>
                        </div>

                        <ul className="space-y-8">
                            <li className="flex gap-6 items-center">
                                <span className="w-14 h-14 rounded-full bg-teal/5 flex items-center justify-center text-teal flex-shrink-0">
                                    <Mail size={24} aria-hidden="true" />
                                </span>
                                <div>
                                    <p className="text-xs uppercase tracking-widest font-bold text-teal/50 mb-1">Email Us</p>
                                    <a href={`mailto:${site.email}`} className="text-lg font-semibold text-teal hover:text-gold transition-colors break-all">{site.email}</a>
                                </div>
                            </li>

                            {site.phone && (
                                <li className="flex gap-6 items-center">
                                    <span className="w-14 h-14 rounded-full bg-teal/5 flex items-center justify-center text-teal flex-shrink-0">
                                        <Phone size={24} aria-hidden="true" />
                                    </span>
                                    <div>
                                        <p className="text-xs uppercase tracking-widest font-bold text-teal/50 mb-1">Call / WhatsApp</p>
                                        <a href={`tel:${site.phone}`} className="text-lg font-semibold text-teal hover:text-gold transition-colors">{site.phone}</a>
                                        {wa && (
                                            <a href={wa} target="_blank" rel="noopener noreferrer" className="ml-4 text-sm font-semibold text-gold underline underline-offset-4">
                                                Chat on WhatsApp
                                            </a>
                                        )}
                                    </div>
                                </li>
                            )}

                            <li className="flex gap-6 items-center">
                                <span className="w-14 h-14 rounded-full bg-teal/5 flex items-center justify-center text-teal flex-shrink-0">
                                    <MapPin size={24} aria-hidden="true" />
                                </span>
                                <div>
                                    <p className="text-xs uppercase tracking-widest font-bold text-teal/50 mb-1">We come to you</p>
                                    <p className="text-lg font-semibold text-teal">Home &amp; site visits in {serviceAreaNames.join(", ")}</p>
                                </div>
                            </li>

                            <li className="flex gap-6 items-center">
                                <span className="w-14 h-14 rounded-full bg-teal/5 flex items-center justify-center text-teal flex-shrink-0">
                                    <Clock size={24} aria-hidden="true" />
                                </span>
                                <div>
                                    <p className="text-xs uppercase tracking-widest font-bold text-teal/50 mb-1">Working Hours</p>
                                    <p className="text-lg font-semibold text-teal">{site.hours.label}</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="flex-1 w-full">
                        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-teal/5 relative">
                            <ContactForm source={source} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
