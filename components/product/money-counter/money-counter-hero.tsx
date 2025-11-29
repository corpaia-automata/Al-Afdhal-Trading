import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Star, Shield, Truck, HeadphonesIcon } from "lucide-react";
import QuoteForm from "../quote-form";

export function HeaderMoneyCounter() {
  return (
    <header className="bg-[#00648f] text-white py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8">
            {/* Heading & Intro */}
            <div className="space-y-4 text-center lg:text-left">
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
                30+ Years as Qatar’s Trusted Cash Counting Machine 
              </h1>

              <p className="text-base md:text-md text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              We provide high-quality branded cash counting machines with free installation, a 1-year warranty, and dedicated after-sale support. With over 30 years of experience, we help businesses choose the right machine with confidence.
              </p>
            </div>

            {/* Product Image with Badges */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative w-full max-w-sm">
                <Image
                  src="/images/money-counter.png"
                  alt="Money Counter Machine"
                  width={100}
                  height={100}
                  className="w-full max-w-80 h-auto object-cover drop-shadow-2xl rounded-lg"
                />

                {/* Best Seller Badge */}
                <div className="absolute -top-2 -right-2 md:-right-4 bg-[#b81616] text-white px-3 py-1 rounded-full text-xs md:text-sm font-semibold whitespace-nowrap z-10">
                  Best Seller
                </div>

                {/* Free delivery Badge */}
                <div className="absolute bottom-4 -left-4 md:-left-8 lg:-left-12 bg-green-500 text-white px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-semibold shadow-lg whitespace-nowrap z-10">
                  Free delivery & Installation
                </div>
              </div>
            </div>

            {/* Feature Icons Below Image */}
            <div className="mt-6 md:mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 max-w-md sm:max-w-xl mx-auto lg:mx-0 text-sm text-gray-200">
              <div className="flex flex-col items-center gap-2">
                <Shield className="w-6 h-6 text-[#fbfeff]" />
                <span className="text-center text-xs md:text-sm">Staff Training Support</span>
              </div>

              <div className="flex flex-col items-center gap-2">
                <Truck className="w-6 h-6 text-[#fbfeff]" />
                <span className="text-center text-xs md:text-sm">After Sale Support</span>
              </div>

              <div className="flex flex-col items-center gap-2">
                <HeadphonesIcon className="w-6 h-6 text-[#167cb8]" />
                <span className="text-center text-xs md:text-sm">Reliable Support</span>
              </div>

              <div className="flex flex-col items-center gap-2">
                <Star className="w-6 h-6 text-white" />
                <span className="text-center text-xs md:text-sm">Fake Note Detection</span>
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
