import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: { default: "Ediflow Pro — La gestion scolaire, enfin simplifiée", template: "%s | Ediflow Pro" },
  description: "Ediflow Pro centralise la gestion des élèves, enseignants, finances, notes et documents de votre établissement scolaire.",
  applicationName: "Ediflow Pro",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: { title: "Ediflow Pro", description: "Le pilotage intelligent de votre établissement scolaire.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}