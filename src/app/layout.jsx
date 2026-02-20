import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./_components/Navbar";

import { Playfair } from "next/font/google";
import { ModalProvider } from "./context/ModalContext";
import Footer from "./_components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Apex Meridian | Tier-1 Strategic Advisory for Private Equity & Growth CEOs",
  description: "Premier strategic advisory firm providing M&A transaction advisory, corporate transformation, and growth strategy for private equity firms, corporate innovation teams, and growth-focused CEOs.",
  keywords: ["strategic advisory", "private equity advisory", "M&A advisory", "corporate transformation", "growth strategy", "Apex Meridian", "business consulting Dubai"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ModalProvider>
          <div className="relative">
            <Navbar />
            {children}
            <Footer />
          </div>
        </ModalProvider>
      </body>
    </html>
  );
}
