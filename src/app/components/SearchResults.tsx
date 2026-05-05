import React from 'react';
import { SearchResult } from '@/hooks/useProductSearch';
import ProductCard from './ProductCard';

interface SearchResultsProps {
  results: SearchResult[];
  query: string;
  loading?: boolean;
}

const SearchResults: React.FC<SearchResultsProps> = ({ 
  results, 
  query, 
  loading = false 
}) => {
  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
        <p className="mt-2 text-gray-600">Searching...</p>
      </div>
    );
  }

  if (!query) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>Enter a search term to find products</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No results found for "{query}"</p>
        <p className="text-sm mt-1">Try a different search term</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-lg font-semibold">
          {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
        </h2>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {results.map((result, index) => {
          const product = result.item || result;
          const key = product.key || `result-${index}`;

          return (
            <ProductCard 
              key={key} 
              product={product} 
              variant="grid" 
            />
          );
        })}
      </div>
    </div>
  );
};

export default SearchResults;