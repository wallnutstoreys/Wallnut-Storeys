import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    poweredByHeader: false,
    images: {
        formats: ["image/avif", "image/webp"],
    },
    async redirects() {
        return [
            // Old in-page anchors that now have their own pages
            { source: "/about-us", destination: "/about", permanent: true },
            { source: "/contact-us", destination: "/contact", permanent: true },
            { source: "/residential", destination: "/ghar", permanent: true },
            { source: "/commercial", destination: "/daftar", permanent: true },
        ];
    },
};

export default nextConfig;
