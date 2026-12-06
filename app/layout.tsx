import type { Metadata } from "next";
import { NavPill } from "@/components/NavPill";
import { Footer } from "@/components/Footer";
import { getSite } from "@/lib/content";
import "./globals.css";

const site = getSite();

export const metadata: Metadata = {
  title: site.seo.title,
  description: site.seo.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-neutral-950 text-ink min-h-screen">
        <NavPill links={site.nav} logo={site.logo} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
