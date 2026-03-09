export type FAQItem = {
  question: string;
  answer?: string;
  answer2?: string;
  table?: string[][];
  link?: { text: string; url: string };
  phone?: { text: string; number: string };
  externalLink?: { text: string; url: string };
  whatsapp?: { text: string; number: string };
};

export const moneyCounterFaqData: Record<string, FAQItem[]> = {
  "Counting Accuracy & Note Handling": [
    {
      question: "Do the machines detect counterfeit notes?",
      answer:
        "Yes. All our money counting machines in Qatar use advanced counterfeit detection systems to identify and reject fake, altered, or suspicious currency during counting.",
    },
    {
      question: "Does it stop when notes are stuck or folded?",
      answer:
        "Yes. Machines stop automatically when notes are stuck, folded, overlapped, or skewed.\n• Detection systems include double-note, half-note, chain-note, and skew detection.\n• The display shows the exact error so the operator can remove the note.\n• Prevents miscounts and protects accuracy during fast counting.",
    },
    {
      question: "Can it count old, worn, or damaged notes?",
      answer:
        "Yes, the machine can count old and worn notes reliably; only severely damaged notes are rejected for security.",
      table: [
        ["Condition", "Machine Handling"],
        ["Old or worn notes", "Counted accurately using IR and CIS scanning."],
        ["Slightly damaged edges", "Accepted if core security areas are intact."],
        ["Wrinkled or soft notes", "Stabilized by anti-jam rollers."],
        ["Torn or missing parts", 'May be flagged as "suspect" for safety.'],
      ],
    },
    {
      question: "Does it miscount during fast operation?",
      answer:
        "No. Machines maintain accuracy even at high speed using double-note, chain-note, and half-note detection systems.\n• IR and CIS sensors scan each note, preventing misreads at 1,000–1,600 notes/min (Cassida & Hitachi speeds).\n• Heavy-duty motors ensure stable feeding without slipping or jitter.",
    },
  ],

  "Fake Note Detection & Security": [
    {
      question: "What are the error detect system in the brands?",
      answer:
        "All the brands we supply include multi-level error detection, but Hitachi provides the most advanced system with dual-CIS, skew detection, and high-accuracy counterfeit screening designed for banks and cash centers.",
      table: [
        ["Brand", "Error Detection Systems"],
        [
          "Cassida",
          "Double-note detection, Half-note detection, Chain-note detection, IR mismatch, UV/MG fail alerts",
        ],
        [
          "Nagachi (Nigachi)",
          "Double-note detection, UV/MG/IR error alerts, Basic chain-note detection",
        ],
        [
          "Hitachi",
          "Dual-CIS scanning, Double-note detection, Half-note detection, Skew detection, Suspect-note alarm, Thread detection (MT/DD), Full IR/CIS mismatch alerts",
        ],
      ],
    },
    {
      question: "Can it detect fake currency?",
      answer:
        "• Yes. All the money counting machines we supply can detect fake currency during counting.\n• Machines check the note's paper, ink, magnetic strips, and printed patterns for authenticity.\n• Hitachi's dual-CIS models provide bank-grade fake note detection.\n• Suspicious notes are automatically rejected or stopped for review.\n• Suitable for retail counters, corporate offices, exchange houses, and banks in Doha, Qatar.",
    },
    {
      question: "Does it support UV, MG, IR, CIS detection?",
      answer:
        "All brands support UV, MG, and IR detection, while mid-range and high-end Cassida, Nagachi, and Hitachi models also include CIS for advanced image-based authentication.",
    },
  ],

  "Multi-Currency & Mixed Notes": [
    {
      question: "Does it support multiple currencies?",
      answer:
        "• Yes. All the money counting machines in Doha, Qatar that we supply support multiple currencies including QAR, USD, EUR, AED, GBP, and INR.\n• Cassida and Nagachi models include multi-currency firmware with regular updates.\n• Hitachi bank-grade models support up to 40+ currencies, ideal for exchange houses and banks.\n• Machines adjust detection profiles based on the selected currency for higher accuracy.\n• Works seamlessly for retail counters, corporate offices, and high-volume businesses.",
    },
    {
      question: "Can it sort mixed denominations?",
      answer:
        "Mixed denomination sorting is available in value counters and bank-grade counters, making them the best note counting machine options for exchange houses and large corporations.",
    },
    {
      question: "Does it identify old and new currency series?",
      answer:
        "• Yes. Machines recognize both old and new currency series using updated UV, MG, IR, and CIS profiles.\n• Hitachi's dual-CIS scanners read the full note image, allowing precise identification of older designs.\n• Cassida and Nagachi models use IR pattern matching to read the note layout, even if the design is slightly different.",
    },
  ],

  "Machine Durability & Heavy Use": [
    {
      question: "Are the machines suitable for heavy usage daily?",
      answer:
        "• Yes. All the money counting machines in Qatar that we supply are designed for continuous daily operation in retail, corporate, and banking environments.\n• Cassida & Hitachi use heavy-duty motors built for high-volume cash handling.\n• Machines include anti-jam rollers and stable feeding systems to handle long hours of usage.\n• Hitachi iH-series models support bank-grade, 24/7 usage for exchange houses and cash centers.\n• Stacker and hopper capacities (300–500 notes) support uninterrupted counting cycles.\n• Cassida 9900 and Nagachi NC-550 are built for continuous counting with minimal downtime.\n• All machines include 1-year warranty and local support as a cash counting machine supplier in Doha, Qatar.",
    },
    {
      question: "Does it overheat after long usage?",
      answer:
        "As a cash counting machine supplier in Qatar, we guide customers to choose the right model based on customer requirement, whether they need a branded cash counting machine for retail or a bank-grade automatic money counting machine for heavy workloads.",
      table: [
        ["Brand", "Long Usage / Overheating Capability"],
        [
          "Cassida",
          "Designed for continuous daily operation; 9900 series supports 24/7 usage.",
        ],
        [
          "Hitachi",
          "Built for heavy-duty, bank-grade continuous use; stable for long hours.",
        ],
        [
          "Nagachi (Basic Models)",
          "Suitable for medium retail use; not specified for long continuous sessions.",
        ],
      ],
    },
    {
      question: "What is the warranty and after-sale services?",
      answer:
        "• All machines come with a 1-year warranty covering mechanical and electronic components.\n• We provide service, calibration, and repairs for all brands we supply (Cassida, Nagachi, Hitachi).\n• Remote assistance is provided for software settings, minor errors, and updates.\n• For businesses buying multiple units, extended support options are available.",
    },
    {
      question: "What is the counting speed?",
      answer:
        "As a money counting machine supplier in Qatar, we help businesses choose the right speed range based on their daily cash volume and workflow.",
      table: [
        ["Brand", "Typical Counting Speed"],
        ["Nagachi", "900 – 1,000 notes/min"],
        ["Cassida", "1,000 – 1,300 notes/min"],
        ["Hitachi", "1,200 – 1,500 notes/min (bank-grade)"],
      ],
    },
  ],

  "Ease of Operation & Daily Usability": [
    {
      question: "Is it easy for staff to use?",
      answer:
        "• Yes. All our branded money counting machines are simple, easy-to-understand controls.\n• Machines include Auto-Start, Batch Mode, Add Mode, and clear display indicators.\n• Buttons and settings are minimal, making them suitable for retail staff and new operators.\n• LED/LCD or touch display models (Hitachi & premium Cassida) offer guided instructions.",
    },
    {
      question: "What happens when a note is rejected?",
      answer:
        "• The machine stops immediately and displays the reason (UV fail, MG fail, IR mismatch, Double-note, Skew).\n• In Hitachi dual-pocket models, the suspicious note moves automatically to a reject pocket.\n• Counting continues without losing progress after the rejected note is removed.\n• Staff can re-insert or visually verify the rejected note as needed.",
    },
    {
      question:
        "Do you offer staff training, delivery, and installation in Qatar?",
      answer:
        "Yes. We provide complete support as a trusted cash counting machine supplier in Qatar.\n• Free delivery within Qatar.\n• On-site installation and machine setup.\n• Calibration at the time of delivery.\n• Staff training on daily usage, modes, and error handling.\n• After-sale support and assistance.",
    },
    {
      question: "What is error detection technology?",
      table: [
        ["Technology", "What It Detects", "Supported By"],
        ["UV", "Paper quality & security marks", "Cassida, Nagachi, Hitachi"],
        ["MG", "Magnetic ink & strips", "Cassida, Nagachi, Hitachi"],
        ["IR", "Size, pattern, print density", "All brands"],
        [
          "CIS",
          "Full image scan (high accuracy)",
          "Cassida 7880/9900, Nagachi NC-850, Hitachi iH series",
        ],
        [
          "MT/DD",
          "Thread detection & double-note detection",
          "Hitachi (bank-grade)",
        ],
      ],
    },
  ],
};