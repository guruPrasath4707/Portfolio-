import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";

const headingFont = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const codeFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-code",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} · Full-Stack Developer & CSE (AI & ML) Student`,
    template: `%s · ${profile.name}`,
  },
  description:
    "Developer portfolio of Guru Prasath N: interactive full-stack web applications, compatibility-checked product builders, student club platforms, and AI/geospatial prototypes.",
  keywords: [
    "Guru Prasath N",
    "Full-Stack Developer",
    "Next.js Developer",
    "React Developer",
    "FastAPI",
    "TypeScript",
    "AI and ML Student",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: `${profile.name} Portfolio`,
    title: `${profile.name} · Full-Stack Developer`,
    description:
      "I build working software products, not mockups. Explore full-stack case studies including Oasis IT Store Sample, INNOV8 Club, and SIH 2026 prototypes.",
    url: profile.siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} · Full-Stack Developer`,
    description:
      "Working web applications, interactive tools, and data-driven prototypes built with Next.js, React, FastAPI, Node.js, and Python.",
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#080d1a" },
  ],
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Full-Stack Developer",
  email: `mailto:${profile.email}`,
  url: profile.siteUrl,
  sameAs: [profile.githubUrl, profile.linkedinUrl, profile.leetcodeUrl],
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Express",
    "FastAPI",
    "Python",
    "MongoDB",
    "Firebase",
  ],
};

const themeScript = `
(function() {
  try {
    var saved = localStorage.getItem('gp-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${headingFont.variable} ${bodyFont.variable} ${codeFont.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only z-50 rounded-md bg-accent px-4 py-2 text-sm font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <JsonLd data={personSchema} />
      </body>
    </html>
  );
}
