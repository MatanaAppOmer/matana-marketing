import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.matana-il.com"),
  title: "MATANA — Employee Experience Platform",
  description:
    "MATANA is an Employee Experience Platform that helps HR teams manage gifts, perks, events, and employee engagement in one unified system.",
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
    title: "MATANA — Employee Experience Platform",
    description:
      "Manage employee gifts, perks, events, and engagement in one beautiful platform.",
    url: "https://www.matana-il.com",
    siteName: "MATANA",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "MATANA — Employee Experience Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MATANA — Employee Experience Platform",
    description:
      "Manage employee gifts, perks, events, and engagement in one unified system.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} antialiased`}>{children}</body>
    </html>
  );
}
