import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "react-hot-toast";
import Script from "next/script";

// @ts-ignore
import "./globals.css";

// Components
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import ScrollToTop from "@/lib/scrolltotop";
import WhatsAppButton from "@/components/home/whatsapp.btn";

import { Inter } from "next/font/google"; // or whatever font you use

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
});


export const metadata: Metadata = {
  metadataBase: new URL("https://www.alafdhal.qa"),
  robots: "index, follow, max-image-preview:large",
  openGraph: {
    locale: "en_US",
    siteName: "Al Afdhal",
  },
  twitter: {
    card: "summary_large_image",
    site: "@alafdhal",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <head>
        {/* ✅ Google Tag Manager Script */}
        <Script
          id="gtm-script"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id=' + i + dl;
              f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-MJ4QWGWZ');
            `,
          }}
        />
      </head>

      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {/* ✅ NoScript fallback */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MJ4QWGWZ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>


        <Navbar />
        <main>
          <ScrollToTop />
          {children}
          <Toaster position="top-right" reverseOrder={false} />
          <WhatsAppButton />
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
