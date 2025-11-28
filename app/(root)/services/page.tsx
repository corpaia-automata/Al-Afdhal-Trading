import ServicesPage from "@/components/pages/service";
import React from "react";
import { seo } from "@/lib/seo";

export const metadata = seo({
  title:
    "Al Afdhal | 30 Years of Trusted IT & Technical Repair Services in Doha, Qatar",
  description:
    "Complete IT product repair services in Doha, Qatar from Al Afdhal. Skilled technicians, doorstep service, and 30 years of trusted experience for business industry.",
  url: "https://www.alafdhal.qa/services",
  ogTitle:
    "Al Afdhal | IT Support, Repair & Technical Services in Doha, Qatar",
  ogDescription:
    "Al Afdhal provides complete IT repair services in Doha, Qatar. Skilled technicians, doorstep service, and over 30 years of trust.",
  image: "/images/service-bg.png"
});

export default function page() {
  return (
    <div>
      <ServicesPage />
    </div>
  );
}
