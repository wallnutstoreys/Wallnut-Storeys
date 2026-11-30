"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { serviceAreaNames } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

const SPACE_TYPES = ["Home (Ghar)", "Office (Daftar)", "Retail / Showroom", "Hospitality", "Other"];
const CITY_OPTIONS = [...serviceAreaNames, "Other"];

type Status = "idle" | "loading" | "success" | "error";

const emptyForm = {
    name: "",
    phone: "",
    email: "",
    spaceType: SPACE_TYPES[0],
    city: CITY_OPTIONS[0],
    message: "",
    company: "", // honeypot: real visitors never see or fill this
};

/**
 * Shared enquiry form used on the Contact section/page and in the popup.
 * `source` is sent to the API so you know where each lead came from.
 */
export default function ContactForm({
    source,
    compact = false,
    submitLabel = "Start the Conversation",
    onSuccess,
}: {
    source: string;
    compact?: boolean;
    submitLabel?: string;
    onSuccess?: () => void;
}) {
    const uid = useId();
    const [form, setForm] = useState(emptyForm);
    const [status, setStatus] = useState<Status>("idle");
    const [errorMsg, setErrorMsg] = useState("");

    const set = (key: keyof typeof emptyForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
        setForm((f) => ({ ...f, [key]: e.target.value }));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        setErrorMsg("");

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...form, source }),
            });
            const data = await res.json().catch(() => ({}));

            if (res.ok) {
                setStatus("success");
                setForm(emptyForm);
                trackEvent("generate_lead", { form_source: source, space_type: form.spaceType, city: form.city });
                onSuccess?.();
            } else {
                setStatus("error");
                setErrorMsg(data?.error || "Something went wrong. Please try again.");
            }
        } catch {
            setStatus("error");
            setErrorMsg("Something went wrong. Please check your connection and try again.");
        }
    };

    const label = compact
        ? "text-[10px] uppercase tracking-widest font-bold text-black"
        : "text-xs uppercase tracking-widest font-bold text-black";
    const input = `w-full border-b border-teal/20 ${compact ? "py-2 text-sm" : "py-3"} focus:outline-none focus:border-gold transition-colors text-black placeholder:text-black/30 bg-transparent`;
    const gap = compact ? "space-y-5" : "space-y-8";
    const id = (name: string) => `${uid}-${name}`;

    if (status === "success") {
        return (
            <div role="status" className="text-center py-10">
                <p className="text-gold uppercase tracking-[0.3em] font-semibold text-xs mb-3">Thank you</p>
                <p className="text-2xl font-bold text-teal mb-3">We&apos;ve received your details.</p>
                <p className="text-teal/60 text-sm">Our team will get in touch within 24 to 48 hours. A confirmation is on its way to your inbox.</p>
                <button type="button" onClick={() => setStatus("idle")} className="mt-8 text-xs uppercase tracking-widest font-bold text-teal underline underline-offset-4">
                    Send another enquiry
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className={gap}>
            <div className={`grid grid-cols-1 ${compact ? "" : "md:grid-cols-2"} ${compact ? "gap-5" : "gap-8"}`}>
                <div className="space-y-2">
                    <label htmlFor={id("name")} className={label}>Name</label>
                    <input id={id("name")} name="name" required autoComplete="name" maxLength={100} value={form.name} onChange={set("name")} type="text" className={input} placeholder="Your name" />
                </div>
                <div className="space-y-2">
                    <label htmlFor={id("phone")} className={label}>Phone / WhatsApp</label>
                    <input id={id("phone")} name="phone" required autoComplete="tel" inputMode="tel" pattern="[0-9+\-\s()]{8,20}" value={form.phone} onChange={set("phone")} type="tel" className={input} placeholder="+91 XXXXX XXXXX" />
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor={id("email")} className={label}>Email</label>
                <input id={id("email")} name="email" required autoComplete="email" maxLength={150} value={form.email} onChange={set("email")} type="email" className={input} placeholder="your@email.com" />
            </div>

            <div className={`grid grid-cols-2 ${compact ? "gap-4" : "gap-8"}`}>
                <div className="space-y-2">
                    <label htmlFor={id("spaceType")} className={label}>Type of space</label>
                    <select id={id("spaceType")} name="spaceType" value={form.spaceType} onChange={set("spaceType")} className={input}>
                        {SPACE_TYPES.map((t) => <option key={t}>{t}</option>)}
                    </select>
                </div>
                <div className="space-y-2">
                    <label htmlFor={id("city")} className={label}>City</label>
                    <select id={id("city")} name="city" value={form.city} onChange={set("city")} className={input}>
                        {CITY_OPTIONS.map((c) => <option key={c}>{c}</option>)}
                    </select>
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor={id("message")} className={label}>Tell us a bit about your space</label>
                <textarea id={id("message")} name="message" maxLength={2000} value={form.message} onChange={set("message")} className={`${input} resize-none ${compact ? "h-20" : "h-24"}`} placeholder="Optional: BHK, possession date, area, what you have in mind…" />
            </div>

            {/* Honeypot field, hidden from people and screen readers */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor={id("company")}>Company</label>
                <input id={id("company")} name="company" tabIndex={-1} autoComplete="off" value={form.company} onChange={set("company")} />
            </div>

            <button
                type="submit"
                disabled={status === "loading"}
                className={`w-full bg-teal text-white ${compact ? "py-4 text-sm uppercase tracking-widest" : "py-5"} rounded-full font-bold hover:bg-dark transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-teal/10`}
            >
                {status === "loading" ? "Sending…" : submitLabel}
            </button>

            {status === "error" && (
                <p role="alert" className="text-red-600 text-xs text-center uppercase tracking-widest font-bold">{errorMsg}</p>
            )}

            <p className="text-[11px] text-black/40 text-center">
                By submitting, you agree to be contacted about your enquiry. See our{" "}
                <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.
            </p>
        </form>
    );
}
