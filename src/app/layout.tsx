import type { Metadata } from "next";
import { Outfit, Roboto_Mono } from "next/font/google";
import "./app.css";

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

export const metadata: Metadata = {
  title: "Wallnut Storeys : Where Walls Tell Storeys",
  description: "Premium interior design studio specializing in bespoke residential and commercial spaces.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.variable} ${robotoMono.variable} antialiased font-sans`}>
        {children}
      </body>
    </html>
  );
}
