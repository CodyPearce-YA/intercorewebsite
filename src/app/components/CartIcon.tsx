'use client';

import { useCartStore } from '@/app/lib/cartStore';
import { FiShoppingCart } from 'react-icons/fi';

export default function CartIcon() {
  const { getTotalItems, toggleCart } = useCartStore();
  const itemCount = getTotalItems();

  return (
    <button
      onClick={toggleCart}
      className="relative p-2 text-white hover:text-gray-300 transition-colors"
      aria-label="Shopping cart"
    >
      <FiShoppingCart size={24} />
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
          {itemCount > 99 ? '99+' : itemCount}
        </span>
      )}
    </button>
  );
} 