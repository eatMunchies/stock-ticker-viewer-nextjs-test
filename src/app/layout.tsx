import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono, Fredoka } from "next/font/google";
import "./globals.css";
import { Logo } from "@/components/ui/Logo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bearable",
  description: "View stock data with Bearable",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fredoka.variable} h-full antialiased`}
    >
      <header>
        <div>
          <Link href="/" aria-label="Bearable home">
            <Logo />
          </Link>
        </div>
      </header>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
