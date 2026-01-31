import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LayoutClient } from "@/components/LayoutClient";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: "EduPath AI — Career Guidance & University Admission",
  description: "Unified digital platform for career guidance and university admission preparation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-surface antialiased">
        <LayoutClient>{children}</LayoutClient>
      </body>
    </html>
  );
}
