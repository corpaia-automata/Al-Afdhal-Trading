import { ShieldCheck, Truck, Package, Award } from "lucide-react";
import Link from "next/link";

export function CounterWhyChooseUs() {
  const points: {
    icon: any;
    title: string;
    description: React.ReactNode;
    link?: {
    text: string;
    url: string;
  };
  }[] = [
  {
    icon: Award,
    title: "30+ Years of Industry Experience",
    description:
      "With more than 30 years of experience, we have built strong industry expertise and customer trust in Qatar. Businesses choose us as a reliable partner backed by decades of knowledge and proven service quality.",
  },
  {
    icon: Truck,
    title: "Free Delivery, Installation & Staff Training",
    description:
      "We provide free delivery, installation, calibration, and complete staff training for all money counting machines. Your team learns to operate the machine correctly from day one, ensuring fast and error-free usage.",
  },
  {
    icon: Package,
    title: "Competitive Pricing & Wholesale Support",
    description:
      "Whether you need a single machine or bulk quantity, we offer competitive pricing and wholesale discounts. Businesses can confidently buy money counting machines with the best value in the market.",
  },
  {
    icon: Package,
    title: "Ready Stock & Fast Availability in Qatar",
    description:
      "No delays. We maintain ready stock and source units directly from trusted brands so businesses can replace or upgrade their cash counting machines without waiting.",
  },
  {
    icon: ShieldCheck,
    title: "Local Warranty & Full After-Sales Support",
    description:
      "All machines include a 1-year warranty, calibration support, spare parts availability, and professional repair services. Our Qatar-based service team ensures fast assistance whenever your machine requires support.",
  }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl text-left md:text-center mx-auto px-4">

        {/* Header */}
        <div className="max-w-6xl mb-6">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Why Businesses in{" "}
            <span className="text-[#00648f]">Qatar Choose Us</span> for 
            Money Counting Machines
          </h2>

          <p className="text-gray-600 max-w-5xl mx-auto text-lg leading-relaxed">
            As trusted cash counting machine suppliers in Doha, Qatar, we provide reliable
            machines, competitive pricing, installation support, and professional service
            helping businesses manage cash quickly, accurately, and securely.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((point, index) => {
            const Icon = point.icon;

            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition border"
              >
                <div className="flex items-center text-left gap-3 mb-4">
                  <div className="bg-[#00648f]/10 p-3 rounded-full">
                    <Icon className="w-6 h-6 text-[#00648f]" />
                  </div>

                  <h3 className="font-semibold text-gray-900 text-lg">
                    {point.title}
                  </h3>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed text-left">
                  {point.description}

                  {point.link && (
                    <>
                      You can explore more categories on our{" "}
                      <Link
                        href={point.link.url}
                        className="text-[#00648f] font-semibold underline hover:text-blue-700"
                      >
                        {point.link.text}
                      </Link>.
                    </>
                  )}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}