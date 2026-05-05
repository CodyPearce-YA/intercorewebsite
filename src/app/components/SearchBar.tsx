"use client";

import React from "react";
import { RxMagnifyingGlass } from "react-icons/rx";
import { useProductSearch, SearchResult } from "@/hooks/useProductSearch";

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string, results: SearchResult[]) => void;
  onResultsChange?: (results: SearchResult[]) => void;
  className?: string;
  searchOptions?: {
    fields?: string[];
    minSearchLength?: number;
    maxResults?: number;
  };
  showLiveResults?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  placeholder = "Search...", 
  onSearch,
  onResultsChange,
  className = "",
  searchOptions,
  showLiveResults = false
}) => {
  const {
    searchValue,
    searchResults,
    search,
    hasResults,
    resultCount
  } = useProductSearch(searchOptions);

  // Call onResultsChange when results change
  React.useEffect(() => {
    if (onResultsChange) {
      onResultsChange(searchResults);
    }
  }, [searchResults, onResultsChange]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchValue, searchResults);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    search(value);
  };

  return (
    <div className={className}>
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <RxMagnifyingGlass className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={searchValue}
            onChange={handleInputChange}
            placeholder={placeholder}
            className="block w-full pl-10 pr-3 py-2 bg-custom-gray-400 text-foreground border-b border-gray-300 leading-5 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 sm:text-sm"
          />
        </div>
      </form>
      
      {/* Optional live results display */}
      {showLiveResults && hasResults && (
        <div className="mt-2 bg-white border border-gray-200 rounded-md shadow-lg max-h-64 overflow-y-auto">
          <div className="p-2 text-sm text-gray-600 border-b">
            {resultCount} result{resultCount !== 1 ? "s" : ""} found
          </div>
          {searchResults.slice(0, 5).map((result, index) => {
            const product = result.item || result;
            return (
              <div key={product.key || index} className="p-2 hover:bg-gray-50 border-b last:border-b-0">
                <div className="font-medium text-sm">{product.title}</div>
                {product.categories && (
                  <div className="text-xs text-gray-500">
                    {product.categories.join(", ")}
                  </div>
                )}
              </div>
            );
          })}
          {resultCount > 5 && (
            <div className="p-2 text-xs text-gray-500 text-center">
              ...and {resultCount - 5} more results
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;