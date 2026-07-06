import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { LangProvider } from "@/context/LangContext";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Mina Zakaria — Payment Infrastructure Builder",
  description: "PSP Founder | Mobile Wallet Orchestration | Payment Gateway Architecture for High-Volume Markets"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Cairo:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
        <ThemeProvider>
          <LangProvider>
            <Navbar />
            <main>{children}</main>
          </LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
