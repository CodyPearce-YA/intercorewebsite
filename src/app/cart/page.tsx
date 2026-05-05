"use client";

import { useCartStore } from "@/app/lib/cartStore";
import { FiTrash2, FiPlus, FiMinus, FiArrowLeft } from "react-icons/fi";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export default function CartPage() {
  const {
    items,
    removeItem,
    updateQuantity,
    getTotalItems,
    getTotalPrice,
    clearCart,
  } = useCartStore();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "EUR",
    }).format(price);
  };

  const handleCheckout = () => {
    // Redirect to checkout page
    window.location.href = "/checkout";
  };

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="text-center">
            <h1 className="text-3xl font-black text-foreground mb-4">Your Cart is Empty</h1>
            <p className="text-muted mb-8">
              Looks like you haven"t added any products to your cart yet.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center bg-primary text-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-colors"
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
            <h1 className="text-3xl font-black text-foreground mb-2">Shopping Cart</h1>
            <p className="text-muted">
              {getTotalItems()} item{getTotalItems() !== 1 ? "s" : ""} in your cart
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-ic-gray-600 rounded-lg p-6 border-none">
                <div className="space-y-4">
                  {items.map((item: any) => (
                    <div
                      key={item.product.key}
                      className="flex items-center space-x-4 p-4 border-none rounded-lg"
                    >
                      {/* Product Image */}
                      <div className="flex-shrink-0 w-20 h-20 bg-ic-gray-800 rounded-lg flex items-center justify-center">
                        {item.product.image ? (
                          <img
                            src={item.product.image}
                            alt={item.product.title}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        ) : (
                          <div className="text-muted text-xs text-center">
                            No Image
                          </div>
                        )}
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-medium text-foreground truncate">
                          {item.product.title}
                        </h3>
                        <p className="text-foreground text-sm">
                          {item.product.description || "No description available"}
                        </p>
                        <p className="text-foreground font-medium mt-1">
                          {formatPrice(item.price)}
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.product.key, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center border border-ic-gray-400 hover:border-ic-gray-200 rounded hover:bg-white/10 transition-colors text-foreground"
                        >
                          <FiMinus size={14} />
                        </button>
                        <span className="w-12 text-center text-foreground font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.key, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center border border-ic-gray-400 hover:border-ic-gray-200 rounded hover:bg-white/10 transition-colors text-foreground"
                        >
                          <FiPlus size={14} />
                        </button>
                      </div>

                      {/* Item Total */}
                      <div className="text-right">
                        <p className="text-foreground font-medium">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeItem(item.product.key)}
                        className="text-danger hover:text-red-300 transition-colors"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Clear Cart Button */}
                <div className="mt-6 pt-6 border-none">
                  <button
                    onClick={clearCart}
                    className="text-danger hover:text-red-300 transition-colors text-sm"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
                <div className="bg-ic-gray-600 rounded-lg p-6 sticky top-8 border-none">
                <h2 className="text-xl font-bold text-foreground mb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-muted">
                    <span>Subtotal ({getTotalItems()} items)</span>
                    <span>{formatPrice(getTotalPrice())}</span>
                  </div>
                  <div className="flex justify-between text-muted">
                    <span>Shipping</span>
                    <span>Calculated at checkout</span>
                  </div>
                  <div className="flex justify-between text-muted">
                    <span>Tax</span>
                    <span>Calculated at checkout</span>
                  </div>
                  <div className="border-none pt-3">
                    <div className="flex justify-between text-foreground font-bold text-lg">
                      <span>Total</span>
                      <span>{formatPrice(getTotalPrice())}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-primary text-foreground py-3 px-6 rounded-lg font-medium hover:opacity-90 transition-colors"
                >
                  Proceed to Checkout
                </button>

                <div className="mt-4 text-center">
                  <Link
                    href="/products"
                    className="text-muted hover:text-foreground transition-colors text-sm"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}