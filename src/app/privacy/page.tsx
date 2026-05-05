'use client';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-black">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-black text-white mb-4">Privacy Policy</h1>
            <p className="text-gray-400">
              Last updated: {new Date().toLocaleDateString('en-GB')}
            </p>
          </div>

          <div className="space-y-8 text-gray-300">
            <section>
              <h2 className="text-xl font-bold text-white mb-4">1. Introduction</h2>
              <p className="mb-4">
                Intercore ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
              </p>
              <p>
                This policy complies with the General Data Protection Regulation (GDPR) and other applicable data protection laws in the European Union.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">2. Information We Collect</h2>
              
              <h3 className="text-lg font-semibold text-white mb-2">2.1 Personal Information</h3>
              <p className="mb-4">
                We may collect the following personal information:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li>Name and contact information (email address, phone number)</li>
                <li>Shipping and billing addresses</li>
                <li>Payment information (processed securely by our payment providers)</li>
                <li>Order history and preferences</li>
                <li>Communication preferences</li>
              </ul>

              <h3 className="text-lg font-semibold text-white mb-2">2.2 Automatically Collected Information</h3>
              <p className="mb-4">
                We may automatically collect certain information when you visit our website:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>IP address and location data</li>
                <li>Browser type and version</li>
                <li>Operating system</li>
                <li>Pages visited and time spent on pages</li>
                <li>Referring website</li>
                <li>Device information</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">3. How We Use Your Information</h2>
              <p className="mb-4">We use your information for the following purposes:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Process and fulfill your orders</li>
                <li>Communicate with you about your orders</li>
                <li>Provide customer support</li>
                <li>Send marketing communications (with your consent)</li>
                <li>Improve our website and services</li>
                <li>Comply with legal obligations</li>
                <li>Prevent fraud and ensure security</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">4. Legal Basis for Processing</h2>
              <p className="mb-4">Under GDPR, we process your personal data based on the following legal grounds:</p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Contract:</strong> To fulfill our contractual obligations when you place an order</li>
                <li><strong>Consent:</strong> For marketing communications and non-essential cookies</li>
                <li><strong>Legitimate Interest:</strong> To improve our services and prevent fraud</li>
                <li><strong>Legal Obligation:</strong> To comply with applicable laws and regulations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">5. Cookies and Tracking Technologies</h2>
              <p className="mb-4">
                We use cookies and similar technologies to enhance your browsing experience. You can control cookie settings through your browser or our cookie consent banner.
              </p>
              
              <h3 className="text-lg font-semibold text-white mb-2">5.1 Types of Cookies We Use</h3>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Necessary Cookies:</strong> Essential for website functionality</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our website</li>
                <li><strong>Marketing Cookies:</strong> Used for advertising and marketing purposes</li>
                <li><strong>Functional Cookies:</strong> Enable enhanced functionality and personalization</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">6. Data Sharing and Disclosure</h2>
              <p className="mb-4">We may share your information with:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Payment processors to complete transactions</li>
                <li>Shipping partners to deliver your orders</li>
                <li>Service providers who assist in our operations</li>
                <li>Legal authorities when required by law</li>
                <li>Business partners with your explicit consent</li>
              </ul>
              <p className="mt-4">
                We do not sell, trade, or rent your personal information to third parties for marketing purposes.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">7. Data Security</h2>
              <p className="mb-4">
                We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.
              </p>
              <p>
                However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">8. Your Rights Under GDPR</h2>
              <p className="mb-4">As a data subject, you have the following rights:</p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Right of Access:</strong> Request a copy of your personal data</li>
                <li><strong>Right to Rectification:</strong> Correct inaccurate or incomplete data</li>
                <li><strong>Right to Erasure:</strong> Request deletion of your personal data</li>
                <li><strong>Right to Restrict Processing:</strong> Limit how we process your data</li>
                <li><strong>Right to Data Portability:</strong> Receive your data in a structured format</li>
                <li><strong>Right to Object:</strong> Object to processing based on legitimate interests</li>
                <li><strong>Right to Withdraw Consent:</strong> Withdraw consent at any time</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">9. Data Retention</h2>
              <p className="mb-4">
                We retain your personal data only for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required by law.
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Order information: 7 years (for tax and accounting purposes)</li>
                <li>Marketing communications: Until you unsubscribe</li>
                <li>Website analytics: 26 months</li>
                <li>Customer support records: 3 years</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">10. International Data Transfers</h2>
              <p>
                Your personal data may be transferred to and processed in countries outside the European Economic Area (EEA). We ensure appropriate safeguards are in place to protect your data in accordance with GDPR requirements.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">11. Children's Privacy</h2>
              <p>
                Our services are not intended for children under 16 years of age. We do not knowingly collect personal information from children under 16. If you believe we have collected such information, please contact us immediately.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">12. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last updated" date.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">13. Contact Us</h2>
              <p className="mb-4">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-gray-900 p-4 rounded-lg">
                <p><strong>Email:</strong> info@intercorecable.com</p>
                <p><strong>Address:</strong> Oberlandstr 13 - 14, 12099 Berlin, Germany</p>
                <p><strong>Phone:</strong> +49 000 000 0000</p>
              </div>
              <p className="mt-4">
                You also have the right to lodge a complaint with your local data protection authority if you believe we have not addressed your concerns adequately.
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
} 