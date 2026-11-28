import type { Metadata } from "next";
import "./globals.css";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.github.io/shiny-waffle";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "مولاک برتر | MOLAK BARTAR",
  description: "شبکه‌ای تخصصی برای آغاز گفت‌وگو دربارهٔ فروش، خرید، مشارکت و سرمایه‌گذاری ملکی.",
  applicationName: "MOLAK BARTAR",
  openGraph: {
    type: "website",
    siteName: "MOLAK BARTAR",
    title: "مولاک برتر | MOLAK BARTAR",
    description: "فرصت دقیق، مخاطب حرفه‌ای، مسیر روشن.",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/molak-bartar-mark.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}
