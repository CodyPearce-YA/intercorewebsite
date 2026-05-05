import React, { useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { roboto, sofiaSans } from "@/data/fonts";
import ProductCard from "./ProductCard";
import { useProductSearch, encodeSearchData } from "@/hooks/useProductSearch";

interface DropdownProps {
  isOpen: boolean;
  onClose: () => void;
  placeholder?: string;
}

export default function SearchDropdown({
  isOpen,
  onClose,
  placeholder = "Search...",
}: DropdownProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  
  // Use the modular search hook
  const {
    searchValue,
    searchResults,
    search,
    hasResults,
    resultCount,
    setSearchValue
  } = useProductSearch({
    fields: ['title', 'categoriesString'],
    minSearchLength: 1
  });

  const handleSeeResults = () => {
    if (hasResults) {
      const encodedData = encodeSearchData(searchResults, searchValue);
      router.push(`/products/results?data=${encodedData}`);
      onClose();
    }
  };

  // Focus input when dropdown opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Handle escape key to close dropdown
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        aria-label="Navigation Bar"
        className="fixed inset-0 top-12 bg-black/80 backdrop-blur-lg z-[60]"
        onClick={onClose}
      />
      {/* Dropdown */}
      <div className="fixed top-12 left-0 right-0 z-[70] max-w-7xl mx-auto px-4 py-6">
        {/* Search Input */}
        <input
          ref={inputRef}
          type="text"
          value={searchValue}
          onChange={(e) => {
            search(e.target.value);
          }}
          placeholder={placeholder}
          className={`${sofiaSans.className} w-full max-w-2xl mx-auto block px-4 py-3 text-md border-b-2 border-gray-700 focus:outline-none mb-6`}
        />
        
        {/* See Results Button */}
        {hasResults && (
          <div className="flex justify-center mb-6">
            <button
              onClick={handleSeeResults}
              className={`${roboto.className} bg-white text-black px-2 py-2 rounded-md font-semibold hover:bg-gray-200 transition-colors duration-200`}
            >
              See All Results ({resultCount})
            </button>
          </div>
        )}
        
        {/* Results */}
        {hasResults && (
          <section className="">
            <h3 className={`${roboto.className} font-semibold mb-4 ml-1`}>Results:</h3>
            <div
              className={`max-w-6xl mx-auto ${
                resultCount > 6
                  ? "columns-2 md:columns-3 lg:columns-4 gap-6"
                  : "max-w-2xl"
              }`}
            >
              {searchResults.map((result, index) => {
                const product = result.item || result;
                const key = product.key || `result-${index}`;

                return (
                  <ProductCard 
                    key={key} 
                    product={product} 
                    variant="dropdown" 
                  />
                );
              })}
            </div>
          </section>
        )}
      </div>
    </>
  );
}