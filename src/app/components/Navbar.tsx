"use client";

import { categories, products } from "@/data/data";
import SearchDropdown from "./SearchDropdown";
import { useState } from "react";
import { RxMagnifyingGlass } from "react-icons/rx";
import Link from "next/link";
import Image from "next/image";
import { roboto } from "@/data/fonts";
import CartIcon from "@/app/components/CartIcon";
import Cart from "@/app/components/Cart";

export default function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Get all unique groupings (subcategories)
  const getSubcategories = () => {
    const groupings = [...new Set(products.map(product => product.grouping))];
    return groupings;
  };

  // Group products by their subcategory
  const getProductsBySubcategory = (subcategory: string) => {
    return products.filter(product => product.grouping === subcategory);
  };

  // Get products directly by main category (for categories without subcategories)
  const getProductsByMainCategory = (mainCategory: string) => {
    return products.filter(product => {
      const productGrouping = product.grouping.toLowerCase();
      const categoryLower = mainCategory.toLowerCase();

      if (categoryLower === "amplifiers") {
        return productGrouping.includes("amplifiers");
      } else if (categoryLower === "audio/network") {
        return productGrouping.includes("audio") || productGrouping.includes("network");
      } else if (categoryLower === "sub-woofers") {
        return productGrouping.includes("sub") || productGrouping.includes("woofers");
      }
      return false;
    });
  };

  // Map main categories to their subcategories (only for CABLES and SPEAKERS)
  const getSubcategoriesByMainCategory = (mainCategory: string) => {
    const subcategories = getSubcategories();
    return subcategories.filter(sub => {
      const subLower = sub.toLowerCase();
      const mainLower = mainCategory.toLowerCase();

      if (mainLower === "cables") {
        return subLower.includes("cables");
      } else if (mainLower === "speakers") {
        return subLower.includes("speakers");
      }
      return false;
    });
  };

  return (
    <>
      <nav className="fixed top-0 left-0 z-50 w-full">
        <div className="bg-black/50 backdrop-blur-lg h-12 w-full px-20 flex flex-row justify-between items-center">
        <div>
          <Link href="/">
            <Image src="/logo.png" alt="logo" width={150} height={100} />
          </Link>
        </div>

        {/* Individual Category Navbar Items */}
        <div className="flex flex-row gap-6 justify-center items-center">
          {categories.map((category) => {
            const categorySlug = category.toLowerCase().replace("/", "-");
            const isHierarchical = category === "CABLES" || category === "SPEAKERS";

            if (isHierarchical) {
              // CABLES and SPEAKERS have sub-dropdowns
              const subcategories = getSubcategoriesByMainCategory(category);

              return (
                <div key={category} className="group relative">
                  <div className="flex items-center cursor-pointer">
                    <h3
                      className={`${roboto.className} text-sm font-semibold text-white hover:text-gray-300 transition-colors duration-200`}
                    >
                      <Link href={`/products/${categorySlug}`}>{category}</Link>
                    </h3>
                  </div>

                  {/* Category Dropdown with Subcategories */}
                  {subcategories.length > 0 && (
                    <div className="absolute top-full left-0 bg-black/90 backdrop-blur-lg rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[300px]">
                      <div className="py-2">
                        {subcategories.map((subcategory, subIndex) => {
                          const subcategoryProducts = getProductsBySubcategory(subcategory);

                          return (
                            <div key={subIndex} className="group/sub relative">
                              <div className="px-4 py-2 hover:bg-white/10 transition-colors duration-200">
                                <span className={`${roboto.className} text-white text-sm font-semibold block`}>
                                  {subcategory}
                                </span>
                              </div>

                              {/* Subcategory Products Dropdown */}
                              {subcategoryProducts.length > 0 && (
                                <div className="absolute left-full top-0 bg-black/90 backdrop-blur-lg rounded-md shadow-lg opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-200 min-w-[250px]">
                                  <div className="py-2">
                                    {subcategoryProducts.map((product, prodIndex) => (
                                      <div key={prodIndex} className="px-4 py-2 hover:bg-white/10 transition-colors duration-200">
                                        <Link
                                          href={product.href}
                                          className={`${roboto.className} text-white text-sm font-semibold block`}
                                        >
                                          {product.title}
                                        </Link>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            } else {
              // Other categories have direct product dropdowns
              const categoryProducts = getProductsByMainCategory(category);

              return (
                <div key={category} className="group relative">
                  <div className="flex items-center cursor-pointer">
                    <h3
                      className={`${roboto.className} text-sm font-semibold text-white hover:text-gray-300 transition-colors duration-200`}
                    >
                      <Link href={`/products/${categorySlug}`}>{category}</Link>
                    </h3>
                  </div>

                  {/* Direct Products Dropdown */}
                  {categoryProducts.length > 0 && (
                    <div className="absolute top-full left-0 bg-black/90 backdrop-blur-lg rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[250px]">
                      <div className="py-2">
                        {categoryProducts.map((product, index) => (
                          <div key={index} className="px-4 py-2 hover:bg-white/10 transition-colors duration-200">
                            <Link
                              href={product.href}
                              className={`${roboto.className} text-white text-sm font-semibold block`}
                            >
                              {product.title}
                            </Link>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }
          })}

          <div>
            <p className={`${roboto.className} text-sm font-semibold text-white`}>
              <Link href="/contact/">CONTACT</Link>
            </p>
          </div>

          <button
            className="bg-transparent text-white p-2 rounded-md transition-colors duration-200"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <RxMagnifyingGlass />
          </button>
          <CartIcon />
        </div>
      </div>

      <Cart />
    </nav>

    {/* Spacer to offset the fixed navbar height */}
    <div className="h-12" />

    <SearchDropdown
      isOpen={isDropdownOpen}
      onClose={() => setIsDropdownOpen(false)}
    />
    </>
  );
}