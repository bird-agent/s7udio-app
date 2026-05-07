import type { Metadata } from "next";
import { NavPill } from "@/components/NavPill";
import { Footer } from "@/components/Footer";
import { agency } from "@/data/agency";
import "./globals.css";

export const metadata: Metadata = {
  title: `${agency.name} — SaaS built with experts`,
  description:
    "We turn expert knowledge into vertical SaaS. Long-term partnership, joint build, shared recurring revenue.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-neutral-950 text-ink min-h-screen">
        <NavPill />
        {children}
        <Footer />
      </body>
    </html>
  );
}
