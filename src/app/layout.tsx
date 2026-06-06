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
  title: "PSAistudio - SaaS Payment Platform",
  description:
    "PSAistudio provides a modern, secure, and scalable payment infrastructure for SaaS businesses. Accept subscriptions, one-time payments, and invoices with a seamless developer experience.",
  keywords: [
    "SaaS",
    "payment",
    "billing",
    "subscription",
    "PSAistudio",
    "payment platform",
    "online payments",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US">
      <head>
        <link rel="icon" href="/eo-logo-blue.svg" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
