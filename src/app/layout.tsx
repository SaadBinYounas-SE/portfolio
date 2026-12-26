import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import ContactBlock from "@/components/ContactBlock";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import { profile } from "@/data/profile";
import "./globals.css";

const grotesk = localFont({
  src: "./fonts/HostGrotesk.woff2",
  variable: "--font-grotesk",
  weight: "300 800",
  display: "swap",
});

const martian = localFont({
  src: "./fonts/MartianMono.woff2",
  variable: "--font-martian",
  weight: "100 800",
  display: "swap",
});

const title = profile.siteTitle;
const description = profile.description;

export const metadata: Metadata = {
  title: { default: title, template: "%s | Saad Bin Younas" },
  description,
  keywords: [
    "Saad Bin Younas",
    "Growth Engineer",
    "Full-Stack Engineer",
    "Programmatic SEO",
    "Next.js",
    "React",
    "NestJS",
    "TypeScript",
    "PostgreSQL",
    "Airtable",
    "N8N",
    "Make.com",
    "Retell AI",
    "Lahore",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#eef0ee",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${grotesk.variable} ${martian.variable} antialiased`}>
      <body id="top" className="flex min-h-dvh flex-col">
        <Header />
        <main id="main" className="flex-1">
          <Motion>{children}</Motion>
        </main>
        {/* Every route ends here. */}
        <ContactBlock />
        <Footer />
        <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[70] opacity-[0.11]" />
      </body>
    </html>
  );
}
