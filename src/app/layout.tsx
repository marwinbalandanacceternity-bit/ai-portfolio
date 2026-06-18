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
  title: "Marwin Balandan — AI-Powered Portfolio",
  description:
    "CS Student passionate about AI and web development. Explore my projects, skills, and chat with my AI assistant.",
  keywords: ["portfolio", "developer", "AI", "web development", "CS student", "Marwin Balandan"],
  authors: [{ name: "Marwin Balandan" }],
  openGraph: {
    title: "Marwin Balandan — AI-Powered Portfolio",
    description:
      "CS Student passionate about AI and web development. Explore my projects and chat with my AI assistant.",
    type: "website",
    locale: "en_US",
    siteName: "portfolio.ai",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marwin Balandan — AI-Powered Portfolio",
    description:
      "CS Student passionate about AI and web development. Explore my projects and chat with my AI assistant.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
