'use client';

import { FiCheckCircle, FiHome, FiShoppingBag } from 'react-icons/fi';
import Link from 'next/link';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

export default function CheckoutSuccessPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md mx-auto text-center">
          <div className="mb-8">
            <FiCheckCircle size={64} className="mx-auto text-green-500 mb-4" />
            <h1 className="text-3xl font-black text-white mb-4">Order Confirmed!</h1>
            <p className="text-gray-400 mb-6">
              Thank you for your order. We've received your order and will begin processing it shortly.
            </p>
            <p className="text-gray-400 text-sm">
              You will receive an email confirmation with your order details and tracking information.
            </p>
          </div>

          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center w-full bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              <FiHome className="mr-2" size={16} />
              Return to Home
            </Link>
            
            <Link
              href="/products"
              className="inline-flex items-center justify-center w-full border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-black transition-colors"
            >
              <FiShoppingBag className="mr-2" size={16} />
              Continue Shopping
            </Link>
          </div>

          <div className="mt-8 p-4 rounded-lg">
            <h3 className="text-white font-medium mb-2">What happens next?</h3>
            <ul className="text-sm text-gray-400 space-y-1 text-left">
              <li>• We'll process your order within 1-2 business days</li>
              <li>• You'll receive shipping confirmation via email</li>
              <li>• You can track your order using the tracking number provided</li>
            </ul>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
} 