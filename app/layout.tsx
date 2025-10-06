import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ImpeKble — Gestión de limpieza y lavandería para renta corta",
  description: "Planifica, ejecuta y paga por desempeño con evidencias. Integrado con Airbnb, Booking y Vrbo.",
  openGraph: {
    title: "ImpeKble — Gestión de limpieza y lavandería para renta corta",
    description: "Planifica, ejecuta y paga por desempeño con evidencias. Integrado con Airbnb, Booking y Vrbo.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-50`}>{children}</body>
    </html>
  );
}
