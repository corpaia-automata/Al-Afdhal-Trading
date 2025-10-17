import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Star, Shield, Truck, Leaf, Droplet } from "lucide-react";
import QuoteForm from "../quote-form";

export function HeaderToners() {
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
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                  <span className="ml-1 text-sm">(4.8/5)</span>
                </div>
              </div>

              <h1 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                Genuine Toners & Inks for Crisp, Clear Prints
              </h1>

              <p className="text-lg text-gray-300 max-w-2xl mx-auto lg:mx-0">
                Keep your business printing sharp, vibrant, and cost-efficient.
                Our wide range of genuine toners & ink cartridges ensures
                long-lasting quality, reduced downtime, and eco-friendly
                performance for printers of all major brands.
              </p>
            </div>

            {/* Product Image with Badges */}
            <div className="flex justify-center lg:justify-center">
              <div className="relative">
                <img
                  src="/products/toner-5.webp"
                  alt="Toners and Ink"
                  className="w-80 h-64 object-cover drop-shadow-2xl rounded-lg"
                />

                {/* Bestseller Badge */}
                <div className="absolute -top-2 -right-2 bg-[#b81616] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                  Bestseller
                </div>
              </div>
            </div>

            {/* Feature Icons Below Image */}
            <div className="grid grid-cols-2 gap-6 text-sm mt-8 max-w-md mx-auto lg:mx-40">
              <div className="flex items-center gap-2 justify-center lg:justify-center">
                <Leaf className="w-5 h-5 text-[#167cb8]" />
                <span>Eco-Friendly Disposal</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-center">
                <Droplet className="w-5 h-5 text-[#167cb8]" />
                <span>High Yield Prints</span>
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
