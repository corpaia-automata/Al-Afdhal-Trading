import { Button } from "@/components/ui/button";
import { CheckCircle, Phone, MessageCircle } from "lucide-react";

export default function TrustServicesSectionCashMachine() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image */}
          <div className="space-y-2">
            <div className="mb-4 w-full h-[400px] lg:h-[460px]">
              <img
                src="/images/money-counter.png" // replace with your cash counting machine image
                alt="Cash Counting Machine Repair Service"
                className="w-full h-full object-fill rounded-lg"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold leading-tight text-balance">
              Over 30 Years of Expertise in Cash Counting Machine Repairs
            </h2>

            <p className="text-muted-foreground leading-relaxed">
              Al‑Afdhal Trading provides professional repair and maintenance
              services for cash counting machines. Our certified technicians
              handle all major brands and models, ensuring your machines operate
              accurately and efficiently.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Our clients include banks, retail stores, money exchange centers,
              and other businesses relying on fast, precise cash handling. We
              ensure minimal downtime with reliable repairs and prompt support.
            </p>

            <div className="text-sm font-medium text-foreground mb-4">
              Our Key Services
            </div>

            {/* Services Grid */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm">
                    On-site and in-store cash counting machine repair
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm">
                    Diagnostics, jam removal & mechanical troubleshooting
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm">
                    Software updates, calibration, and optimization
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm">
                    Genuine replacement parts & certified components
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm">
                    Trusted by leading banks, retailers, and businesses
                  </span>
                </div>
              </div>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="tel:+97450164440">
                <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-2 rounded-md transition-colors">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Us
                </Button>
              </a>
              <a
                href="https://wa.me/97450164440"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-2 rounded-md transition-colors">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
