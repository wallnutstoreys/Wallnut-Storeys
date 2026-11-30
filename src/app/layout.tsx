import type { Metadata, Viewport } from "next";
import { Outfit, Roboto_Mono } from "next/font/google";
import "./app.css";
import { site } from "@/lib/site";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Analytics from "@/components/Analytics";
import ContactPopup from "@/components/ContactPopup";
import WhatsAppButton from "@/components/WhatsAppButton";

const outfit = Outfit({
    subsets: ["latin"],
    variable: "--font-sans",
    display: "swap",
});

const robotoMono = Roboto_Mono({
    subsets: ["latin"],
    variable: "--font-mono",
    display: "swap",
});

const defaultTitle = "Interior Designers in Gurugram & Delhi NCR | Wallnut Storeys";
const defaultDescription =
    "Wallnut Storeys is a Gurugram-based interior design, architecture and turnkey studio. Personalised homes and workspaces across Delhi, Noida, Ghaziabad, Faridabad, Agra and Chandigarh.";

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: {
        default: defaultTitle,
        template: `%s | ${site.name}`,
    },
    description: defaultDescription,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    category: "Interior Design",
    formatDetection: { telephone: true, email: true, address: false },
    alternates: { canonical: "/" },
    openGraph: {
        type: "website",
        locale: "en_IN",
        siteName: site.name,
        url: "/",
        title: defaultTitle,
        description: defaultDescription,
        images: [{ url: "/images/og-default.jpg", width: 1200, height: 630, alt: "Wallnut Storeys – Interior Design, Architecture & Turnkey Projects" }],
    },
    twitter: {
        card: "summary_large_image",
        title: defaultTitle,
        description: defaultDescription,
        images: ["/images/og-default.jpg"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    // Icons come from the file conventions in src/app: favicon.ico, icon.svg, apple-icon.png
    verification: {
        // Set NEXT_PUBLIC_GSC_VERIFICATION to the content value of Google Search Console's HTML tag
        google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
    },
};

export const viewport: Viewport = {
    themeColor: "#0B3944",
    width: "device-width",
    initialScale: 1,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en-IN" className="scroll-smooth">
            <body className={`${outfit.variable} ${robotoMono.variable} antialiased font-sans`}>
                <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
                {children}
                <ContactPopup />
                <WhatsAppButton />
                <Analytics />
            </body>
        </html>
    );
}
