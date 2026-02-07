import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Will You Be My Valentine? 💕",
  description:
    "A special Valentine's Day proposal just for you. Click to find out if you're willing to take the chance...",
  keywords: ["valentine", "proposal", "love", "special"],
  authors: [{ name: "Uyamaubong" }],
  openGraph: {
    title: "Will You Be My Valentine? 💕",
    description: "A special Valentine's Day proposal just for you",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
