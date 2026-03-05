import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Shield, Truck, Package, Star, StarHalf } from "lucide-react";
import QuoteForm from "../quote-form";

export function HeaderToners() {

  const features = [
    {
      icon: Shield,
      title: "Warranty on All ASTA Cartridges",
    },
    {
      icon: Truck,
      title: "Doorstep Delivery Across Qatar",
    },
    {
      icon: Package,
      title: "After Sales Support",
    },
    {
      icon: Star,
      title: "30+ Years of Experience",
    },
  ];

  const rating = 4.8

  return (
    <header className="bg-[#00648f] text-white py-32">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Heading & Intro */}
            <div className="space-y-4 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-4 text-sm">
                <span className="bg-[#167cb8] text-white px-3 py-1 rounded-full font-medium">
                  Toners & Ink Cartridges
                </span>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, i) => {
                    const fullStars = Math.floor(rating);
                    const hasHalfStar = rating - fullStars >= 0.5;

                    if (i < fullStars) {
                      return (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      );
                    } else if (i === fullStars && hasHalfStar) {
                      return (
                        <StarHalf
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      );
                    } else {
                      return (
                        <Star
                          key={i}
                          className="w-4 h-4 text-gray-300"
                        />
                      );
                    }
                  })}
                  <span className="ml-1 text-sm text-gray-600">
                    ({rating}/5)
                  </span>
                </div>
              </div>

              <h1 className="text-4xl lg:text-5xl text-left font-bold mb-4 leading-tight">
                ASTA Toner & Ink wholesale Suppliers in Qatar <span className="text-4xl">— Backed by 30+ Years of Expertise</span>
              </h1>

              <p className="text-md md:text-lg text-gray-300 text-left max-w-2xl mx-auto lg:mx-0">
                Get ASTA toner cartridges from one of Qatar’s trusted toner cartridge wholesale suppliers and printer ink wholesale suppliers, offering warranty, fast doorstep delivery, and expert guidance. We supply both wholesale and retail volumes, backed by 30+ years of industry experience and expertise
              </p>
            </div>

            {/* Product Image with Badges */}
            {/* <div className="flex justify-center lg:justify-center">
              <div className="relative">
                <img
                  src="/products/toner-5.webp"
                  alt="Toners and Ink"
                  className="w-80 h-64 object-cover drop-shadow-2xl rounded-lg"
                />

                <div className="absolute -top-2 -right-2 bg-[#b81616] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  Bestseller
                </div>
              </div>
            </div> */}

            {/* Feature Icons Below Image */}
            <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className=" rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 "
              >
                <div className="flex justify-center mb-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h3 className="font-semibold text-white text-sm mb-2">
                  {feature.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
          </div>

          {/* Right Form */}
          <QuoteForm />
        </div>
      </div>
    </header>

    
  );
}
