import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Cursor from "@/components/Cursor";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abhishek Jha | Independent Creative Developer",
  description: "VLSI Engineering | AI & LLM Architectures | Startups Grow with Strategy, Creativity & Silicon Logic",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth bg-black text-white" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased noise-overlay`} suppressHydrationWarning>
        <Cursor />
        {children}
      </body>
    </html>
  );
}
