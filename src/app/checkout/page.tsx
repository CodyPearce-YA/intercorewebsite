'use client';

import { useState } from 'react';
import { useCartStore } from '@/app/lib/cartStore';
import { FiArrowLeft, FiLock } from 'react-icons/fi';
import Link from 'next/link';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

interface CheckoutFormData {
  email: string;
  firstName: string;
  lastName: string;
  company?: string;
  address: string;
  address2?: string;
  city: string;
  state?: string;
  zipCode: string;
  country: string;
  phone?: string;
  acceptMarketing: boolean;
  acceptTerms: boolean;
  acceptPrivacy: boolean;
}

export default function CheckoutPage() {
  const { items, getTotalItems, getTotalPrice, clearCart } = useCartStore();
  
  const [formData, setFormData] = useState<CheckoutFormData>({
    email: '',
    firstName: '',
    lastName: '',
    company: '',
    address: '',
    address2: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    phone: '',
    acceptMarketing: false,
    acceptTerms: false,
    acceptPrivacy: false,
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'EUR',
    }).format(price);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log('Checkout form submitted:', formData);
    
    // Here you would typically:
    // 1. Validate the form data
    // 2. Send to your backend API
    // 3. Create a payment intent with Stripe
    // 4. Redirect to payment confirmation
    
    setIsSubmitting(false);
    
    // For demo purposes, clear cart and redirect
    clearCart();
    window.location.href = '/checkout/success';
  };

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="text-center">
            <h1 className="text-3xl font-black text-white mb-4">No Items in Cart</h1>
            <p className="text-gray-400 mb-8">
              You need to add items to your cart before checking out.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              <FiArrowLeft className="mr-2" size={16} />
              Continue Shopping
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8">
            <Link
              href="/cart"
              className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-4"
            >
              <FiArrowLeft className="mr-2" size={16} />
              Back to Cart
            </Link>
            <h1 className="text-3xl font-black text-white mb-2">Checkout</h1>
            <p className="text-gray-400">
              Complete your order by providing your details below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Contact Information */}
                <div className="bg-custom-gray-600 p-6">
                  <h2 className="text-xl font-bold text-white mb-6">Contact Information</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-custom-gray-400 border-b border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-colors"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-400 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-custom-gray-400 border-b border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-colors"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                </div>

                {/* Shipping Information */}
                <div className="bg-custom-gray-400 p-6">
                  <h2 className="text-xl font-bold text-white mb-6">Shipping Information</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-400 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-custom-gray-600 border-b border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-colors"
                        placeholder="John"
                      />
                    </div>

                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-400 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-custom-gray-400 border-b border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-colors"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label htmlFor="company" className="block text-sm font-medium text-gray-400 mb-2">
                      Company (Optional)
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-custom-gray-400 border-b border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-colors"
                      placeholder="Company Name"
                    />
                  </div>

                  <div className="mb-6">
                    <label htmlFor="address" className="block text-sm font-medium text-gray-400 mb-2">
                      Address *
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-custom-gray-400 border-b border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-colors"
                      placeholder="123 Main Street"
                    />
                  </div>

                  <div className="mb-6">
                    <label htmlFor="address2" className="block text-sm font-medium text-gray-400 mb-2">
                      Address Line 2 (Optional)
                    </label>
                    <input
                      type="text"
                      id="address2"
                      name="address2"
                      value={formData.address2}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-custom-gray-400 border-b border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-colors"
                      placeholder="Apartment, suite, etc."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label htmlFor="city" className="block text-sm font-medium text-gray-400 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-cutom-gray-400 border-b border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-colors"
                        placeholder="New York"
                      />
                    </div>

                    <div>
                      <label htmlFor="state" className="block text-sm font-medium text-gray-400 mb-2">
                        State/Province
                      </label>
                      <input
                        type="text"
                        id="state"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-cutsom-gray-400 border-b border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-colors"
                        placeholder="NY"
                      />
                    </div>

                    <div>
                      <label htmlFor="zipCode" className="block text-sm font-medium text-gray-400 mb-2">
                        ZIP/Postal Code *
                      </label>
                      <input
                        type="text"
                        id="zipCode"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-custom-gray-400 border-b border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-colors"
                        placeholder="10001"
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label htmlFor="country" className="block text-sm font-medium text-gray-400 mb-2">
                      Country *
                    </label>
                    <select
                      id="country"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-custom-gray-400 border-b border-gray-700 text-white focus:outline-none focus:border-gray-400 transition-colors"
                    >
                      <option value="">Select country</option>
                      <option value="AT">Austria</option>
                      <option value="BE">Belgium</option>
                      <option value="BG">Bulgaria</option>
                      <option value="HR">Croatia</option>
                      <option value="CY">Cyprus</option>
                      <option value="CZ">Czech Republic</option>
                      <option value="DK">Denmark</option>
                      <option value="EE">Estonia</option>
                      <option value="FI">Finland</option>
                      <option value="FR">France</option>
                      <option value="DE">Germany</option>
                      <option value="GR">Greece</option>
                      <option value="HU">Hungary</option>
                      <option value="IE">Ireland</option>
                      <option value="IT">Italy</option>
                      <option value="LV">Latvia</option>
                      <option value="LT">Lithuania</option>
                      <option value="LU">Luxembourg</option>
                      <option value="MT">Malta</option>
                      <option value="NL">Netherlands</option>
                      <option value="PL">Poland</option>
                      <option value="PT">Portugal</option>
                      <option value="RO">Romania</option>
                      <option value="SK">Slovakia</option>
                      <option value="SI">Slovenia</option>
                      <option value="ES">Spain</option>
                      <option value="SE">Sweden</option>
                      <option value="GB">United Kingdom</option>
                    </select>
                  </div>
                </div>

                {/* Consent and Terms */}
                <div className="bg-custom-gray-400 p-6">
                  <h2 className="text-xl font-bold text-white mb-6">Consent & Terms</h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <input
                        type="checkbox"
                        id="acceptMarketing"
                        name="acceptMarketing"
                        checked={formData.acceptMarketing}
                        onChange={handleChange}
                        className="mt-1 w-4 h-4 text-blue-600 bg-cusom-gray-400 border-gray-600 focus:ring-blue-500"
                      />
                      <label htmlFor="acceptMarketing" className="ml-3 text-sm text-gray-300">
                        I agree to receive marketing communications from Intercore. 
                        You can unsubscribe at any time. View our{' '}
                        <Link href="/privacy" className="text-blue-400 hover:text-blue-300 underline">
                          Privacy Policy
                        </Link>.
                      </label>
                    </div>

                    <div className="flex items-start">
                      <input
                        type="checkbox"
                        id="acceptTerms"
                        name="acceptTerms"
                        checked={formData.acceptTerms}
                        onChange={handleChange}
                        required
                        className="mt-1 w-4 h-4 text-blue-600 bg-custom-gray-400 border-gray-600 focus:ring-blue-500"
                      />
                      <label htmlFor="acceptTerms" className="ml-3 text-sm text-gray-300">
                        I agree to the{' '}
                        <Link href="/terms" className="text-blue-400 hover:text-blue-300 underline">
                          Terms and Conditions
                        </Link> *
                      </label>
                    </div>

                    <div className="flex items-start">
                      <input
                        type="checkbox"
                        id="acceptPrivacy"
                        name="acceptPrivacy"
                        checked={formData.acceptPrivacy}
                        onChange={handleChange}
                        required
                        className="mt-1 w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                      />
                      <label htmlFor="acceptPrivacy" className="ml-3 text-sm text-gray-300">
                        I agree to the{' '}
                        <Link href="/privacy" className="text-blue-400 hover:text-blue-300 underline">
                          Privacy Policy
                        </Link> and consent to the processing of my personal data *
                      </label>
                    </div>
                  </div>
                </div>
              </form>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-custom-gray-800 rounded-lg p-6 sticky top-8">
                <h2 className="text-xl font-bold text-white mb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-6">
                  {items.map((item: any) => (
                    <div key={item.product.key} className="flex justify-between text-sm">
                      <span className="text-gray-400">
                        {item.product.title} × {item.quantity}
                      </span>
                      <span className="text-white">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                  
                  <div className="border-t border-gray-800 pt-3">
                    <div className="flex justify-between text-white font-bold">
                      <span>Total</span>
                      <span>{formatPrice(getTotalPrice())}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting || !formData.acceptTerms || !formData.acceptPrivacy}
                  className="w-full bg-white text-black py-3 px-6 rounded-lg font-medium hover:bg-gray-200 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-2"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <FiLock className="mr-2" size={16} />
                      Complete Order
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-400 mt-3 text-center">
                  Your payment information will be securely processed by our payment provider.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
} 