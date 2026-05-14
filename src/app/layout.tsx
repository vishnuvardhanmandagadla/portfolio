import type { Metadata } from "next";
import { Geist, Geist_Mono, Lilita_One, Caveat } from "next/font/google";
import CursorDot from "@/components/CursorDot";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Display font for the massive name treatment — matches v1's hero feel.
const lilitaOne = Lilita_One({
  weight: "400",
  variable: "--font-display",
  subsets: ["latin"],
});

// Handwritten accent — for quotes/eyebrows where appropriate.
const caveat = Caveat({
  weight: "700",
  variable: "--font-script",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vishnu Vardhan — AI Automation Engineer",
  description:
    "I ship production AI systems — RAG pipelines, fine-tuned LLMs, and n8n automations that replace real workflows.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${lilitaOne.variable} ${caveat.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-background text-foreground">
        <CursorDot />
        <SiteNav />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
