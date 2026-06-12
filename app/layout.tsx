import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nano Banana | Future of Freshness",
  description: "Experience the premium future of freshness with Nano Banana cold-pressed juices. 100% fruit, never heated, pure sunshine in a bottle.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} dark scroll-smooth`}>
      <body className="font-sans antialiased text-white bg-black min-h-screen">
        {children}
      </body>
    </html>
  );
}
