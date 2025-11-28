import About from "@/components/pages/about";
import React from "react";



export const metadata = {
  title: "Al Afdhal | 30 Years of Trusted IT wholesale/Retail and Repair Solutions",
  description: "Al Afdhal has been a trusted name in  IT wholesale/Retail and technical repair services in Doha, Qatar over 30 years. Wholesale supply, expert technicians, and doorstep repair solutions.",
  alternates: {
    canonical: "https://www.alafdhal.qa/about",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Al Afdhal | 30 Years of Trusted IT wholesale/Retail &  Repair Service Excellence in Doha, Qatar",
    description: "Find trusted  IT wholesale/Retail  and professional repair services across Qatar.in Doha, Qatar.  Enjoy doorstep support, skilled technicians, and 30 years of trust ",
    url: "https://www.alafdhal.qa/about",
    type: "website",
    siteName: "Al Afdhal",
    images: [
      {
        url: "/hero-video.mp4",
        width: 1200,
        height: 630,
        alt: "about",
      },
    ],
  },
  twitter: {
    card: "about",
    title: "Al Afdhal | 30 Years of Trusted IT wholesale/Retail and Repair Solutions",
    description: "Trusted IT wholesale/Retail and Repair Solutions in Doha, Qatar.",
    images: ["/hero-video.mp4"],
    site: "@alafdhal",
  },
}

function page() {
  return (
    <div>
      <About />
    </div>
  );
}

export default page;
