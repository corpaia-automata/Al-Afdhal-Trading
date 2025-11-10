import { Star, Shield, Truck, HeadphonesIcon, Wifi } from "lucide-react";
import QuoteForm from "../quote-form";

export function HeaderKeyboardMouse() {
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
                  Keyboards & Mice
                </span>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                  <span className="ml-1 text-sm">(4.9/5)</span>
                </div>
              </div>

              <h1 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight whitespace-nowrap">
                Premium Keyboards & Mice
              </h1>

              <p className="text-lg text-gray-300 max-w-2xl mx-auto lg:mx-0">
                Experience comfort, precision, and durability with our range of
                wired and wireless keyboards and mice. Perfect for work, gaming,
                or everyday use — built to enhance your productivity and
                performance.
              </p>
            </div>

            {/* Product Image with Badges */}
            <div className="flex justify-center">
              <div className="relative">
                <img
                  src="/products/keyboard-1.webp"
                  alt="Keyboard and Mouse"
                  className="w-80 h-64 object-contain drop-shadow-2xl rounded-lg"
                />

                {/* Best Seller Badge */}
                <div className="absolute -top-2 -right-2 bg-[#b81616] text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Best Seller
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

              <div className="flex flex-col items-center gap-2">
                <Wifi className="w-6 h-6 text-[#fbfeff]" />
                <span className="text-center">Wireless Options</span>
              </div>

              <div className="flex flex-col items-center gap-2">
                <HeadphonesIcon className="w-6 h-6 text-[#fbfeff]" />
                <span className="text-center">24/7 Support</span>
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
