"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

// Data structure for money counting machines
interface MoneyCounterModel {
  model: string;
  type: string;
  detection: string;
  idealUse: string;
}

interface BrandData {
  brand: string;
  models: MoneyCounterModel[];
}

const brandsData: BrandData[] = [
  {
    brand: "Cassida",
    models: [
      {
        model: "Cassida 6600 UV",
        type: "Note Counter",
        detection: "UV",
        idealUse: "Retail, Daily handling",
      },
      {
        model: "Cassida 5520 UV/MG",
        type: "Note Counter",
        detection: "UV, MG",
        idealUse: "Retail, Small offices",
      },
      {
        model: "Cassida 6650 UV",
        type: "High-Speed Counter",
        detection: "UV",
        idealUse: "High-volume retail, Exchange",
      },
      {
        model: "Cassida 8800 Mixed Denomination Counter",
        type: "Mixed Denomination",
        detection: "Advanced Detection",
        idealUse: "Banks, Exchange companies",
      },
      {
        model: "Cassida Zeus 2-Pocket Sorter",
        type: "2-Pocket Sorter",
        detection: "UV, MG, IR, CIS",
        idealUse: "Banks, Multi-currency operations",
      },
    ],
  },
  {
    brand: "Niyadi",
    models: [
      {
        model: "Niyadi NC-25",
        type: "Note Counter",
        detection: "UV, MG",
        idealUse: "Retail, Exchange",
      },
      {
        model: "Niyadi NC-600 UV/MG",
        type: "Note Counter",
        detection: "UV, MG",
        idealUse: "Retail, Corporate counters",
      },
      {
        model: "Niyadi NC-8800 Advanced Note Counter",
        type: "Advanced Counter",
        detection: "UV, MG, IR",
        idealUse: "Exchange, Finance desks",
      },
      {
        model: "Niyadi NC-5600 Compact Counter",
        type: "Compact Counter",
        detection: "UV",
        idealUse: "Small shops",
      },
      {
        model: "Niyadi NC-20 Mix",
        type: "Mixed Denomination Counter",
        detection: "—",
        idealUse: "Banks, Offices",
      },
    ],
  },
  {
    brand: "Hitachi",
    models: [
      {
        model: "Hitachi iH-100 1-Pocket Discriminator",
        type: "1-Pocket",
        detection: "CIS, UV, MG, IR",
        idealUse: "Retail, Back offices",
      },
      {
        model: "Hitachi iH-110 2-Pocket Counter",
        type: "2-Pocket",
        detection: "CIS, UV, MG, IR",
        idealUse: "Banks, Exchange counters",
      },
      {
        model: "Hitachi MS-4200",
        type: "4+2 Pocket Finance Sorter",
        detection: "CIS, UV, MG, IR",
        idealUse: "Banks, High-volume cash rooms",
      },
    ],
  },
];

export default function MoneyCounterBrandsAccordion() {
  const [expandedBrand, setExpandedBrand] = useState<string | null>(null);

  const toggleBrand = (brand: string) => {
    setExpandedBrand(expandedBrand === brand ? null : brand);
  };

  const handleAddToCart = (brand: string, model: string) => {
    // Add to cart logic here
    console.log(`Added ${brand} - ${model} to cart`);
    // You can integrate with your cart system here
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Heading */}
      <div className="mb-12">
        <h2 className="text-2xl md:text-2xl lg:text-5xl font-semibold leading-tight text-gray-900 mb-4 text-center lg:text-left">
          High-Demand Branded <span className="text-[#167cb8]">Money Counting Machine</span> in Doha, Qatar
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-[#00648f] to-[#167cb8] rounded-full mb-2"></div>
        <p className="text-gray-600 text-sm md:text-base">Explore our premium collection of trusted money counting machines</p>
      </div>

      {/* Accordion Container */}
      <div className="space-y-5">
        {brandsData.map((brandData, index) => {
          const isExpanded = expandedBrand === brandData.brand;

          return (
            <motion.div
              key={brandData.brand}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-[#00648f]/30"
            >
              {/* Accordion Header */}
              <button
                onClick={() => toggleBrand(brandData.brand)}
                className={`w-full flex items-center justify-between p-6 md:p-7 text-left transition-all duration-300 ${isExpanded
                  ? "bg-gradient-to-r from-[#00648f] to-[#167cb8] text-white"
                  : "bg-gradient-to-r from-gray-50 via-white to-gray-50 hover:from-[#00648f]/5 hover:via-white hover:to-[#00648f]/5"
                  }`}
              >
                <div className="flex items-center gap-4">
                  {/* <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg ${isExpanded
                    ? "bg-white/20 text-white"
                    : "bg-[#00648f] text-white"
                    }`}>
                    {brandData.brand.charAt(0)}
                  </div> */}
                  <h3 className={`text-xl md:text-2xl font-bold ${isExpanded ? "text-white" : "text-gray-900"
                    }`}>
                    Alafdhal {brandData.brand} Models
                  </h3>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-sm font-medium hidden sm:block ${isExpanded ? "text-white/90" : "text-gray-600"
                    }`}>
                    {brandData.models.length} Models
                  </span>
                  <ChevronDown
                    className={`w-6 h-6 transition-transform duration-300 flex-shrink-0 ${isExpanded ? "rotate-180 text-white" : "text-gray-600"
                      }`}
                  />
                </div>
              </button>

              {/* Accordion Content */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 md:p-8 bg-gradient-to-br from-gray-50/50 to-white">
                      {/* Table Container - Responsive */}
                      <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-inner">
                        <table className="w-full border-collapse bg-white">
                          {/* Table Header */}
                          <thead>
                            <tr className="bg-gradient-to-r from-[#00648f] to-[#167cb8] text-white">
                              <th className="px-4 py-4 md:px-6 md:py-5 text-left text-xs md:text-sm font-bold uppercase tracking-wider">
                                Brand
                              </th>
                              <th className="px-4 py-4 md:px-6 md:py-5 text-left text-xs md:text-sm font-bold uppercase tracking-wider">
                                Model
                              </th>
                              <th className="px-4 py-4 md:px-6 md:py-5 text-left text-xs md:text-sm font-bold uppercase tracking-wider">
                                Machine Type
                              </th>
                              <th className="px-4 py-4 md:px-6 md:py-5 text-left text-xs md:text-sm font-bold uppercase tracking-wider">
                                Counterfeit Detection
                              </th>
                              <th className="px-4 py-4 md:px-6 md:py-5 text-left text-xs md:text-sm font-bold uppercase tracking-wider">
                                Ideal Business Use
                              </th>
                              <th className="px-4 py-4 md:px-6 md:py-5 text-center text-xs md:text-sm font-bold uppercase tracking-wider">
                                Buy
                              </th>
                            </tr>
                          </thead>
                          {/* Table Body */}
                          <tbody className="divide-y divide-gray-100">
                            {brandData.models.map((model, modelIndex) => (
                              <motion.tr
                                key={modelIndex}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  delay: modelIndex * 0.03,
                                  duration: 0.3,
                                }}
                                className="hover:bg-gradient-to-r hover:from-[#00648f]/5 hover:to-[#167cb8]/5 transition-all duration-200 border-b border-gray-100"
                              >
                                <td className="px-4 py-4 md:px-6 md:py-5 whitespace-nowrap">
                                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs md:text-sm font-semibold bg-[#00648f]/10 text-[#00648f]">
                                    {brandData.brand}
                                  </span>
                                </td>
                                <td className="px-4 py-4 md:px-6 md:py-5 text-sm md:text-base font-medium text-gray-900">
                                  {model.model}
                                </td>
                                <td className="px-4 py-4 md:px-6 md:py-5 text-sm md:text-base text-gray-700">
                                  {model.type}
                                </td>
                                <td className="px-4 py-4 md:px-6 md:py-5 text-sm md:text-base text-gray-700">
                                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-green-50 text-green-700 text-xs font-medium">
                                    {model.detection}
                                  </span>
                                </td>
                                <td className="px-4 py-4 md:px-6 md:py-5 text-sm md:text-base text-gray-600">
                                  {model.idealUse}
                                </td>
                                <td className="px-4 py-4 md:px-6 md:py-5 text-center">
                                  <Button
                                    onClick={() =>
                                      handleAddToCart(
                                        brandData.brand,
                                        model.model
                                      )
                                    }
                                    size="sm"
                                    className="text-xs md:text-sm px-4 md:px-6 py-2 md:py-2.5 bg-gradient-to-r from-[#00648f] to-[#167cb8] hover:from-[#005a7a] hover:to-[#00648f] text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105"
                                  >
                                    <ShoppingCart className="w-4 h-4 md:w-4 md:h-4 mr-2" />
                                    Buy now
                                  </Button>
                                </td>
                              </motion.tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

