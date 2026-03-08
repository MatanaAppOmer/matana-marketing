import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MATANA — The Employee Experience Platform",
  description:
    "MATANA is the employee experience platform for HR and EX teams. Manage gifts, perks, events, clubs, budgets, and employee engagement from one powerful platform — with a beautiful mobile app for every employee.",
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
    title: "MATANA — The Employee Experience Platform",
    description:
      "One platform that brings together gifts, perks, events, clubs, and budget management — with a powerful dashboard for HR teams and a beautiful mobile app for employees.",
    siteName: "MATANA",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MATANA — The Employee Experience Platform",
    description:
      "Managed by HR teams. Loved by every employee. One platform for perks, gifts, events, and engagement.",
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
