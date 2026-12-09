import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.matana-il.com"),
  title: "MATANA – Employee Experience Platform",
  description:
    "MATANA helps companies manage employee gifts, perks, events, and wellbeing budgets in one unified employee experience platform.",
  keywords: [
    "employee experience platform",
    "employee perks management",
    "HR platform",
    "employee engagement software",
    "employee gifts",
    "employee wallet",
    "EX platform",
    "employee value platform",
  ],
  openGraph: {
    title: "MATANA – Employee Experience Platform",
    description:
      "MATANA helps companies manage employee gifts, perks, events, and wellbeing budgets in one unified employee experience platform.",
    url: "https://www.matana-il.com",
    siteName: "MATANA",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "MATANA – Employee Experience Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MATANA – Employee Experience Platform",
    description:
      "MATANA helps companies manage employee gifts, perks, events, and wellbeing budgets in one unified employee experience platform.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} antialiased`}>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
