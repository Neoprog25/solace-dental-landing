import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", axes: ["SOFT", "opsz"] });

export const metadata: Metadata = {
  title: "Solace Dental Studio — Calm, modern dentistry in Portland",
  description: "Gentle check-ups, whitening, clear aligners and implants. Book online in 60 seconds.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${fraunces.variable} scroll-smooth`}>
      <body className="bg-sand-50 font-sans text-night antialiased">{children}</body>
    </html>
  );
}
