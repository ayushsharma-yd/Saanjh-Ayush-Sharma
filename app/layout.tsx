import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "./components/Navbar";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saanjh — Atelier of Indian Ethnic Wear",
  description:
    "Handwoven sarees, bridal lehengas, and occasion wear, crafted for the modern wardrobe.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-muted mt-24">
          <div className="max-w-site mx-auto px-6 py-12 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-display text-xl tracking-wide text-wine">
              Saanjh
            </span>
            <p className="text-sm text-muted-text">
              Crafted in India · A demo storefront · {new Date().getFullYear()}
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
