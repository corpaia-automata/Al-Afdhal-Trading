"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function QuoteForm() {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl border max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-3">
        Request a Free Quote
      </h2>
      <p className="text-sm text-gray-600 mb-5">
        Fill in your details and our team will contact you within 24 hours.
      </p>

      <form className="grid grid-cols-1 md:grid-cols-2 gap-2 max-w-lg mx-auto text-sm">
        <div className="space-y-1">
          <Label htmlFor="firstName" className="text-xs">
            First Name *
          </Label>
          <Input
            id="firstName"
            type="text"
            placeholder="First name"
            required
            className="rounded-md py-1.5 px-2 text-sm"
          />
        </div>

        <div className="space-y-1">
          <Label htmlFor="lastName" className="text-xs">
            Last Name *
          </Label>
          <Input
            id="lastName"
            type="text"
            placeholder="Last Name"
            required
            className="rounded-md py-1.5 px-2 text-sm"
          />
        </div>

        <div className="space-y-1">
          <Label htmlFor="email" className="text-xs">
            Email Address *
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="example@company.com"
            required
            className="rounded-md py-1.5 px-2 text-sm"
          />
        </div>

        <div className="space-y-1">
          <Label htmlFor="phone" className="text-xs">
            Phone Number *
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="your phone number"
            required
            className="rounded-md py-1.5 px-2 text-sm"
          />
        </div>

        <div className="space-y-1 md:col-span-2">
          <Label htmlFor="company" className="text-xs">
            Company Name
          </Label>
          <Input
            id="company"
            type="text"
            placeholder="Your Company Inc."
            className="rounded-md py-1.5 px-2 text-sm"
          />
        </div>

        <div className="space-y-1 md:col-span-2">
          <Label htmlFor="address" className="text-xs">
            Business Address
          </Label>
          <Textarea
            id="address"
            placeholder="your company address"
            rows={2}
            className="rounded-md text-sm"
          />
        </div>

        <div className="space-y-1 md:col-span-2">
          <Label htmlFor="requirements" className="text-xs">
            Special Requirements
          </Label>
          <Textarea
            id="requirements"
            placeholder="Tell us about your specific needs..."
            rows={2}
            className="rounded-md text-sm"
          />
        </div>

        <div className="md:col-span-2">
          <Button
            type="submit"
            className="w-full bg-[#167cb8] hover:bg-[#1366a8] text-white text-sm py-2 rounded-lg"
          >
            Get Free Quote & Consultation
          </Button>
        </div>

        <p className="text-[11px] text-gray-500 text-center md:col-span-2">
          By submitting this form, you agree to our privacy policy. We'll never
          share your information.
        </p>
      </form>
    </div>
  );
}
