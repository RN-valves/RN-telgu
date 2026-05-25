import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

import { LanguageProvider } from "@/context/LanguageContext";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "RN Valves & Faucets | Premium Quality Bathroom Fittings",
  description: "Discover our exclusive range of high-grade engineering polymer, CP faucets, ball valves, and bathroom accessories. Built for long life.",
  keywords: "RN Valves, Faucets, PTMT, CP Faucets, Ball Valves, Bathroom Fittings, India",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="te" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${playfair.variable} antialiased text-gray-900`} suppressHydrationWarning>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
