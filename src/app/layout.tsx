import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Beacon Teksol - AI Integration | Web Development | Enterprise Solutions",
  description:
    "Beacon Teksol builds intelligent enterprise solutions — websites, web applications, AI chatbots, knowledge bases, vector databases, and voice AI systems that help businesses Innovate, Integrate, and Elevate.",
  keywords:
    "AI Integration, Enterprise AI, Knowledge Base, Vector Database, AI Chatbot, Voice AI, Web Development, Web Applications",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${GeistSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
