import type { Metadata } from "next";
import { NavPill } from "@/components/NavPill";
import { Footer } from "@/components/Footer";
import { agency } from "@/data/agency";
import "./globals.css";

export const metadata: Metadata = {
  title: `${agency.name} — Sua agência digital`,
  description: "Estúdio independente de design e tecnologia.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-bg text-ink min-h-screen">
        <NavPill />
        {children}
        <Footer />
      </body>
    </html>
  );
}
