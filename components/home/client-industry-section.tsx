"use client";

import BrochureSection from "./broucher-section";
import WhyChoose from "./whychoose";

export default function ClientIndustrySection() {
  return (
    <section className="Max-w-7xl">
      {/* Top Industries Grid */}
      <div className="bg-black text-white">
        <div className="flex justify-center ">

        <h2 className="text-center py-6 text-5xl mb-8 font-semibold tracking-wide">
          Client Industries
        </h2>
        {/* <p>
          We proudly support clients across healthcare, hospitality, education, government, and corporate sectors — delivering reliable IT solutions tailored to every industry’s unique needs.
        </p> */}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 px-4 md:px-8 pb-6">
          {[
            { img: "/industries/government.webp", label: "Government" },
            { img: "/industries/banking.webp", label: "Banking" },
            { img: "/industries/insurance.webp", label: "Insurance" },
            { img: "/industries/corporates.webp", label: "Corporates " },
            { img: "/industries/Healthcare.webp", label: "Healthcare" },
            { img: "/industries/education.webp", label: "Education" },
            { img: "/industries/oilandgas.webp", label: "Oil and Gas" },
            { img: "/industries/constructors.webp", label: "Constructors " },
          ].map((item, i) => (
            <div
              key={i}
              className="relative group overflow-hidden rounded-lg shadow-lg"
            >
              <img
                src={item.img}
                alt={item.label}
                className="w-full h-56 md:h-64 object-cover mb-8 group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-sm md:text-lg font-semibold tracking-wide text-white">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us Section */}
      <WhyChoose />

      {/* Download Section */}
      <BrochureSection />
    </section>
  );
}
