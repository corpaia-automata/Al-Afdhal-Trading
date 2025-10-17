"use client"

import { motion } from "framer-motion"

export function SiteFooter() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <motion.div
          className="grid gap-6 md:grid-cols-3"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <img src="/generic-brand-logo.png" alt="Brand logo" className="h-7 w-auto" />
            <p className="mt-3 text-sm text-gray-600">
              Wholesale & retail IT products with quality repair services in Qatar.
            </p>
          </div> 
          <div>
            <h4 className="font-medium">Contact</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li>+974 5018 4440</li>
              <li>sales@alfadhaiqatar.com</li>
              <li>Doha, Qatar</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium">Quick Links</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li>
                <a href="#repair" className="hover:text-gray-900">
                  Repair Service
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-gray-900">
                  Products
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-gray-900">
                  Industries
                </a>
              </li>
            </ul>
          </div>
        </motion.div>
        <div className="mt-8 border-t pt-6 text-xs text-gray-500">
          © {new Date().getFullYear()} All rights reserved.
        </div>
      </div>
    </footer>
  )
}
