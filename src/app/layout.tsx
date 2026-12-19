import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import { inter, interTight } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} ${siteConfig.brandLine} | Mustang treks with ${siteConfig.contact.name}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: `${siteConfig.name} ${siteConfig.brandLine}`,
    locale: "en",
  },
};

export const viewport: Viewport = {
  themeColor: "#1f3a2e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${interTight.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
