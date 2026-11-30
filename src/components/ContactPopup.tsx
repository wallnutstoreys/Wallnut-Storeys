"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function ContactPopup() {
    const [isVisible, setIsVisible] = useState(false);
    const [hasTriggered, setHasTriggered] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        spaceType: "Residential (Ghar)",
        message: ""
    });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    useEffect(() => {
        // 1. Initial trigger after 3 seconds on reload
        const timer = setTimeout(() => {
            if (!hasTriggered) {
                setIsVisible(true);
                setHasTriggered(true);
            }
        }, 3000);

        // 2. Scroll trigger for Commercial section
        const handleScroll = () => {
            const section = document.getElementById("daftar");
            if (section && !hasTriggered) {
                const rect = section.getBoundingClientRect();
                if (rect.bottom < 0) {
                    setIsVisible(true);
                    setHasTriggered(true);
                }
            }
        };

        // 3. Manual trigger
        const handleManualTrigger = () => {
            setIsVisible(true);
        };

        window.addEventListener("scroll", handleScroll);
        window.addEventListener("open-contact-popup", handleManualTrigger);

        return () => {
            clearTimeout(timer);
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("open-contact-popup", handleManualTrigger);
        };
    }, [hasTriggered]);

    const closePopup = () => {
        setIsVisible(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...formData, spaceType: "Inquiry from Popup" }),
            });

            if (response.ok) {
                setStatus("success");
                setTimeout(closePopup, 1500);
            } else {
                setStatus("error");
            }
        } catch (error) {
            console.error("Popup Submission Error:", error);
            setStatus("error");
        }
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closePopup}
                        className="absolute inset-0 bg-dark/60 backdrop-blur-sm"
                    />

                    {/* Popup Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl"
                    >
                        {/* Close Button */}
                        <button
                            onClick={closePopup}
                            className="absolute top-4 right-4 text-teal/40 hover:text-teal transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <div className="p-8 md:p-10">
                            <div className="text-center mb-8">
                                <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-3">Welcome</p>
                                <h2 className="text-3xl font-sans font-bold text-teal mb-3">Let’s Start Your Journey</h2>
                                <p className="text-teal/60 text-sm">
                                    Drop your details below and we'll help you design your dream space.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-black">Name</label>
                                    <input 
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        type="text" 
                                        className="w-full border-b border-teal/20 py-2 focus:outline-none focus:border-gold transition-colors text-black placeholder:text-teal/30 text-sm" 
                                        placeholder="Your Name" 
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-black">Phone Number</label>
                                    <input 
                                        required
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        type="tel" 
                                        className="w-full border-b border-teal/20 py-2 focus:outline-none focus:border-gold transition-colors text-black placeholder:text-teal/30 text-sm" 
                                        placeholder="+91 XXXXX XXXXX" 
                                    />
                                </div>

                                <div style={{ display: 'flex', gap: '16px' }}>
                                    <div className="space-y-2 flex-1">
                                        <label className="text-[10px] uppercase tracking-widest font-bold text-black">Email</label>
                                        <input 
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            type="email" 
                                            className="w-full border-b border-teal/20 py-2 focus:outline-none focus:border-gold transition-colors text-black placeholder:text-teal/30 text-sm" 
                                            placeholder="your@email.com" 
                                        />
                                    </div>

                                    <div className="space-y-2 flex-1">
                                        <label className="text-[10px] uppercase tracking-widest font-bold text-black">Space Type</label>
                                        <select 
                                            value={formData.spaceType}
                                            onChange={(e) => setFormData({ ...formData, spaceType: e.target.value })}
                                            className="w-full border-b border-teal/20 py-2 focus:outline-none focus:border-gold transition-colors text-black text-sm bg-transparent"
                                        >
                                            <option>Residential (Ghar)</option>
                                            <option>Commercial (Daftar)</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-black">Tell us a bit about your space</label>
                                    <textarea 
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full border-b border-teal/20 py-2 focus:outline-none focus:border-gold transition-colors text-black placeholder:text-teal/30 text-sm resize-none h-20" 
                                        placeholder="Optional details..." 
                                    />
                                </div>

                                <button 
                                    type="submit" 
                                    disabled={status === "loading"}
                                    className="w-full bg-teal text-white py-4 rounded-full font-bold hover:bg-dark transition-colors duration-300 mt-2 text-sm uppercase tracking-widest disabled:opacity-50"
                                >
                                    {status === "loading" ? "Sending..." : status === "success" ? "Message Sent!" : "Get Started"}
                                </button>

                                {status === "error" && (
                                    <p className="text-red-500 text-[10px] text-center mt-2 uppercase tracking-widest font-bold">Error sending message.</p>
                                )}
                            </form>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
