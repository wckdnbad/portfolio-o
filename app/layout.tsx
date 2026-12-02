import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";

import "./globals.css";

const display = Inter_Tight({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

const description =
  "Frontend-first full-stack engineer in Accra. 3,000+ commits shipping fintech for 700,000+ people, and AI products on the side.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-o-eight.vercel.app"),
  title: "Joel Cyril Odoom · Software Engineer",
  description,
  openGraph: {
    title: "Joel Cyril Odoom · Software Engineer",
    description,
    url: "/",
    siteName: "Joel Cyril Odoom",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Joel Cyril Odoom · Software Engineer", description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f4f0" },
    { media: "(prefers-color-scheme: dark)", color: "#0d100e" },
  ],
  viewportFit: "cover",
};

// Applies a saved theme before first paint so dark-mode visitors never see a white flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
