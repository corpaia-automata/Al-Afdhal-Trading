import React from 'react';

const TermsPage = () => {
  return (
    <main className="max-w-6xl mx-auto p-8 mt-32">
      <h1 className="text-5xl font-bold mt-5 text-center mb-6">Terms & Conditions</h1>
      
      <p>Welcome to Al Afdhal Trading (Qatar). These Terms and Conditions outline the rules and regulations for using our website and purchasing our products or services. By accessing or purchasing from our site, you agree to these terms in full. Please read them carefully before placing any orders.</p>

      <section className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">1. About Us</h2>
        <p>Al Afdhal Trading is a Qatar-based IT supplier offering a wide range of genuine technology products and services, including:</p>
        <ul className="list-disc ml-5">
          <li>Computers & Laptops</li>
          <li>Printers & Toners</li>
          <li>Accessories & Networking Equipment</li>
          <li>IT Repairs & Maintenance</li>
        </ul>
        <p>Our goal is to deliver trusted products, reliable service, and customer satisfaction.</p>
      </section>

      <section className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">2. Products and Services</h2>
        <ul className="list-disc ml-5">
          <li>All products listed on our website are subject to availability.</li>
          <li>Product images, specifications, and descriptions are for reference only.</li>
          <li>We reserve the right to change, update, or discontinue products or services at any time without prior notice.</li>
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">3. Pricing and Payment</h2>
        <ul className="list-disc ml-5">
          <li>All prices are in Qatari Riyals (QAR).</li>
          <li>Prices may change without prior notice.</li>
          <li>The final price is confirmed at checkout or in your quotation.</li>
          <li>Payments are accepted in cash or through approved payment methods shown on our site.</li>
          <li>Orders are processed only after full payment is received.</li>
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">4. Delivery and Pickup</h2>
        <ul className="list-disc ml-5">
          <li>We provide doorstep delivery across Qatar.</li>
          <li>Delivery time depends on stock availability and location.</li>
          <li>Please ensure all delivery details are correct when placing your order.</li>
          <li>Additional delivery or installation fees (if applicable) will be communicated before order confirmation.</li>
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">5. Returns and Refund Policy</h2>
        <ul className="list-disc ml-5">
          <li>Returns are accepted within 7 days of purchase with the original invoice.</li>
          <li>Returned products must be unopened, unused, and in original packaging.</li>
          <li>Opened, used, or damaged products will not be accepted.</li>
          <li>Refunds are processed after inspection and approval.</li>
          <li>Non-returnable items: Software, printer toners, ink cartridges, and other consumables.</li>
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">6. Warranty Policy</h2>
        <ul className="list-disc ml-5">
          <li>All products are covered by the manufacturer’s standard warranty only.</li>
          <li>Warranty claims require the original purchase invoice.</li>
          <li>Warranty does not cover damage caused by misuse, accidents, or unauthorized repairs.</li>
          <li>Al Afdhal Trading is not responsible for delays or denials by the manufacturer during warranty claims.</li>
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">7. Repairs and Maintenance</h2>
        <ul className="list-disc ml-5">
          <li>Repair services are offered for selected IT devices.</li>
          <li>Service fees are communicated and confirmed before work begins.</li>
          <li>Customers must collect repaired items within 30 days after being notified.</li>
          <li>Al Afdhal Trading is not responsible for data loss during repair or maintenance services.</li>
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">8. Limitation of Liability</h2>
        <ul className="list-disc ml-5">
          <li>Al Afdhal Trading will not be liable for any indirect or consequential losses resulting from product use, service delays, or unavailability.</li>
          <li>Our total liability will not exceed the original purchase price of the product or service.</li>
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">9. Governing Law</h2>
        <p>These Terms and Conditions are governed by the laws of the State of Qatar. Any disputes will be handled under the exclusive jurisdiction of Qatari courts.</p>
      </section>

      <section className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">10. Contact Us</h2>
        <p>For any questions or clarifications regarding these Terms and Conditions, please contact us:</p>
        <ul className="list-disc ml-5">
          <li>Email: sales@afdhalqatar.com</li>
          <li>Phone: +974 5016 4440</li>
          <li>Address: Masafi Street, Musheireb, Doha, Qatar, P.O. Box 31810</li>
        </ul>
      </section>

    </main>
  );
};

export default TermsPage;
