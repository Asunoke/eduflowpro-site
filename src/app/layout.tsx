import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const description = "Eduflow Pro est un logiciel de gestion scolaire qui aide les établissements à organiser les élèves, familles, classes, équipes, frais de scolarité, paiements, notes, bulletins et documents dans un environnement unifié.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Eduflow Pro | Logiciel de gestion scolaire",
    template: "%s | Eduflow Pro",
  },
  description,
  applicationName: "Eduflow Pro",
  category: "education",
  creator: "Florynx Labs",
  publisher: "Florynx Labs",
  keywords: [
    "Eduflow Pro", "logiciel de gestion scolaire", "logiciel école Mali",
    "gestion établissement scolaire", "gestion élèves et parents",
    "gestion frais de scolarité", "facturation scolaire", "paiement scolaire",
    "notes et bulletins", "logiciel école Afrique", "school management software",
    "gestion établissement Bamako", "logiciel scolaire francophone",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, maxImagePreview: "large", maxSnippet: -1, maxVideoPreview: -1 },
  },
  openGraph: {
    title: "Eduflow Pro — Le pilotage scolaire, plus clair",
    description,
    siteName: "Eduflow Pro",
    locale: "fr_FR",
    type: "website",
    url: siteUrl,
  },
  icons: {
    icon: [{ url: "/eduflow-pro-logo.svg", type: "image/svg+xml" }],
    shortcut: "/eduflow-pro-logo.svg",
    apple: "/eduflow-pro-logo.svg",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eduflow Pro | Logiciel de gestion scolaire",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f8fc" },
    { media: "(prefers-color-scheme: dark)", color: "#102943" },
  ],
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Florynx Labs",

};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Eduflow Pro",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Windows",
  description,
  softwareHelp: siteUrl + "/contact",
  publisher: { "@type": "Organization", name: "Florynx Labs" },
  inLanguage: "fr",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Eduflow Pro",
  url: siteUrl,
  inLanguage: "fr",
  publisher: { "@type": "Organization", name: "Florynx Labs" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
    <SiteHeader />{children}<SiteFooter />
  </body></html>;
}
