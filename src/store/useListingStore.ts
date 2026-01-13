import { create } from 'zustand';
import { ProductListing, Subcategory } from '../types';
import listingData from '../data/listing.json';

interface ListingState {
    allProducts: ProductListing[];
    isLoading: boolean;
    error: string | null;
    isInitialized: boolean;
    initializeProducts: () => void;
    getProductsBySuperCategory: (superCategoryName: string | null) => ProductListing[];
    getProductsBySubcategory: (superCategoryName: string | null, subcategoryId: string | null) => ProductListing[];
    getSubcategoriesForSuperCategory: (superCategoryName: string | null) => Subcategory[];
    searchProducts: (query: string) => ProductListing[];
}

const loadProductsFromData = (): ProductListing[] => {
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
};

export const useListingStore = create<ListingState>((set, get) => ({
    allProducts: [],
    isLoading: false,
    error: null,
    isInitialized: false,

    initializeProducts: () => {
        const state = get();
        if (state.isInitialized) {
            return;
        }

        set({ isLoading: true });
        try {
            const products = loadProductsFromData();
            set({
                allProducts: products,
                isLoading: false,
                isInitialized: true,
                error: null,
            });
        } catch (err) {
            set({
                error: 'Failed to load products',
                isLoading: false,
            });
        }
    },

    getProductsBySuperCategory: (superCategoryName) => {
        const state = get();
        if (!superCategoryName) {
            return [];
        }
        return state.allProducts.filter(
            (product) => product.superCategory?.name === superCategoryName
        );
    },

    getProductsBySubcategory: (superCategoryName, subcategoryId) => {
        const state = get();
        let products = state.allProducts;

        if (superCategoryName) {
            products = products.filter(
                (product) => product.superCategory?.name === superCategoryName
            );
        }

        if (subcategoryId) {
            products = products.filter(
                (product) => product.subcategory?.id === subcategoryId
            );
        }

        return products.sort((a, b) => a.productRank - b.productRank);
    },

    getSubcategoriesForSuperCategory: (superCategoryName) => {
        const state = get();
        if (!superCategoryName) {
            return [];
        }

        const productsForCategory = state.allProducts.filter(
            (product) => product.superCategory?.name === superCategoryName
        );

        const uniqueSubcategories = new Map<string, Subcategory>();
        productsForCategory.forEach((product) => {
            if (product.subcategory?.id && !uniqueSubcategories.has(product.subcategory.id)) {
                uniqueSubcategories.set(product.subcategory.id, {
                    id: product.subcategory.id,
                    displayText: product.subcategory.name,
                    imageUrl: '',
                });
            }
        });

        return Array.from(uniqueSubcategories.values());
    },

    searchProducts: (query) => {
        const state = get();
        if (!query.trim()) {
            return [];
        }

        const lowerQuery = query.toLowerCase();
        return state.allProducts.filter(
            (product) =>
                product.name.toLowerCase().includes(lowerQuery) ||
                product.displayName.toLowerCase().includes(lowerQuery) ||
                product.subcategory?.name.toLowerCase().includes(lowerQuery) ||
                product.category?.name.toLowerCase().includes(lowerQuery)
        );
    },
}));
