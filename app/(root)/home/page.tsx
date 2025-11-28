import Home from "@/components/pages/home";
import React from "react";

export const metadata = {
  title: "Al Afdhal | #1 Wholesale  IT wholesale/Retail & Repairs in Doha, Qatar",
  description: "Trusted for 30 years in Doha, Qatar, we provide  IT wholesale/Retail and expert doorstep repair services. Skilled and experienced technicians available for all support needs",
  alternates: {
    canonical: "https://www.alafdhal.qa/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Al Afdhal |  IT wholesale/Retail  & Reliable Repair Services in Doha, Qatar ",
    description: "Find trusted  IT wholesale/Retail  and professional repair services across Qatar.in Doha, Qatar.  Enjoy doorstep support, skilled technicians, and 30 years of trust",
    url: "https://www.alafdhal.qa/",
    type: "website",
    siteName: "Al Afdhal",
    images: [
      {
        url: "/images/bannerP.jpg",
        width: 1200,
        height: 630,
        alt: "alafdhal",
      },
    ],
  },
  twitter: {
    card: "alafdhal Banner Image",
    title: "Al Afdhal |  IT wholesale/Retail  & Reliable Repair Services in Doha, Qatar",
    description: "IT wholesale/Retail  & Reliable Repair Services in Doha, Qatar.",
    images: ["/images/bannerP.jpg"],
    site: "@alafdhal",
  },
}

function page() {
  return (
    <div>
      <Home />
    </div>
  );
}

export default page;

