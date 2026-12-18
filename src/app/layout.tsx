import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { PROFILE } from "@/data/profile";
import { SiteNav } from "@/components/navigation/SiteNav";
import { EchoDock } from "@/components/assistant/EchoDock";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const SITE_URL = "https://jinix-chacko.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jinix Chacko — AI Engineer & Researcher",
    template: "%s | Jinix Chacko",
  },
  description:
    "Immersive 3D portfolio of Jinix Chacko, AI/ML Engineer and Computer Science postgraduate working across explainable AI, sports injury-risk prediction, healthcare AI and applied knowledge systems.",
  keywords: [
    "Jinix Chacko",
    "AI Engineer",
    "ML Engineer",
    "Explainable AI",
    "Sports Injury Prediction",
    "Healthcare AI",
    "RAG",
    "Portfolio",
  ],
  authors: [{ name: "Jinix Chacko", url: PROFILE.socials[1].href }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Jinix Chacko — The Digital AI Lab",
    title: "Jinix Chacko — AI Engineer & Researcher",
    description:
      "I build intelligent systems at the intersection of artificial intelligence, healthcare, sports science and engineering.",
    images: [{ url: "/images/og-cover.png", width: 1200, height: 630, alt: "Jinix Chacko" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jinix Chacko — AI Engineer & Researcher",
    description:
      "Intelligent systems at the intersection of AI, healthcare, sports science and engineering.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#F7F3EA",
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: "AI/ML Engineer",
  email: `mailto:${PROFILE.email}`,
  address: { "@type": "PostalAddress", addressLocality: PROFILE.location },
  sameAs: PROFILE.socials.map((s) => s.href),
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Mahatma Gandhi University, Kottayam",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-dvh bg-cream text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>

        <SiteNav />

        <main id="main-content" className="relative">
          {children}
        </main>

        <EchoDock />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
