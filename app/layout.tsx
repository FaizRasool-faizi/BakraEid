import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Tera Eid Roast Karega 😭🐐",
  description: "Selfie upload kar aur apna Bakra level check kar! High-energy viral Punjabi & Urdu roaster.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-mandi-dark text-white antialiased overflow-x-hidden`}>
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}