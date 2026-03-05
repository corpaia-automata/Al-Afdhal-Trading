import { ShieldCheck, Truck, Package, Award } from "lucide-react";
import Link from "next/link";

export function TonerWhyChooseUs() {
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
      title: "Over 30 Years of Industry Experience",
      description:
        "Over three decades of expertise providing accurate product matching, professional support, and long-term reliability using one of Qatar’s most trusted printer toner suppliers.",
    },
    {
      icon: ShieldCheck,
      title: "Official Distributor of ASTA Toner in Qatar",
      description:
        "We supply genuine ASTA toner cartridges as the authorized distributor in Doha, ensuring consistent quality, high page yield, and reliable stock for HP, Canon, Brother, Samsung, and Xerox.",
    },
    {
      icon: Package,
      title: "Wholesale & Retail Supply for Every Business Size",
      description:
        "We support both small businesses and large corporations with single-unit and bulk quantity toner supply across Qatar.",
    },
    {
      icon: Award,
      title: "Affordable Alternative to OEM Cartridges",
      description:
        "ASTA laser toner cartridges deliver performance similar to OEM brands at a more affordable price helping businesses reduce printing costs without sacrificing quality.",
    },
    {
      icon: ShieldCheck,
      title: "Warranty on All Toner & Ink Cartridges",
      description:
        "Every ASTA cartridge comes with a performance warranty. We ensure smooth installation and consistent printing.",
    },
    {
      icon: Truck,
      title: "Fast Doorstep Delivery Across Qatar",
      description:
        "We deliver toner and ink directly to your office, shop, house or warehouse whether you order one cartridge or a full wholesale batch.",
      link: {
        text: "General Product Page",
        url: "/products"
      }
}
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl text-left md:text-center mx-auto px-4">

        {/* Header */}
        <div className="max-w-7xl mb-6">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Why Businesses in{" "}
            <span className="text-[#00648f]">Qatar Choose Us</span> for <br />
            Toner & Ink Supplies
          </h2>

          <p className="text-gray-600 max-w-5xl mx-auto text-lg leading-relaxed">
            As trusted toner cartridge wholesale suppliers in Doha, Qatar, we
            provide quality, reliability, warranty support, and fast delivery
            helping businesses choose the right ASTA toner cartridge with
            confidence.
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