"use client";

import ProductCard from "@/app/components/ProductCard";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { roboto, sofiaSans } from "@/data/fonts";

interface SearchResult {
  title: string;
  key: string;
  href: string;
  ariaLabel: string;
  grouping: string;
  mainCat: string;
  categories: string[];
}

interface SearchData {
  results: SearchResult[];
  searchTerm: string;
  totalResults: number;
}

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const [searchData, setSearchData] = useState<SearchData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const dataParam = searchParams.get("data");
    if (dataParam) {
      try {
        const decodedData = JSON.parse(decodeURIComponent(dataParam));
        setSearchData(decodedData);
      } catch (error) {
        console.error("Error parsing search data:", error);
      }
    }
    setLoading(false);
  }, [searchParams]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (!searchData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">No search results found.</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`${roboto.className} text-3xl font-bold text-white mb-2`}>
            Search Results
          </h1>
          <p className={`${sofiaSans.className} text-gray-400`}>
            Found {searchData.totalResults} results for "{searchData.searchTerm}"
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {searchData.results.map((result, index) => (
            <ProductCard 
              key={result.key || index} 
              product={result} 
              variant="grid" 
            />
          ))}
        </div>

        {/* No Results Message */}
        {searchData.results.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h2 className={`${roboto.className} text-xl font-semibold text-white mb-2`}>
              No results found
            </h2>
            <p className={`${sofiaSans.className} text-gray-400`}>
              Try adjusting your search terms or browse our products
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchResultsClient() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    }>
      <SearchResultsContent />
    </Suspense>
  );
} 