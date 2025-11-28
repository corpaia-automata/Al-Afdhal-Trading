import ServicesPage from "@/components/pages/service";
import React from "react";

export const metadata = {
  title: "Al Afdhal | 30 Years of Trusted IT & Technical Repair Services in Doha, Qatar",
  description: "Complete IT product repair services in Doha, Qatar from Al Afdhal. Skilled technicians, doorstep service, and 30 years of trusted experience for business industry",
  alternates: {
    canonical: "https://www.alafdhal.qa/services",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Al Afdhal | IT Support, Repair & Technical Services in Doha, Qatar ",
    description: "Al Afdhal provides complete IT repair services in Doha, Qatar. Skilled technicians, doorstep service, and over 30 years of trust.",
    url: "https://www.alafdhal.qa/services",
    type: "website",
    siteName: "Al Afdhal",
    images: [
      {
        url: "/images/service-bg.png",
        width: 1200,
        height: 630,
        alt: "services",
      },
    ],
  },
  twitter: {
    card: "services",
    title: "Al Afdhal | 30 Years of Trusted IT wholesale/Retail and Repair Solutions",
    description: "Trusted IT wholesale/Retail and Repair Solutions in Doha, Qatar.",
    images: ["/images/service-bg.png"],
    site: "@alafdhal",
  },
}

export default function page() {
  return (
    <div>
      <ServicesPage />
    </div>
  );
}
