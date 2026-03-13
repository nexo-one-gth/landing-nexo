import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEXO — Tecnología con IA para asesores de Medicina Prepaga",
  description:
    "NEXO es la plataforma de IA para asesores de Medicina Prepaga. CRM personalizable, cotizador inteligente y leads de calidad para escalar tus ventas.",
  keywords: [
    "medicina prepaga",
    "CRM asesores",
    "cotizador prepaga",
    "IA ventas salud",
    "leads prepaga",
    "software asesor prepaga",
  ],
  openGraph: {
    title: "NEXO — Vendé más prepaga con IA",
    description:
      "Organizá tu cartera, automatizá tu operatoria y escalá tus ventas con herramientas de IA diseñadas para asesores de Medicina Prepaga.",
    type: "website",
    locale: "es_AR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
