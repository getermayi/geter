import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono, Sora } from "next/font/google";
import { site } from "@/content/site";
import { Footer } from "@/components/layout/Footer";
import { Intro, IntroScript } from "@/components/layout/Intro";
import { Navbar } from "@/components/layout/Navbar";
import { UIProvider } from "@/components/layout/UIProvider";
import { Cursor } from "@/components/ui/Cursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], weight: ["600"], variable: "--font-sora", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--font-instrument", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" });

const description =
  "Geter Mayi builds AI and technology that solve real business problems: AI agents and workflow automation, mobile apps, custom software and dashboards, websites, brand and digital marketing at scale. Based in Itanagar, Arunachal Pradesh.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Geter Mayi · AI systems, software & growth for business | Itanagar",
    template: "%s · Geter Mayi",
  },
  description,
  applicationName: "Geter Mayi",
  authors: [{ name: site.name }],
  keywords: [
    "Geter Mayi",
    "AI agents",
    "agentic AI",
    "workflow automation",
    "mobile app development",
    "custom software",
    "business growth",
    "Itanagar",
    "Arunachal Pradesh",
    "Northeast India",
    "branding",
    "website",
    "Meta ads",
    "WhatsApp booking",
    "automation",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Geter Mayi",
    title: "Geter Mayi · AI systems, software & growth for business",
    description,
  },
  twitter: { card: "summary_large_image", title: "Geter Mayi · AI systems, software & growth for business", description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#F6F5F1",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  description,
  url: site.url,
  email: `mailto:${site.email}`,
  telephone: site.phone.replace(/\s/g, ""),
  address: { "@type": "PostalAddress", addressLocality: "Itanagar", addressRegion: "Arunachal Pradesh", addressCountry: "IN" },
  knowsAbout: ["Agentic AI", "AI agents", "Workflow automation", "Mobile app development", "Custom software", "Dashboards", "Web development", "Branding", "Digital marketing"],
  sameAs: [site.instagram, site.linkedin].filter((u) => !u.includes("TODO")),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sora.variable} ${inter.variable} ${instrument.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <IntroScript />
        <Intro />
        <a
          href="#main"
          className="fixed left-4 top-3 z-[200] -translate-y-24 rounded-lg bg-ink px-4 py-3 font-medium text-white focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <ScrollProgress />
        <Cursor />
        <UIProvider>
          <Navbar />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </UIProvider>
        <script
          type="application/ld+json"
          // JSON-LD is the only allowed use of dangerouslySetInnerHTML.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\" + "u003c") }}
        />
      </body>
    </html>
  );
}
