import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import CursorDot from "@/components/CursorDot";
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
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground">
        <CursorDot />
        {children}
      </body>
    </html>
  );
}
