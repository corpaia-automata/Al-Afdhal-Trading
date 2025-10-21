import { Button } from "@/components/ui/button";
import { CheckCircle, Phone, MessageCircle } from "lucide-react";

export default function TrustServicesSection() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Logo and Branding */}

          <div className="space-y-2">
            <div className="mb-4 w-full h-[400px] lg:h-[460px]">
              <img
                src="/pc-repair-bench.png"
                alt="Al-Afdhal Photocopier Rental"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold leading-tight text-balance">
              Over 30 Years of Excellence in Photocopier Rentals & Services
            </h2>

            <p className="text-muted-foreground leading-relaxed">
              Al-Afdhal provides top-notch photocopier rental services for
              offices, schools, and businesses. We supply the latest machines
              from leading global brands and offer maintenance and repair
              services to ensure seamless operations.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Our clients include government offices, corporate companies, and
              educational institutions. Customers choose us for reliability,
              quality, and professional service.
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
                    Flexible photocopier rental plans
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm">
                    On-site installation & training
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm">Routine maintenance & support</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm">
                    Genuine spare parts & consumables
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm">
                    Trusted by leading organizations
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
