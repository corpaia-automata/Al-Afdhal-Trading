import { Button } from "@/components/ui/button";

export function BenefitsSection() {
  const benefits = [
    {
      title: "Cost-Effective Solutions",
      description:
        "Reduce operational costs while improving efficiency with our optimized IT solutions.",
    },
    {
      title: "Scalable Infrastructure",
      description:
        "Grow your business with confidence using our flexible and scalable technology platforms.",
    },
    {
      title: "Expert Support Team",
      description:
        "Access to certified professionals with decades of combined industry experience.",
    },
    {
      title: "Proven Methodology",
      description:
        "Time-tested processes that ensure successful project delivery and minimal downtime.",
    },
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Benefits of Choosing Us
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Partner with us to unlock the full potential of your business
              through innovative technology solutions and expert guidance.
            </p>

            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary-foreground text-xs">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">{benefit.title}</h4>
                    <p className="text-muted-foreground text-sm">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button size="lg" className="mr-4">
                Get Started Today
              </Button>
              <Button size="lg" variant="outline">
                Schedule Consultation
              </Button>
            </div>
          </div>

          <div className="bg-primary/5 rounded-2xl p-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">30+</div>
              <div className="text-muted-foreground mb-6">
                Years of Excellence
              </div>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">99.9%</div>
                  <div className="text-sm text-muted-foreground">Uptime</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">
                    reliable
                  </div>
                  <div className="text-sm text-muted-foreground">Support</div>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground">
                Join thousands of satisfied customers who trust us with their IT
                infrastructure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
