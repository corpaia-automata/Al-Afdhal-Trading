import Home from "@/components/pages/home";
import React from "react";

export const metadata = {
  title: "Al Afdhal | #1 Wholesale  IT wholesale/Retail & Repairs in Doha, Qatar",
  description:
    "Trusted for 30 years in Doha, Qatar, we provide  IT wholesale/Retail and expert doorstep repair services. Skilled and experienced technicians available for all support needs",

  openGraph: {
    title: "Al Afdhal |  IT wholesale/Retail  & Reliable Repair Services in Doha, Qatar ",
    description:
      "Find trusted  IT wholesale/Retail  and professional repair services across Qatar.in Doha, Qatar.  Enjoy doorstep support, skilled technicians, and 30 years of trust ",
    url: "https://www.alafdhal.qa",
    siteName: "Al Afdhal",
    images: [
      {
        url: "https://www.alafdhal.qa//images/bannerP.jpg",
        width: 1200,
        height: 630,
        alt: "Al Afdhal IT Services Doha",
      },
    ],
    locale: "en_QA",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Al Afdhal IT Wholesale & Repair Services",
    description:
      "Trusted IT wholesale and repair services in Doha, Qatar.",
    images: ["https://www.alafdhal.qa/images/bannerP.jpg"],
  },
};


function page() {
  return (
    <div>
      <Home />
    </div>
  );
}

export default page;
