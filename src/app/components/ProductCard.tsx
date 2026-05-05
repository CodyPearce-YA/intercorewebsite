import React from "react";
import Link from "next/link";
import { roboto, sofiaSans } from "@/data/fonts";

interface Product {
  title: string;
  key: string;
  href: string;
  ariaLabel: string;
  grouping: string;
  mainCat: string;
  categories: string[];
}

interface ProductCardProps {
  product: Product;
  variant?: "dropdown" | "grid";
}

// Placeholder Image Component
const PlaceholderImage = ({ className }: { className?: string }) => (
  <div className={`w-full h-full bg-gradient-to-br from-neutral-600 to-neutral-800 flex items-center justify-center ${className}`}>
    <div className="text-neutral-400 text-4xl">📦</div>
  </div>
);

export default function ProductCard({ product, variant = "grid" }: ProductCardProps) {
  if (variant === "dropdown") {
    return (
      <div className="break-inside-avoid mb-1 text-left py-1">
        <Link href={product.href}>
          <div className={`${roboto.className} text-sm text-white hover:underline hover:text-neutral-400 cursor-pointer p-0`}>
            {product.title}
          </div>
          <div className={`${sofiaSans.className} text-sm text-neutral-500 p-0`}>
            {product.mainCat}
          </div>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-neutral-800 rounded-lg overflow-hidden hover:bg-neutral-700 transition-colors duration-200 shadow-lg hover:shadow-xl">
      <Link href={product.href}>
        <div className="aspect-square relative">
          <PlaceholderImage />
        </div>
        
        <div className="p-4">
          <h3 className={`${roboto.className} text-white font-semibold text-sm mb-1 line-clamp-2`}>
            {product.title}
          </h3>
          <p className={`${sofiaSans.className} text-neutral-400 text-xs`}>
            {product.mainCat}
          </p>
        </div>
      </Link>
    </div>
  );
} 