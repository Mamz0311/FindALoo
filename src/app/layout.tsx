import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FindALoo — Find Toilets in Bengaluru",
  description:
    "Find public and paid toilets across Bengaluru city. Search by area, filter by type, and get directions instantly. Nature calls, FindALoo answers.",
  keywords: [
    "FindALoo",
    "toilet finder",
    "Bengaluru toilets",
    "public toilets Bengaluru",
    "restroom finder",
    "washroom Bangalore",
    "BBMP toilet",
    "Namma Metro toilet",
  ],
  authors: [{ name: "FindALoo Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "FindALoo — Find Toilets in Bengaluru",
    description:
      "Find public and paid toilets across Bengaluru city. Nature calls, FindALoo answers.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FindALoo — Find Toilets in Bengaluru",
    description:
      "Find public and paid toilets across Bengaluru city. Nature calls, FindALoo answers.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
