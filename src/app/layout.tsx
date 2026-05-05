import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ahmed Hassan | Full-Stack Web Developer",
  description:
    "Personal CV & Portfolio of Ahmed Hassan - Full-Stack Web Developer specializing in React, Next.js, Node.js, and modern web technologies.",
  keywords: [
    "Web Developer",
    "Full-Stack",
    "React",
    "Next.js",
    "Portfolio",
    "CV",
    "Resume",
  ],
  authors: [{ name: "Ahmed Hassan" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Ahmed Hassan | Full-Stack Web Developer",
    description: "Full-Stack Web Developer specializing in modern web technologies",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
