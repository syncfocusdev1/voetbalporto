import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kevin van Beek - Football Portfolio",
  description: "Professional football portfolio of Kevin van Beek - Left Winger/Striker at VV Sparta Nijkerk. View highlights, stats, and career journey.",
  keywords: ["Kevin van Beek", "football", "soccer", "portfolio", "VV Sparta Nijkerk", "left winger", "striker"],
  authors: [{ name: "Kevin van Beek" }],
  openGraph: {
    title: "Kevin van Beek - Football Portfolio",
    description: "Professional football portfolio showcasing highlights, stats, and career journey",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
