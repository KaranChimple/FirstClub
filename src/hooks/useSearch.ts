import { useState, useMemo } from 'react';
import { ProductListing } from '../types';
import listingData from '../data/listing.json';

export const useSearch = () => {
    const [searchQuery, setSearchQuery] = useState('');

    const allProducts = useMemo(() => {
        const componentMap = listingData.body?.componentMap;
        if (!componentMap) {
            return [];
        }

        const products: ProductListing[] = [];
        Object.values(componentMap).forEach((component: unknown) => {
            const comp = component as {
                name?: string;
                componentData?: { productListings?: ProductListing[] };
            };
            if (
                comp.name === 'ProductListingComponent' &&
                comp.componentData?.productListings
            ) {
                products.push(...comp.componentData.productListings);
            }
        });
        return products;
    }, []);

    const filteredProducts = useMemo(() => {
        if (!searchQuery.trim()) {
            return [];
        }

        const query = searchQuery.toLowerCase();
        return allProducts.filter(
            (product) =>
                product.name.toLowerCase().includes(query) ||
                product.displayName.toLowerCase().includes(query) ||
                product.subcategory?.name.toLowerCase().includes(query) ||
                product.category?.name.toLowerCase().includes(query)
        );
    }, [searchQuery, allProducts]);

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
