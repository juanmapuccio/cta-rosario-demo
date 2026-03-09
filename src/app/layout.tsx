import type { Metadata } from "next";
import { Josefin_Sans, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const josefin = Josefin_Sans({
  variable: "--font-playfair", // Keep the generic variable name 'playfair' so global CSS mapping 'var(--font-playfair)' works automatically
  subsets: ["latin"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CTA Regional Rosario",
  description: "Central de Trabajadores de la Argentina, seccional Regional Rosario. Somos un sindicato autónomo de los gobiernos y los patrones en defensa de los derechos de la clase trabajadora.",
  keywords: ["CTA", "Rosario", "Sindicato", "Trabajadores", "Gremio", "ATE", "AMSAFE"],
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://ctarosario.org.ar",
    siteName: "CTA Regional Rosario",
    title: "CTA Regional Rosario",
    description: "Autonomía de los gobiernos, los patrones y los partidos políticos.",
    images: [
      {
        url: "https://ctarosario.org.ar/images/logo-cta-a-blanco-sombra-512px.png",
        width: 800,
        height: 600,
        alt: "Logo CTA Autónoma Regional Rosario",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CTA Regional Rosario",
    description: "En defensa de los derechos de la clase trabajadora.",
    images: ["https://ctarosario.org.ar/images/logo-cta-a-blanco-sombra-512px.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${josefin.variable} ${sourceSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
