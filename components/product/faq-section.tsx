import { Card, CardContent } from "@/components/ui/card"

export function FaqSection() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Common Questions We Solve</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our expert team addresses the most challenging IT problems that businesses face today. From infrastructure
              setup to digital transformation, we provide comprehensive solutions.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold mb-1">Network Infrastructure Setup</h4>
                  <p className="text-sm text-muted-foreground">Complete network design and implementation</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold mb-1">Cloud Migration Services</h4>
                  <p className="text-sm text-muted-foreground">Seamless transition to cloud platforms</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold mb-1">Cybersecurity Solutions</h4>
                  <p className="text-sm text-muted-foreground">Comprehensive security implementation</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold mb-1">Data Recovery & Backup</h4>
                  <p className="text-sm text-muted-foreground">Reliable data protection strategies</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6">Ready to Get Started?</h3>
              <p className="mb-6 text-primary-foreground/90">
                Contact our experts today for a free consultation and discover how we can transform your business with
                our comprehensive IT solutions.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                    <span className="text-xs">📞</span>
                  </div>
                  <span>+1 (555) 123-4567</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                    <span className="text-xs">✉️</span>
                  </div>
                  <span>info@itservices.com</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                    <span className="text-xs">📍</span>
                  </div>
                  <span>123 Business Ave, Tech City</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
