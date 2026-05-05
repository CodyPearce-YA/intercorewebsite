// hooks/useProductSearch.ts
import { useState, useCallback, useMemo } from 'react';
import { fuzzyFilter } from 'fuzzbunny';
import { products } from '@/data/data';

export interface SearchResult {
  item?: any;
  [key: string]: any;
}

export interface SearchOptions {
  fields?: string[];
  minSearchLength?: number;
  maxResults?: number;
}

// Utility function to prepare products for search
const prepareProductsForSearch = (products: any[]) => {
  return products.map((product) => ({
    ...product,
    categoriesString: product.categories?.join(' ') || '',
  }));
};

// Core search function that can be used independently
export const searchProducts = (
  query: string,
  options: SearchOptions = {}
): SearchResult[] => {
  const {
    fields = ['title', 'categoriesString'],
    minSearchLength = 1,
    maxResults
  } = options;

  if (!query.trim() || query.length < minSearchLength) {
    return [];
  }

  const preparedProducts = prepareProductsForSearch(products);
  const results = fuzzyFilter(preparedProducts, query, { fields });

  return maxResults ? results.slice(0, maxResults) : results;
};

// Custom hook for search functionality
export const useProductSearch = (options: SearchOptions = {}) => {
  const [searchValue, setSearchValue] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const search = useCallback((query: string) => {
    setSearchValue(query);
    
    if (!query.trim() || query.length < (options.minSearchLength || 1)) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    
    try {
      const results = searchProducts(query, options);
      setSearchResults(results);
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  }, [options]);

  const clearSearch = useCallback(() => {
    setSearchValue('');
    setSearchResults([]);
  }, []);

  return {
    searchValue,
    searchResults,
    isSearching,
    search,
    clearSearch,
    setSearchValue,
    hasResults: searchResults.length > 0,
    resultCount: searchResults.length
  };
};

// Utility function for encoding search data for navigation
export const encodeSearchData = (results: SearchResult[], searchTerm: string) => {
  const searchData = {
    results: results.map(result => result.item || result),
    searchTerm,
    totalResults: results.length
  };
  
  return encodeURIComponent(JSON.stringify(searchData));
};