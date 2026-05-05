"use client";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { roboto, sofiaSans } from "@/data/fonts";
import React, { useState } from "react";
import SearchBar from "@/app/components/SearchBar";
import SearchResults from "@/app/components/SearchResults";
import { SearchResult } from "@/hooks/useProductSearch";

export default function Products() {
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [currentQuery, setCurrentQuery] = useState("");

  const handleResultsChange = (results: SearchResult[]) => {
    setSearchResults(results);
  };

  const handleSearch = (query: string, results: SearchResult[]) => {
    setCurrentQuery(query);
    setSearchResults(results);
    console.log(`User searched for: "${query}"`);
  };

  return (
    <>
    <Navbar />
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Product Search</h1>
      
      {/* Search Bar */}
      <SearchBar 
        placeholder="Search for products..."
        onResultsChange={handleResultsChange}  // Live updates as user types
        onSearch={handleSearch}                // When user submits form
        searchOptions={{ maxResults: 20 }}
        className="mb-6"
      />
      
      {/* Search Results Component */}
      <SearchResults 
        results={searchResults}
        query={currentQuery}
      />
    </div>
    <Footer />
    </>
  );
}