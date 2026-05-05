'use client';

import { useState } from 'react';
import { useCartStore } from '@/app/lib/cartStore';
import { Product } from '@/data/data';
import { FiShoppingCart, FiCheck } from 'react-icons/fi';

interface AddToCartButtonProps {
  product: Product;
  className?: string;
  variant?: 'primary' | 'secondary';
}

export default function AddToCartButton({ 
  product, 
  className = '', 
  variant = 'primary' 
}: AddToCartButtonProps) {
  const { addItem, getItemQuantity } = useCartStore();
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const currentQuantity = getItemQuantity(product.key);

  const handleAddToCart = async () => {
    if (!product.inStock) return;
    
    setIsAdding(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    addItem(product, 1);
    setIsAdding(false);
    setShowSuccess(true);
    
    // Hide success message after 2 seconds
    setTimeout(() => setShowSuccess(false), 2000);
  };

  const baseClasses = "inline-flex items-center justify-center px-6 py-3 border text-sm font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variantClasses = {
    primary: "bg-black text-white border-black hover:bg-gray-800 focus:ring-black",
    secondary: "bg-transparent text-black border-black hover:bg-black hover:text-white focus:ring-black"
  };

  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (!product.inStock) {
    return (
      <button
        disabled
        className={`${buttonClasses} opacity-50 cursor-not-allowed`}
      >
        <FiShoppingCart className="mr-2" size={16} />
        Out of Stock
      </button>
    );
  }

  if (showSuccess) {
    return (
      <button
        disabled
        className={`${buttonClasses} bg-green-600 border-green-600 text-white`}
      >
        <FiCheck className="mr-2" size={16} />
        Added to Cart
      </button>
    );
  }

  return (
    <button
      onClick={handleAddToCart}
      disabled={isAdding}
      className={buttonClasses}
    >
      {isAdding ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
          Adding...
        </>
      ) : (
        <>
          <FiShoppingCart className="mr-2" size={16} />
          {currentQuantity > 0 ? `Add Another (${currentQuantity} in cart)` : 'Add to Cart'}
        </>
      )}
    </button>
  );
} 