import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rajkumar Mali | Frontend Developer",
  description:
    "Portfolio of Rajkumar Mali — Frontend Developer with 4+ years of experience in React.js, TypeScript, and Next.js.",
  keywords: ["Frontend Developer", "React.js", "TypeScript", "Next.js", "Mumbai"],
  authors: [{ name: "Rajkumar Mali" }],
  openGraph: {
    title: "Rajkumar Mali | Frontend Developer",
    description: "Building scalable, high-performance web applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
