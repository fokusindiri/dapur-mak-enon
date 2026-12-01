
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Geist, Geist_Mono } from "next/font/google";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Providers from "@/components/cart/Providers";

import { business } from "@/config/business";
import { branding } from "@/config/branding";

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
  title: {
    default: business.name,
    template: `%s | ${business.name}`,
  },
  description: business.description,
  applicationName: business.name,
  icons: {
    icon: business.favicon,
  },
};

const themeStyles = {
  "--color-primary": branding.colors.primary,
  "--color-secondary": branding.colors.secondary,
  "--color-background": branding.colors.background,
  "--color-foreground": branding.colors.text,
  "--color-muted": branding.colors.muted,
  "--color-border": branding.colors.border,
  "--radius-card": branding.style.cardRadius,
  "--radius-button": branding.style.buttonRadius,
  fontFamily: branding.typography.fontFamily,
} as CSSProperties;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className="flex min-h-full flex-col"
        style={themeStyles}
      >
        <Providers>
          <Navbar />

          <main className="flex-1">
            {children}
          </main>

          <Footer />
        </Providers>
      </body>
    </html>
  );
}
