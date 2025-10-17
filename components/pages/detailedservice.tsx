"use client";

import Image from "next/image";
import { Phone } from "lucide-react";

interface ExtraSection {
  heading: string;
  content: string;
}

interface ServiceTemplateProps {
  title: string;
  description: string;
  image: string;
  problems: string[];
  extraSections?: ExtraSection[];
}

export default function ServiceTemplate({
  title,
  description,
  image,
  problems,
  extraSections = [],
}: ServiceTemplateProps) {
  return (
    <div className="bg-white text-gray-800">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover brightness-75"
          priority
        />
        <h1 className="relative text-4xl md:text-5xl font-bold text-white">
          {title}
        </h1>
      </section>

      {/* About */}
      <section className="py-12 px-6 md:px-20 max-w-5xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">{title}</h2>
        <p className="text-gray-600 leading-relaxed">{description}</p>

        {/* CTA */}
        <div className="flex items-center justify-center gap-2 mt-8 text-red-600 font-semibold">
          <Phone className="w-5 h-5" />
          <span>Call us today: +974 5016 4440</span>
        </div>
      </section>

      {/* Extra Sections */}
      {extraSections.map((section, i) => (
        <section key={i} className="py-12 px-6 md:px-20 max-w-5xl mx-auto">
          <h3 className="text-2xl font-bold mb-4 text-center">
            {section.heading}
          </h3>
          <p className="text-gray-600 leading-relaxed text-center">
            {section.content}
          </p>
        </section>
      ))}

      {/* Problems we fix */}
      <section className="py-12 px-6 md:px-20 bg-gray-50">
        <h3 className="text-2xl font-bold text-center mb-8">What We Do</h3>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {problems.map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition text-center"
            >
              <p className="text-gray-700">{item}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
export function LaptopServicePage() {
  return (
    <ServiceTemplate
      title="Affordable Laptop Repairs"
      description="What can we fix for you today? Whether it’s a broken screen, CPU problems, an overheated fan, or power-related problems, our experts at Al Afdhal Trading can resolve the issues. When your computer fails, it’s not only frustrating but also time-consuming. We understand that most computer repairs are urgent; if you can’t continue to work without your laptop, we will strive to get it fixed as soon as possible. Being a market pioneer of this industry, we bestow Laptop Repairing Service known for issue-free execution. If you are searching for a company that offers laptop repairs in Qatar and surrounds, we’re your leading choice."
      image="/images/laptop-repair-hero.jpg"
      problems={[
        "Keyboard Problems",
        "Screen Replacement",
        "Power Related Problems",
        "Battery Replacement",
        "Board Problems",
        "Memory and Hard Drive Upgradation",
        "Hinges Problems",
        "Software Problems",
      ]}
      extraSections={[
        {
          heading: "FAQ",
          content:
            "How does this service work? How can I book an engineer? We are based locally in Doha. Our service expert can visit at your convenient place, date and time. Call us at +974 5016 4440, email us at sales@afdhalqatar.com, or fill our form to book same-day visit. What payment methods do you accept?",
        },
        {
          heading: "Your Expectations Matter",
          content:
            "If your computer isn’t working—or you suspect something is amiss—call us today. We’ll not only fix your laptop but also guide you on preventing future issues.",
        },
      ]}
    />
  );
}

export function MobileServicePage() {
  return (
    <ServiceTemplate
      title="Mobile Repair Services"
      description="From screen replacements to battery issues, we handle a wide range of smartphone and tablet repairs with expert care."
      image="/images/mobile-repair.jpg"
      problems={[
        "Screen Replacement",
        "Charging Port Issues",
        "Battery Replacement",
        "Speaker & Microphone Problems",
        "Software Fixes",
      ]}
    />
  );
}

export function DesktopServicePage() {
  return (
    <ServiceTemplate
      title="For all your Computer / PC Needs"
      description="PC Computer gone down? Don’t worry! Our qualified, friendly PC repair technicians will bring it back to life. We diagnose and repair all computer issues, from simple fixes at outstanding prices to complex repairs at component level. Our expert computer technicians provide a wide variety of services to keep your computer on pace with your lifestyle. No matter what the problem—anything from virus trouble, to broken hardware, to sluggish performance—we can diagnose your desktop correctly and repair it to operate with better performance. If you are searching for a company that offers desktop repairs in Qatar and surrounds, we’re your leading choice."
      image="/images/desktop-repair-hero.jpg"
      problems={[
        "Motherboard Problems",
        "Memory and Hard Drive Upgradation",
        "Power Related Problems",
        "Software Problems",
        "Blue Screen Errors",
        "Flashing",
      ]}
      extraSections={[
        {
          heading: "YOUR EXPECTATION MATTERS TO US!!",
          content: `We don’t just fix your problems; we will also show you how to prevent it from happening again even if you’re not a computer geek or expert. We’ll explain it simply so you understand. You can just sit back and relax while we fix your Desktop / PC.

- Watch as your PC is being fixed.
- Ask about things you don’t understand.
- Learn how to get the most of your computer.
- Know how to take better care of it.`,
        },
      ]}
    />
  );
}
