import { Button } from "@/components/ui/button";
import { CheckCircle, Phone, MessageCircle } from "lucide-react";

export default function TrustServicesSectionElectronics() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image */}
          <div className="space-y-2">
            <div className="mb-4 w-full h-[400px] lg:h-[460px]">
              <img
                src="/images/repair.png" // replace with a general electronics repair image
                alt="Electronics Repair Service"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold leading-tight text-balance">
              Over 30 Years of Excellence in Electronics Repairs
            </h2>

            <p className="text-muted-foreground leading-relaxed">
              Al‑Afdhal Trading provides professional repair services for all
              types of electronics including TVs, gaming consoles, home
              appliances, computers, and laptops. Our certified technicians
              perform diagnostics, hardware repairs, software troubleshooting,
              and maintenance to ensure your devices work like new.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Our clients include corporate companies, educational institutions,
              government offices, and residential customers. They rely on us for
              fast service, reliable repairs, and expert support for all their
              electronic devices.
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
                    On-site and in-store electronics repair
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm">
                    Hardware diagnostics & troubleshooting
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm">
                    Software updates, virus removal, and performance
                    optimization
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm">
                    Genuine replacement parts & high-quality components
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm">
                    Trusted by leading businesses, institutions, and home users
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
