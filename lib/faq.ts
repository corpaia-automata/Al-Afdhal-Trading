type FAQItem = {
  question: string
  answer?: string
  answer2?: string
  table?: [string, string][]
  link?: {
    text: string
    url: string
  }
  phone?: {
    text: string
    number: string
  }
  externalLink?: {
    text: string
    url: string
  }
  whatsapp?: {
  text: string
  number: string
}
}

export const faqData: Record<string, FAQItem[]> = {
  "01 Toner & Ink Compatibility Issues": [
      {
        question:
          "Why does the compatible cartridge I purchased appear different from the original?",
        answer: `• Compatible cartridges like ASTA toner cartridges may look slightly different due to patent restrictions.
        • Shape differences do not affect fit or print performance.
        • Every ASTA toner cartridge is engineered to match OEM specifications for proper installation and smooth printing.
        • As one of Qatar’s trusted printer cartridge wholesale suppliers, we ensure every ASTA toner cartridge is correctly matched to your exact printer model.`,
      },
      {
        question: "Why is my printer showing 'Incompatible Cartridge'?",
        answer: `• Incorrect cartridge model
        • Dirty or misaligned chip
        • Outdated firmware
        • Cartridge not locked in position`,
        link: {
            text: "Printer repair Page",
            url: "/services/printer-repair"
          }
          },
      {
        question: "How do I choose the right toner?",
        answer: `Use this simple 3-step method:

        1. Share your printer model
        2. Share your cartridge number
        3. Or send a photo of your current cartridge

        We will match the correct ASTA toner cartridge for you.`,
      },
      {
        question: "Will the ASTA toner fit my printer?",
        answer: `• Yes. ASTA toner cartridges are compatible with major HP, Canon, Brother, Samsung, and Xerox laser printers.
      • As printer toner suppliers in Doha, Qatar, we match the exact cartridge model for you.`,
        link: {
          text: "Printer Product Page",
          url: "/products/printer"
        }
      }
    ],

      "02 Print Quality & Usage Issues": [
        {
      question: "Why is my print faded, light, or unclear?",
      table: [
        ["Low toner level", "Replace with ASTA toner"],
        ["Dirty drum", "Clean drum or replace drum unit"],
        ["Moisture in paper", "Replace with dry A4 paper"],
        ["Low-quality toner", "Switch to ASTA toner cartridge"],
        ["Incorrect print settings", 'Set printer to "Normal / Best" quality'],
      ],
    },
   {
      question: "Why are there lines or streaks?",
      answer: `• Toner powder uneven
    • Drum nearing end of life
    • Dust inside printer
    • Fuser roller issue`,
      link: {
        text: "Printer Service Page",
        url: "/services/printer-repair"
      }
    },
    {
      question: "How do I know if my printer needs toner?",
      answer: `Your printer may need toner when you notice:

• Faded or light prints
• Missing text or uneven black areas
• Lines or streaks on the page
• "Low toner" or "Replace toner" message
• Slow or incomplete printing`,
    },
  ],

  "03 Cartridge Errors & Detection Issues": [
    {
      question: 'Why does the printer still show "Replace Cartridge"?',
      answer: `This usually happens when the chip is not recognized.
Remove the toner, clean the chip gently, reinstall securely, and restart the printer.`,
    },
    {
      question: "Printer not detecting the toner?",
      answer: `Possible reasons:
• Incorrect toner model
• Outdated firmware
• Dust on chip

Using an ASTA cartridge prevents most detection issues.`,
    },
    {
  question: "Error messages after inserting a new toner?",
  answer: `This is common in HP models. Remove and reinstall the toner properly. If the issue continues, contact our printer service team.`,
  phone: {
    text: "+974 5016 4440",
    number: "+97450164440"
  }
}
  ],

  "04 Toner Leakage & Printer Damage Concerns": [
    {
      question: "Why does toner leak inside the printer?",
      answer: `• Low-quality or damaged cartridges
• Toner shaken aggressively
• Printer tray misaligned

ASTA toner uses strict QC to prevent leakage.`,
    },
    {
      question: "Can a compatible toner damage my printer?",
      answer: `No, unless the cartridge is physically damaged.
ASTA toner cartridges follow OEM specifications.`,
    },
    {
      question: "Will compatible toner void my warranty?",
      answer: `Printer warranty remains valid unless there is physical damage.
Compatible cartridges do not automatically void warranty.`,
    },
  ],

  "05 Trust & Warranty Concerns": [
    {
      question: "Are ASTA toners original?",
      answer:
        "ASTA is a global high-quality aftermarket toner brand with strict manufacturing standards.",
    },
    {
      question: "Are you authorised to sell ASTA toner?",
      answer: `Yes.`,
      link: {
        text: "Al Afdhal",
        url: "/"
      },
      answer2: `is the official distributor of ASTA toner in Doha, Qatar, supplying both wholesale and retail customers.`
    },
  {
  question:
    "What makes Al Afdhal different from other toner suppliers in Qatar?",
  externalLink: {
    text: "Official ASTA distributor in Doha",
    url: "https://www.astaoffice.com/"
  },
  answer: `• 30+ years of industry experience
• Wholesale & retail supply
• Fast doorstep delivery
• Warranty on every ASTA toner
• Affordable pricing compared to OEM brands
• Ready stock for HP, Canon, Brother, Samsung & Xerox`,
},

    {
      question:
        "Will compatible laser toner cartridges damage my machine?",
      answer: `No. ASTA toner cartridges are safe and do not damage printers.

Reasons:
• Manufactured under strict QC
• Designed to match OEM cartridge size & toner flow
• Printer warranty unaffected unless physically damaged
• Widely used by offices & corporates in Qatar`,
    },
  ],

  "06 Cost, Page Yield & Savings": [
    {
      question: "How many times can you refill the toner cartridge?",
      answer:
        "A toner cartridge can generally be refilled up to 5–7 times depending on condition.",
    },
    {
      question: "Is ASTA toner more affordable than OEM brands?",
      answer:
        "Yes. ASTA toner is more affordable than OEM brands, making it ideal for businesses and resellers.",
    },
    {
      question: "Do you supply wholesale or retail?",
      answer:
        "We supply both wholesale and retail quantities across Qatar.",
    },
    {
      question: "Does toner expire or dry?",
      answer: `• Toner does not dry.
• Can be stored for 24–36 months.
• Keep in a dry, room-temperature area.
• Ink cartridges may dry if unused for long.`,
    },
  ],

  "07 Stock Availability & Delivery": [
   {
  question: "How can I place an order for toner cartridges in Qatar?",
  whatsapp: {
    text: "+974 5016 4440",
    number: "97450164440"
  },
  answer: `You can place an order in 4 simple steps:

1. Call or WhatsApp us at `,
  answer2: `
2. Share your printer model or cartridge number
3. Confirm quantity (single or wholesale)
4. Receive fast doorstep delivery anywhere in Qatar`
},
    {
      question:
        "Do you have ASTA toner available for all major brands?",
      answer:
        "Yes. We keep ready stock of all high-demand models.",
    },
    {
      question: "Do you offer delivery?",
      answer:
        "Yes. We provide doorstep delivery for small and bulk orders.",
    },
    {
      question: "Do you supply resellers?",
      answer:
        "Yes. As printer cartridge wholesale suppliers, we support retailers, IT shops, and corporate buyers.",
    },
    {
      question: "Can I buy ASTA toner in small quantities?",
      answer:
        "Yes. We provide both single-unit and bulk supply options.",
    },
  ],
};