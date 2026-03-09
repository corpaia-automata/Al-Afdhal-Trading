import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Star, Shield, Truck, HeadphonesIcon, Package } from "lucide-react";
import QuoteForm from "../quote-form";

export function HeaderMoneyCounter() {

  const features = [
    {
      icon: Shield,
      title: "1 Year Warranty",
    },
    {
      icon: Truck,
      title: "Free delivery & Installation",
    },
    {
      icon: Package,
      title: "Staff  Training Support ",
    },
    {
      icon: Star,
      title: "After Sale Support ",
    },
  ];
  return (
    <header className="bg-[#00648f] text-white py-28 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8">
            {/* Heading & Intro */}
            <div className="space-y-4 text-left md:text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 md:gap-4 text-sm">
                <span className="bg-[#167cb8] text-white px-3 py-1 rounded-full font-medium whitespace-nowrap">
                  Money Counting Machines
                </span>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                  <span className="ml-1 text-sm whitespace-nowrap">(4.8/5)</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                30+ Years of Experience Qatar’s Trusted Cash Counting Machine Supplier 
              </h1>

              <p className="text-base md:text-md text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              We help brands handle cash with confidence by supplying branded money counting machines with a 1-year warranty, free installation, and reliable after-sale support. With 30+ years of experience, we ensure you get the right money counting machine to meet your business needs with complete satisfaction.
              </p>
            </div>

            {/* Product Image with Badges */}
            {/* <div className="flex justify-center lg:justify-start">
              <div className="relative w-full max-w-sm">
                <Image
                  src="/images/money-counter.png"
                  alt="Money Counter Machine"
                  width={100}
                  height={100}
                  className="w-full max-w-80 h-auto object-cover drop-shadow-2xl rounded-lg"
                />

                <div className="absolute -top-2 -right-2 md:-right-4 bg-[#b81616] text-white px-3 py-1 rounded-full text-xs md:text-sm font-semibold whitespace-nowrap z-10">
                  Best Seller
                </div>

                {/* Free delivery Badge */}
                {/* <div className="absolute bottom-4 -left-4 md:-left-8 lg:-left-12 bg-green-500 text-white px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-semibold shadow-lg whitespace-nowrap z-10">
                  Free delivery & Installation
                </div>
              </div>
            </div>  */}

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
                      <p className="font-semibold text-white text-sm mb-2">
                        {feature.title}
                      </p>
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
