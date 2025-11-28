import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Star, Shield, Truck, HeadphonesIcon } from "lucide-react";
import QuoteForm from "../quote-form";

export function HeaderMoneyCounter() {
  return (
    <header className="bg-[#00648f] text-white py-32">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Heading & Intro */}
            <div className="space-y-4 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-4 text-sm">
                <span className="bg-[#167cb8] text-white px-3 py-1 rounded-full font-medium">
                  Money Counting Machines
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

              <h1 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight whitespace-nowrap">
                Fast & Reliable Money Counters
              </h1>

              <p className="text-lg text-gray-300 max-w-2xl mx-auto lg:mx-0">
                Al-Afdhal money counting machines ensure accuracy, speed, and
                reliability for businesses of all sizes. Detect fake notes, save
                time, and streamline cash handling with our advanced money
                counters.
              </p>
            </div>

            {/* Product Image with Badges */}
            <div className="flex justify-center ">
              <div className="relative">
                <Image
                  src="/images/money-counter.png"
                  alt="Money Counter Machine"
                  width={320}
                  height={256}
                  className="w-80 h-64 object-cover drop-shadow-2xl rounded-lg"
                />

                {/* Best Seller Badge */}
                <div className="absolute -top-2 -right-2 bg-[#b81616] text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Best Seller
                </div>

                {/* Happy Customers Badge */}
                <div className="absolute bottom-7 -left-14 transform translate-y-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg ">
                  93% Happy Customers
                </div>
              </div>
            </div>

            {/* Feature Icons Below Image */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-md sm:max-w-xl mx-auto text-sm text-gray-200">
              <div className="flex flex-col items-center gap-2">
                <Shield className="w-6 h-6 text-[#fbfeff]" />
                <span className="text-center">1-Year Warranty</span>
              </div>

              <div className="flex flex-col items-center gap-2">
                <Truck className="w-6 h-6 text-[#fbfeff]" />
                <span className="text-center">Free Delivery</span>
              </div>

              <div className="flex items-center gap-2 justify-center">
                <HeadphonesIcon className="w-10 h-10 text-[#167cb8]" />
                <span>Reliable Support</span>
              </div>

              <div className="flex flex-col items-center gap-2">
                <Star className="w-6 h-6 text-[#fbfeff]" />
                <span className="text-center">Fake Note Detection</span>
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
