import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  variable: "--font-rajdhani",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Google Antigravity — Agent-First AI IDE",
  description:
    "Experience liftoff with Google Antigravity — the next-generation, agent-first AI-powered development platform. Powered by Gemini 3 Pro and multi-agent orchestration.",
  keywords: [
    "Google Antigravity",
    "AI IDE",
    "Agent-First",
    "Gemini 3",
    "Multi-Agent",
    "Development Platform",
  ],
  openGraph: {
    title: "Google Antigravity — Agent-First AI IDE",
    description:
      "The next-generation, agent-first AI-powered development platform from Google.",
    type: "website",
    url: "https://antigravity.google",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${rajdhani.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
