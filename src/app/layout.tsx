import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "AIVault | The AI Survival Realm",
    template: "%s | AIVault",
  },
  description:
    "Explore AI tools, prompts, and news in a fully built AIVault world.",
  keywords: ["AI tools", "AI prompts", "AI news", "AIVault"],
  openGraph: {
    title: "AIVault | The AI Survival Realm",
    description: "Discover the best AI tools, prompts, and news in one place.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="world-shell min-h-full">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
