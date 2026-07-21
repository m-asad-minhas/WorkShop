import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { CartProvider } from "@/context/CartContext";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Atelier Design | Interior Architecture",
  description: "Premium interior design services and curated luxury furnishings.",
};

import prisma from "@/lib/prisma";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let themeSettings = null;
  try {
    themeSettings = await prisma.themeSettings.findFirst();
  } catch (error) {
    console.error("Failed to load theme settings:", error);
  }

  const isDark = themeSettings?.theme === "DARK";
  
  // Theme Variables
  const primaryColor = themeSettings?.buttonColorPrimary || "#8a7a6b";
  const hoverColor = themeSettings?.buttonColorHover || "#6b5c50";
  const bgColor = isDark ? "#1a1a1a" : "#faf9f6";
  const fgColor = isDark ? "#faf9f6" : "#2c2a29";
  const cardBgColor = isDark ? "rgba(40, 40, 40, 0.85)" : "rgba(255, 255, 255, 0.85)";

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{
          __html: `
            :root {
              --background: ${bgColor};
              --foreground: ${fgColor};
              --primary: ${primaryColor};
              --primary-hover: ${hoverColor};
              --card-bg: ${cardBgColor};
            }
          `
        }} />
      </head>
      <body className={`${outfit.variable} animate-fade-in`} suppressHydrationWarning>
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
