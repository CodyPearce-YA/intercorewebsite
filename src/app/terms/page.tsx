'use client';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-black text-white mb-4">Terms and Conditions</h1>
            <p className="text-gray-400">
              Last updated: {new Date().toLocaleDateString('en-GB')}
            </p>
          </div>

          <div className="space-y-8 text-gray-300">
            <section>
              <h2 className="text-xl font-bold text-white mb-4">1. Introduction</h2>
              <p className="mb-4">
                These Terms and Conditions ("Terms") govern your use of the Intercore website and the purchase of products from our online store.
              </p>
              <p>
                By accessing our website and placing orders, you agree to be bound by these Terms. If you do not agree with any part of these Terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">2. Definitions</h2>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>"We," "us," "our":</strong> Intercore and its affiliates</li>
                <li><strong>"You," "your," "customer":</strong> The individual or entity using our services</li>
                <li><strong>"Website":</strong> The Intercore online store and related services</li>
                <li><strong>"Products":</strong> Audio equipment and related items offered for sale</li>
                <li><strong>"Order":</strong> A request to purchase products from our website</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">3. Account Registration</h2>
              <p className="mb-4">
                To place orders, you may be required to create an account. You are responsible for:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Providing accurate and complete information</li>
                <li>Maintaining the security of your account credentials</li>
                <li>All activities that occur under your account</li>
                <li>Notifying us immediately of any unauthorized use</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">4. Product Information</h2>
              <p className="mb-4">
                We strive to provide accurate product information, including:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Product descriptions and specifications</li>
                <li>Pricing information</li>
                <li>Availability status</li>
                <li>Product images</li>
              </ul>
              <p className="mt-4">
                However, we do not guarantee the accuracy, completeness, or reliability of any product information. Product images are for illustrative purposes only.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">5. Pricing and Payment</h2>
              <p className="mb-4">
                All prices are displayed in EUR and include applicable taxes unless otherwise stated.
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Prices are subject to change without notice</li>
                <li>Payment must be made at the time of order placement</li>
                <li>We accept major credit cards and other payment methods as displayed</li>
                <li>All payments are processed securely through our payment providers</li>
                <li>Orders are not confirmed until payment is successfully processed</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">6. Ordering and Acceptance</h2>
              <p className="mb-4">
                By placing an order, you:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li>Confirm that all information provided is accurate</li>
                <li>Agree to pay the specified price</li>
                <li>Authorize us to process your payment</li>
                <li>Confirm that you have the legal capacity to enter into this agreement</li>
              </ul>
              <p>
                We reserve the right to accept or decline any order at our discretion. Orders are not confirmed until you receive an order confirmation email.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">7. Shipping and Delivery</h2>
              <p className="mb-4">
                We ship to addresses within the European Union and other specified regions.
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Delivery times are estimates and may vary</li>
                <li>Risk of loss and title transfer upon delivery to the carrier</li>
                <li>You are responsible for providing accurate shipping information</li>
                <li>Additional shipping charges may apply for certain locations</li>
                <li>We are not liable for delays beyond our control</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">8. Returns and Refunds</h2>
              <p className="mb-4">
                You have the right to return products within 14 days of receipt under EU consumer protection laws.
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Products must be unused and in original packaging</li>
                <li>Return shipping costs are your responsibility unless the product is defective</li>
                <li>Refunds will be processed within 14 days of receiving the returned item</li>
                <li>Defective products may be returned for replacement or refund</li>
                <li>Some products may be excluded from returns (e.g., custom orders)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">9. Warranty and Support</h2>
              <p className="mb-4">
                Our products come with manufacturer warranties as specified in product descriptions.
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Warranty terms vary by product and manufacturer</li>
                <li>Warranty claims must be made within the specified warranty period</li>
                <li>We provide customer support for product-related inquiries</li>
                <li>Technical support may be available for certain products</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">10. Intellectual Property</h2>
              <p className="mb-4">
                All content on our website, including but not limited to:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Text, graphics, logos, and images</li>
                <li>Product designs and specifications</li>
                <li>Software and code</li>
                <li>Trademarks and trade names</li>
              </ul>
              <p className="mt-4">
                Are owned by Intercore or our licensors and are protected by intellectual property laws. You may not use, reproduce, or distribute this content without our written permission.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">11. Limitation of Liability</h2>
              <p className="mb-4">
                To the maximum extent permitted by law, Intercore shall not be liable for:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Indirect, incidental, or consequential damages</li>
                <li>Loss of profits, data, or business opportunities</li>
                <li>Damages arising from use of our products</li>
                <li>Third-party actions or content</li>
              </ul>
              <p className="mt-4">
                Our total liability shall not exceed the amount paid for the specific product giving rise to the claim.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">12. Privacy and Data Protection</h2>
              <p>
                Your privacy is important to us. Please review our Privacy Policy, which is incorporated into these Terms by reference. We process your personal data in accordance with GDPR and other applicable data protection laws.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">13. Governing Law and Jurisdiction</h2>
              <p className="mb-4">
                These Terms are governed by the laws of [Your Country], without regard to conflict of law principles.
              </p>
              <p>
                Any disputes arising from these Terms or your use of our services shall be resolved in the courts of [Your Country], unless mandatory consumer protection laws provide otherwise.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">14. Changes to Terms</h2>
              <p>
                We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting on our website. Your continued use of our services after changes constitutes acceptance of the new Terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">15. Contact Information</h2>
              <p className="mb-4">
                If you have any questions about these Terms, please contact us:
              </p>
              <div className="bg-neutral-800 p-4 rounded-lg">
                <p><strong>Email:</strong> info@intercorecable.com</p>
                <p><strong>Address:</strong> Oberlandstr 13 - 14, 12099 Berlin, Germany</p>
                <p><strong>Phone:</strong> +49 000 000 0000</p>
              </div>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
} 