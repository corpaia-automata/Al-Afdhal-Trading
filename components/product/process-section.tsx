export function ProcessSection() {
  const steps = [
    { title: "Consultation", description: "Understanding your needs" },
    { title: "Planning", description: "Strategic solution design" },
    { title: "Implementation", description: "Expert execution" },
    { title: "Support", description: "Ongoing maintenance" },
  ]

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Process</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We follow a proven methodology to ensure successful project delivery
          </p>
        </div>

        <div className="relative">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center max-w-xs">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mb-4">
                  {index + 1}
                </div>
                <h4 className="text-lg font-semibold mb-2">{step.title}</h4>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
            ))}
          </div>

          {/* Connection line for desktop */}
          <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-border -z-10">
            <div className="h-full bg-primary w-3/4"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
