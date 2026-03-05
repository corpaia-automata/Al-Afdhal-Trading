"use client";

import { FaWhatsapp } from "react-icons/fa";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

export function TonerTable() {
  const products = [
  {
    brand: "HP LaserJet",
    models: "12A, 17A, 26A, 30A, 83A, 85A, 78A, 05A",
    yield: "1,500 – 3,000 pages",
    features:
      "Consistent print quality, sharp text, OEM-level performance",
    benefits:
      "Affordable compared to HP originals; long-lasting output; clean print results",
    use: "Offices, corporate teams, daily documentation",
    rating: 4.6,
  },
  {
    brand: "Canon Laser",
    models: "303, 725, 737, 728, 925",
    yield: "1,500 – 2,500 pages",
    features: "Sharp text printing, smooth toner flow",
    benefits:
      "Cost-effective for daily workloads; reliable for standard office tasks",
    use: "Home offices, SMEs, cashier desks, service centers",
    rating: 4.7,
  },
  {
    brand: "Brother Laser",
    models: "TN-660, TN-2420, TN-2610, TN-263",
    yield: "1,800 – 3,000 pages",
    features: "High-capacity cartridges, refined print consistency",
    benefits: "Lower cost-per-page; durable and economical",
    use: "Schools, accounting teams, logistics, retail chains",
    rating: 4.5,
  },
  {
    brand: "Samsung Laser",
    models: "MLT-D111, MLT-D101, MLT-D116",
    yield: "1,000 – 2,000 pages",
    features: "Anti-leak design, clean print output",
    benefits: "Reliable printing; budget-friendly for small teams",
    use: "Retail counters, small offices, home users",
    rating: 4.9,
  },
  {
    brand: "Xerox Laser",
    models: "106R Series",
    yield: "2,000 – 3,000 pages",
    features: "Professional-grade toner formula",
    benefits: "High clarity documents; reduced smudging",
    use: "Large corporates, enterprise teams, finance departments",
    rating: 4.6,
  },
  {
    brand: "Inkjet Printers (Selected Models)",
    models: "ASTA Ink Cartridges (HP / Canon / Brother selected models)",
    yield: "300 – 600 pages",
    features: "Vivid ink output; reliable flow",
    benefits: "Affordable alternative to OEM ink; smooth color printing",
    use: "Home printing, student use, occasional office printing",
    rating: 4.5,
  },
];

  return (
    <section className="py-20 bg-white">
  <div className="max-w-[85rem] mx-auto px-4">

    <h2 className="text-3xl md:text-4xl font-bold text-left md:text-center mb-10">
      ASTA Toner & Ink Cartridges We Supply in Qatar
    </h2>

    {/* ===== Desktop Table ===== */}
    <div className="hidden md:block overflow-x-auto rounded-xl shadow-md border">
      <table className="min-w-full text-sm text-left">
        <thead className="bg-[#00648f] text-white">
          <tr>
            <th className="px-6 py-4">Printer Brand</th>
            <th className="px-6 py-4">Models</th>
            <th className="px-6 py-4">Page Yield</th>
            <th className="px-6 py-4">Key Features</th>
            <th className="px-6 py-4">Benefits</th>
            <th className="px-6 py-4">Ideal Use</th>
            <th className="px-6 py-4">Rating</th>
            <th className="px-6 py-4 text-center">Buy</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item, index) => (
            <tr key={index} className="border-b hover:bg-gray-50 transition">
              <td className="px-6 py-4 font-semibold">{item.brand}</td>
              <td className="px-6 py-4">{item.models}</td>
              <td className="px-6 py-4">{item.yield}</td>
              <td className="px-6 py-4">{item.features}</td>
              <td className="px-6 py-4">{item.benefits}</td>
              <td className="px-6 py-4">{item.use}</td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, i) => {
                    const fullStars = Math.floor(item.rating);
                    const hasHalfStar = item.rating - fullStars >= 0.5;

                    if (i < fullStars) {
                      return <FaStar key={i} className="text-yellow-500" />;
                    } else if (i === fullStars && hasHalfStar) {
                      return <FaStarHalfAlt key={i} className="text-yellow-500" />;
                    } else {
                      return <FaRegStar key={i} className="text-gray-300" />;
                    }
                  })}
                  <span className="ml-2 text-gray-500 text-sm">
                    ({item.rating})
                  </span>
                </div>
              </td>
              <td className="px-6 py-4 text-center">
              <div className="flex justify-center items-center">
                <a
                  href={`https://wa.me/97450164440?text=${encodeURIComponent(
                    `Hi, I would like to know more about ${item.brand} toner. Please share details.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-green-600 font-semibold hover:text-green-700"
                >
                  <FaWhatsapp size={22} />
                  WhatsApp
                </a>
              </div>
            </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* ===== Mobile Cards ===== */}
    <div className="md:hidden space-y-6">
      {products.map((item, index) => (
        <div
          key={index}
          className="border rounded-xl p-5 shadow-sm bg-gray-50"
        >
          <h3 className="font-bold text-lg text-[#00648f] mb-3">
            {item.brand}
          </h3>

          <div className="space-y-2 text-sm text-gray-700">
            <p><span className="font-semibold">Models:</span> {item.models}</p>
            <p><span className="font-semibold">Page Yield:</span> {item.yield}</p>
            <p><span className="font-semibold">Features:</span> {item.features}</p>
            <p><span className="font-semibold">Benefits:</span> {item.benefits}</p>
            <p><span className="font-semibold">Ideal Use:</span> {item.use}</p>
            <p><span className="font-semibold">Rating:</span> {item.rating}</p>
          </div>

          <div className="flex justify-center items-center">
                <a
                  href={`https://wa.me/97450164440?text=${encodeURIComponent(
                    `Hi, I would like to know more about ${item.brand} toner. Please share details.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-green-600 font-semibold hover:text-green-700"
                >
                  <FaWhatsapp size={22} />
                  WhatsApp
                </a>
              </div>
        </div>
      ))}
    </div>

  </div>
</section>
  );
}