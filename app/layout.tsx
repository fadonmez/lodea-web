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
  title: "Lodea – Wardrobe Assistant",
  description:
    "Digitize your wardrobe and get daily outfit suggestions based on weather and calendar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <main className="flex-1">
          {children}
        </main>
        <footer className="w-full border-t border-black/10 dark:border-white/10 py-6 text-center text-xs text-black/60 dark:text-white/60">
          <div className="container mx-auto px-6 flex items-center justify-center gap-4">
            <span>&copy; {new Date().getFullYear()} Lodea</span>
            <span>·</span>
            <a href="/privacy" className="hover:underline">Privacy</a>
            <span>·</span>
            <a href="/terms" className="hover:underline">Terms</a>
            <span>·</span>
            <a href="/support" className="hover:underline">Support</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
