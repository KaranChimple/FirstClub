import { useState, useEffect, useMemo } from 'react';
import { useListingStore } from '../store/useListingStore';

export const useSearch = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedQuery, setDebouncedQuery] = useState('');

    const isInitialized = useListingStore((state) => state.isInitialized);
    const initializeProducts = useListingStore((state) => state.initializeProducts);
    const searchProducts = useListingStore((state) => state.searchProducts);

    // Initialize products on mount
    useEffect(() => {
        if (!isInitialized) {
            initializeProducts();
        }
    }, [isInitialized, initializeProducts]);

    // Debounce search query
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(searchQuery);
        }, 300);

        return () => clearTimeout(timer);
    }, [searchQuery]);

    const filteredProducts = useMemo(() => {
        return searchProducts(debouncedQuery);
    }, [debouncedQuery, searchProducts]);

    const clearSearch = () => {
        setSearchQuery('');
    };

    return {
        searchQuery,
        setSearchQuery,
        filteredProducts,
        clearSearch,
    };
};
