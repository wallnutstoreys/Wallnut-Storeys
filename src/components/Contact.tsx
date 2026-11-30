"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        spaceType: "Residential (Ghar)",
        message: ""
    });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus("success");
                setFormData({ name: "", phone: "", email: "", spaceType: "Residential (Ghar)", message: "" });
            } else {
                setStatus("error");
            }
        } catch (error) {
            console.error("Submission Error:", error);
            setStatus("error");
        }
    };

    return (
        <section id="contact" className="py-24 bg-cream relative">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

                    {/* Left Column: Contact Details */}
                    <div className="flex-1 space-y-12">
                        <div>
                            <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-4">Contact Us</p>
                            <h2 className="text-4xl md:text-5xl font-sans font-bold text-teal mb-6">Let’s Talk About Your Space.</h2>
                            <p className="text-teal/60 max-w-lg leading-relaxed">
                                Whether you’re planning your dream home or designing a new workspace, we’re here to help — thoughtfully, personally, and without the fluff.
                            </p>
                        </div>

                        <div className="space-y-8">
                            <div className="flex gap-6 items-center">
                                <div className="w-14 h-14 rounded-full bg-teal/5 flex items-center justify-center text-teal">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-widest font-bold text-teal/40 mb-1">Email Us</p>
                                    <p className="text-lg font-semibold text-teal">contact@wallnutstoreys.com</p>
                                </div>
                            </div>

                            <div className="flex gap-6 items-center">
                                <div className="w-14 h-14 rounded-full bg-teal/5 flex items-center justify-center text-teal">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-widest font-bold text-teal/40 mb-1">Registerd Office Address</p>
                                    <p className="text-lg font-semibold text-teal">Sector 11, Gurugram, Haryana, India</p>
                                </div>
                            </div>
                        </div>

                        {/* Optional branding/tagline */}
                        <div className="pt-8 border-t border-teal/10">
                            <p className="text-teal/30 italic font-serif text-lg italic">
                                "Designing spaces that feel like home, and work like an office."
                            </p>
                        </div>
                    </div>

                    {/* Right Column: Form */}
                    <div className="flex-1 w-full">
                        <motion.form
                            onSubmit={handleSubmit}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-teal/5"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-bold text-black">Name</label>
                                    <input
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        type="text"
                                        className="w-full border-b border-teal/20 py-3 focus:outline-none focus:border-gold transition-colors text-black placeholder:text-black/30"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-bold text-black">Phone Number</label>
                                    <input
                                        required
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        type="tel"
                                        className="w-full border-b border-teal/20 py-3 focus:outline-none focus:border-gold transition-colors text-black placeholder:text-black/30"
                                        placeholder="+91 XXXXX XXXXX"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-8 mb-8">
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-bold text-black">Email</label>
                                    <input
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        type="email"
                                        className="w-full border-b border-teal/20 py-3 focus:outline-none focus:border-gold transition-colors text-black placeholder:text-black/30"
                                        placeholder="your@email.com"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-8 mb-8">
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-bold text-black">Type of Space</label>
                                    <select
                                        value={formData.spaceType}
                                        onChange={(e) => setFormData({ ...formData, spaceType: e.target.value })}
                                        className="w-full border-b border-teal/20 py-3 focus:outline-none focus:border-gold transition-colors text-black bg-transparent"
                                    >
                                        <option>Residential (Ghar)</option>
                                        <option>Commercial (Daftar)</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                            </div>

                            <div className="mb-10 space-y-2">
                                <label className="text-xs uppercase tracking-widest font-bold text-black">Tell us a bit about your space</label>
                                <textarea
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full border-b border-teal/20 py-3 focus:outline-none focus:border-gold transition-colors text-black placeholder:text-black/30 resize-none h-24"
                                    placeholder="Optional details..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={status === "loading"}
                                className="w-full bg-teal text-white py-5 rounded-full font-bold hover:bg-dark transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-teal/10 hover:-translate-y-1"
                            >
                                {status === "loading" ? "Sending Request..." : status === "success" ? "Message Sent!" : "Start My Project"}
                            </button>

                            {status === "error" && (
                                <p className="text-red-500 text-xs text-center mt-4 uppercase tracking-widest font-bold">Something went wrong. Please try again.</p>
                            )}
                        </motion.form>
                    </div>
                </div>
            </div>
        </section>
    );
}
