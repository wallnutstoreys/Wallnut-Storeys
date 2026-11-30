"use client";

import { ArrowRight } from "lucide-react";

export function openContactPopup() {
    window.dispatchEvent(new CustomEvent("open-contact-popup"));
}

/** Button that opens the site-wide contact popup. Usable from server components. */
export default function OpenPopupButton({
    children = "Get Free Consultation",
    className = "px-10 py-5 bg-teal text-white rounded-full font-bold inline-flex items-center gap-4 hover:bg-dark transition-all duration-300 shadow-xl hover:-translate-y-1",
    showArrow = true,
}: {
    children?: React.ReactNode;
    className?: string;
    showArrow?: boolean;
}) {
    return (
        <button type="button" onClick={openContactPopup} className={className}>
            {children} {showArrow && <ArrowRight size={20} aria-hidden="true" />}
        </button>
    );
}
