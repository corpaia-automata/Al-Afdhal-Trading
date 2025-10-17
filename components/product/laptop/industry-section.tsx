"use client ";
import Image from "next/image";
export function IndustrySection() {
  const industries = [
    { img: "/industries/government.webp", label: "Government" },
    { img: "/industries/banking.webp", label: "Banking" },
    { img: "/industries/insurance.webp", label: "Insurance" },
    { img: "/industries/corporates.webp", label: "Corporates" },
    { img: "/industries/Healthcare.webp", label: "Healthcare" },
    { img: "/industries/education.webp", label: "Education" },
    { img: "/industries/oilandgas.webp", label: "Oil and Gas" },
    { img: "/industries/constructors.webp", label: "Constructors" },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold mb-4">Industry we serve</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We provide specialized printer solutions across various industries,
            understanding the unique needs of each sector.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="bg-muted rounded-lg overflow-hidden mb-3 aspect-[2/3]">
                <Image
                  src={industry.img}
                  alt={industry.label}
                  width={300}
                  height={225}
                  className="object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h4 className="font-medium text-center text-sm">
                {industry.label}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
