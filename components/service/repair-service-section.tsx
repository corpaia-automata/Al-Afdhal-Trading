import Link from "next/link";
import { Copy, Printer, Cpu, Laptop, Wallet, Cog } from "lucide-react"; // adjust icons

const services = [
  {
    icon: Copy,
    title: "Photocopier Rental",
    desc: "Cost-effective rental options with fully maintained machines to support seamless business operations.",
    slug: "photocopier-rental",
  },
  {
    icon: Printer,
    title: "Printer Repair",
    desc: "Trusted repair services for all printer models, ensuring consistent quality and reliable output.",
    slug: "printer-repair",
  },
  {
    icon: Cpu,
    title: "Custom PC Build",
    desc: "Professionally assembled PCs tailored to your exact specifications for work, study, or performance needs.",
    slug: "custom-pc-build",
  },
  {
    icon: Laptop,
    title: "Computer Repair",
    desc: "Expert diagnostics and repairs for desktops and laptops, restoring efficiency and dependability.",
    slug: "computer-repair",
  },
  {
    icon: Wallet,
    title: "Cash Counting Machine",
    desc: "Specialized servicing and maintenance to ensure accurate, smooth, and error-free cash handling.",
    slug: "cash-counting-machine",
  },
  {
    icon: Cog,
    title: "Electronic Repair",
    desc: "Skilled repair of essential office electronics, including shredders, scanners, and UPS systems.",
    slug: "electronic-repair",
  },
];

export default function RepairServicesSection() {
  return (
    <section className="py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Our Repair Services
        </h2>
        <p className="text-gray-600 mb-12">
          Comprehensive solutions for all your IT hardware needs.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 hover:shadow-lg transition"
            >
              <service.icon className="w-12 h-12 mx-auto text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.desc}</p>
              <Link
                href={`/services/${service.slug}`}
                className="inline-block mt-2 px-6 py-2 bg-[#2277a9] text-white rounded-lg hover:bg-[#1b5e87] transition-colors duration-300"
              >
                Learn More
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
