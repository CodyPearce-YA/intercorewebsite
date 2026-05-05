'use client'

import { roboto, sofiaSans } from "@/data/fonts"
import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
      name: "",
      email: "",
      message: "",
    });
  
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
  
    const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    };
  
    const handleSubmit = async (e: React.MouseEvent) => {
      e.preventDefault();
      setIsSubmitting(true);
  
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000));
  
      console.log("Form submitted:", formData);
      setIsSubmitted(true);
      setIsSubmitting(false);
  
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({ name: "", email: "", message: "" });
        setIsSubmitted(false);
      }, 3000);
    };
  
    if (isSubmitted) {
      return (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="p-8 w-full max-w-md">
            <div className="text-center">
              <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-foreground"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2 className={`${roboto.className} text-2xl font-bold text-foreground mb-2`}>
                Message Sent!
              </h2>
              <p className={`${sofiaSans.className} text-muted`}>
                Thank you for reaching out. We'll get back to you soon.
              </p>
            </div>
          </div>
        </div>
      );
    }
  
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="p-8 w-full max-w-md">
          <div className="mb-8">
            <h1 className={`${roboto.className} text-3xl font-black text-foreground mb-2`}>Get in Touch</h1>
            <p className={`${sofiaSans.className} text-muted`}>
              We'd love to hear from you. Send us a message and we'll respond as
              soon as possible.
            </p>
          </div>
  
          <div className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className={`${roboto.className} block text-sm font-medium text-muted mb-2`}
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className={`${sofiaSans.className} w-full px-0 py-3 border-0 border-b border-ic-gray-400 text-foreground placeholder-gray-500 focus:outline-none focus:border-ic-gray-200 transition-colors duration-200`}
                placeholder="Your name"
                autoFocus
              />
            </div>
  
            <div>
              <label
                htmlFor="email"
                className={`${roboto.className} block text-sm font-medium text-muted mb-2`}
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={`${sofiaSans.className} w-full px-0 py-3 border-0 border-b border-ic-gray-400 text-foreground placeholder-gray-500 focus:outline-none focus:border-ic-gray-200 transition-colors duration-200`}
                placeholder="your.email@example.com"
              />
            </div>
  
            <div>
              <label
                htmlFor="message"
                className={`${roboto.className} block text-sm font-medium text-muted mb-2`}
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className={`${sofiaSans.className} w-full px-0 py-3 border-0 border-b border-ic-gray-400 text-foreground placeholder-gray-500 focus:outline-none focus:border-ic-gray-200 transition-colors duration-200 resize-none`}
                placeholder="Tell us what's on your mind..."
              />
            </div>
  
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`${roboto.className} w-full bg-custom-blue-400 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-foreground font-medium py-3 px-6 transition-colors duration-200 focus:outline-none`}
            >
              {isSubmitting ? (
                <div className={`${roboto.className} flex items-center justify-center`}>
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-primary-foreground"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Sending...
                </div>
              ) : (
                "Send Message"
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }


export function SignUp() {

  return (
    <div className={`${sofiaSans.className} flex flex-col gap-2`}>
      <h2 className={`${roboto.className} font-black text-xl`}>Our Newsletter</h2>
      <p className="w-80 pb-1">Subscribe to our newsletter and receive the latest news about our products and services</p>
      <form>
        <input
          className="bg-ic-gray-600 p-2 focus:outline-none"
          name="sign-up"
          placeholder="name@email.com"
        />
        <button className="bg-ic-blue-400 p-2 font-extrabold">Sign up</button>
      </form>
    </div>
  );

}