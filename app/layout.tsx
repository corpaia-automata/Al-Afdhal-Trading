import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from 'react-hot-toast';

// @ts-ignore
import "./globals.css";

// Components
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import ScrollToTop from "@/lib/scrolltotop";

export const metadata: Metadata = {
  title: "Al Afdhal",
  description: "Wholesale IT Products & Repair Services",
  generator: "v0.app",
  icons: {
    icon: "/favicon.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`font-sans  ${GeistSans.variable} ${GeistMono.variable}`}
      >
        <Navbar />
        <main>
          {" "}
          <ScrollToTop />
          {children}
                  <Toaster position="top-right" reverseOrder={false} />

        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
