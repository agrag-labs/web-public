/**
 * Root layout for the marketing site.
 * @module @agrag-labs/marketing-web
 */
import type { Metadata } from "next";
import { getBrandConfig } from "@/lib/brand";
import { BrandProvider } from "@/components/brand/BrandConfig";
import "./globals.css";

export function generateMetadata(): Metadata {
  const brand = getBrandConfig();
  return {
    title: brand.serviceName,
    description: brand.description,
    metadataBase: new URL(`https://${brand.primaryDomain}`),
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const brand = getBrandConfig();
  return (
    <html lang="en">
      <body>
        <BrandProvider config={brand}>{children}</BrandProvider>
      </body>
    </html>
  );
}
