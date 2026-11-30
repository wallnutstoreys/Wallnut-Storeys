"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import ContactForm from "./ContactForm";

const SEEN_KEY = "ws_popup_seen";

/**
 * Site-wide enquiry popup (mounted once in the root layout).
 *
 * - Opens manually from any "Let's Talk" / consultation button (event: "open-contact-popup").
 * - Opens automatically at most once per browser session, only after the visitor has
 *   scrolled 60% of a page or spent 25 seconds on it. It never pops up on arrival, which
 *   keeps us clear of Google's intrusive-interstitial penalty on mobile.
 * - Never auto-opens on the contact page.
 */
export default function ContactPopup() {
    const pathname = usePathname();
    const [isVisible, setIsVisible] = useState(false);
    const dialogRef = useRef<HTMLDivElement>(null);
    const lastFocused = useRef<HTMLElement | null>(null);

    const open = useCallback(() => {
        lastFocused.current = document.activeElement as HTMLElement | null;
        setIsVisible(true);
        try {
            sessionStorage.setItem(SEEN_KEY, "1");
        } catch {
            /* storage unavailable */
        }
    }, []);

    const close = useCallback(() => {
        setIsVisible(false);
        lastFocused.current?.focus?.();
    }, []);

    // Manual trigger from any page
    useEffect(() => {
        window.addEventListener("open-contact-popup", open);
        return () => window.removeEventListener("open-contact-popup", open);
    }, [open]);

    // Automatic trigger (once per session)
    useEffect(() => {
        if (pathname === "/contact") return;
        let seen = false;
        try {
            seen = sessionStorage.getItem(SEEN_KEY) === "1";
        } catch {
            seen = true;
        }
        if (seen) return;

        let fired = false;
        const fire = () => {
            if (fired) return;
            fired = true;
            open();
            cleanup();
        };
        const onScroll = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            if (max > 0 && window.scrollY / max > 0.6) fire();
        };
        const timer = window.setTimeout(fire, 25000);
        window.addEventListener("scroll", onScroll, { passive: true });
        function cleanup() {
            window.clearTimeout(timer);
            window.removeEventListener("scroll", onScroll);
        }
        return cleanup;
    }, [pathname, open]);

    // Escape to close, keep focus inside the dialog, lock background scroll
    useEffect(() => {
        if (!isVisible) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const t = window.setTimeout(() => dialogRef.current?.querySelector<HTMLElement>("input")?.focus(), 50);

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close();
            if (e.key === "Tab" && dialogRef.current) {
                const items = dialogRef.current.querySelectorAll<HTMLElement>(
                    'a[href], button:not([disabled]), input:not([tabindex="-1"]), select, textarea'
                );
                if (!items.length) return;
                const first = items[0];
                const last = items[items.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };
        document.addEventListener("keydown", onKey);
        return () => {
            window.clearTimeout(t);
            document.body.style.overflow = prevOverflow;
            document.removeEventListener("keydown", onKey);
        };
    }, [isVisible, close]);

    return (
        <AnimatePresence>
            {isVisible && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={close}
                        className="absolute inset-0 bg-dark/60 backdrop-blur-sm"
                        aria-hidden="true"
                    />

                    <motion.div
                        ref={dialogRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="contact-popup-title"
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-white rounded-3xl shadow-2xl"
                    >
                        <button
                            type="button"
                            onClick={close}
                            aria-label="Close"
                            className="absolute top-4 right-4 text-teal/40 hover:text-teal transition-colors"
                        >
                            <X size={24} aria-hidden="true" />
                        </button>

                        <div className="p-7 md:p-10">
                            <div className="text-center mb-7">
                                <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-3">Free consultation</p>
                                <p id="contact-popup-title" className="text-3xl font-sans font-bold text-teal mb-3">
                                    Let&apos;s Start Your Journey
                                </p>
                                <p className="text-teal/60 text-sm">
                                    Share a few details and we&apos;ll arrange a home visit or call at a time that suits you.
                                </p>
                            </div>
                            <ContactForm source={`Popup (${pathname})`} compact submitLabel="Get Started" />
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
