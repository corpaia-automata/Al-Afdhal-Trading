export type MoneyCounterFAQItem = {
  question: string;
  answer?: string;
  answer2?: string;
  table?: string[][];
  phone?: { text: string; number: string };
};

export const moneyCounterFaqs: MoneyCounterFAQItem[] = [
  {
    question: "Which money counting machine brands do you offer, and how do they compare?",
    answer: "We supply three major branded cash counting machine categories in Qatar: Cassida, Nagachi, and Hitachi.",
    table: [
      ["Feature", "Cassida", "Nagachi", "Hitachi"],
      ["Price Range", "Mid", "Low", "Premium"],
      ["Accuracy", "High", "Medium", "Very High"],
      ["Value Counting", "Yes (selected models)", "Yes (selected models)", "Yes (all models)"],
      ["Fitness Sorting", "No", "No", "Yes"],
      ["CIS Sensor", "Yes", "Yes", "Dual CIS"],
      ["Suitable For", "Retail & Corporate", "Small–Medium Retail", "Banks & Exchange Houses"],
    ],
  },
  {
    question: "Which currencies are supported by your cash counting machines?",
    answer:
      "All our money counting machines in Qatar support multi-currency use.\n\nSupported currencies include:\n• QAR\n• USD\n• EUR\n• AED\n• GBP\n• INR",
    answer2:
      "High-end Cassida and Hitachi models use CIS sensors for advanced mixed-currency recognition.",
  },
  {
    question: "Do you offer wholesale pricing, and what is the minimum order quantity (MOQ)?",
    answer:
      "1. Yes, wholesale pricing is available for bulk orders.\n\n2. MOQ varies by brand:\n   • Nagachi: 10 units\n   • Cassida: 5 units\n   • Hitachi: 3 units\n\nKnow more about MOQ and pricing you can connect on this number +974 5016 4440",
    phone: {
      text: "+974 5016 4440",
      number: "+97450164440",
    },
  },
  {
    question: "Do you provide maintenance, calibration, and spare parts in Qatar?",
    answer:
      "• Yes, we offer maintenance and calibration for all brands we supply.\n• Spare parts are available locally for fast replacement.\n• 1-year warranty is included with all purchases.\n• Remote support is available for settings and minor issues.",
  },
  {
    question: "Which money counting machine is best for my business type?",
    answer: "As a cash counting machine supplier in Qatar, we help businesses select the right model based on daily cash volume.",
    table: [
      ["Business Type", "Recommended Models"],
      ["Small Shops", "Nagachi NC-210, Cassida 5520"],
      ["Medium Retail", "Nagachi NC-330, Cassida 6650"],
      ["Hypermarkets", "Nagachi NC-890, Cassida 7880"],
      ["Corporates", "Cassida 9900"],
      ["Banks", "Hitachi iH-210, iH-310"],
      ["Exchange Houses / Cash Centers", "Hitachi iH-500"],
    ],
  },
  {
    question: "Do mixed-value counting machines provide detailed reporting?",
    answer:
      "Yes. Mixed-value models like Cassida 7880, Nagachi NC-890, and Hitachi iH-series support:\n• Total value reports\n• Denomination breakdown\n• Batch reports",
  },
  {
    question: "What other products do you sell besides money counting machines?",
    answer:
      "We are not only a cash counting machine supplier. We also offer other IT Products like printers, scanners, toners & Ink, laptop, computer, barcode printer and scanners and IT accessories, making it easy for businesses to purchase all essential office items from one trusted source.",
  },
  {
    question: "Which money counting machine model is most popular in Qatar?",
    answer:
      "According to your internal product data, these models are most sold in Qatar:\n• Cassida 5520 – top retail/corporate model\n• Nagachi NC-330 – best-selling Nagachi model\n• Hitachi iH-210 – most popular in banks\n\nThese are the most trusted branded cash counting machines chosen by business owners and purchase managers in Qatar.",
  },
];