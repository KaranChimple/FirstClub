import { create } from 'zustand';
import { ProductListing, Subcategory } from '../types';
import listingData from '../data/listing.json';

interface ListingState {
    allProducts: ProductListing[];
    categoryProducts: ProductListing[];
    isLoading: boolean;
    error: string | null;
    isInitialized: boolean;
    initializeProducts: () => void;
    getProductsForCategory: (categoryId: string | null) => ProductListing[];
    getSubcategoriesForCategory: (categoryId: string | null) => Subcategory[];
    getProductsForSubcategory: (subcategoryId: string | null) => ProductListing[];
    setCategoryProducts: (products: ProductListing[]) => void;
    clearCategoryProducts: () => void;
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

const getListingCategoryId = (): string | null => {
    const componentMap = listingData.body?.componentMap;
    if (!componentMap) {
        return null;
    }

    for (const component of Object.values(componentMap)) {
        const comp = component as {
            name?: string;
            componentData?: { category?: { id?: string } };
        };
        if (comp.name === 'CategoryListingHeaderComponent' && comp.componentData?.category?.id) {
            return comp.componentData.category.id;
        }
    }
    return null;
};

const getSubcategoriesFromNavigation = (): Subcategory[] => {
    const componentMap = listingData.body?.componentMap;
    if (!componentMap) {
        return [];
    }

    for (const component of Object.values(componentMap)) {
        const comp = component as {
            name?: string;
            componentData?: { subcategories?: Subcategory[] };
        };
        if (comp.name === 'SubcategoryNavigationComponent' && comp.componentData?.subcategories) {
            return comp.componentData.subcategories;
        }
    }
    return [];
};

const getSubcategoryNameById = (subcategoryId: string): string | null => {
    const subcategories = getSubcategoriesFromNavigation();
    const subcategory = subcategories.find(sub => sub.id === subcategoryId);
    return subcategory?.displayText || null;
};

export const useListingStore = create<ListingState>((set, get) => ({
    allProducts: [],
    categoryProducts: [],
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

    setCategoryProducts: (products) => {
        set({ categoryProducts: products });
    },

    clearCategoryProducts: () => {
        set({ categoryProducts: [] });
    },

    getProductsForCategory: (categoryId) => {
        const state = get();

        if (!categoryId) {
            return [];
        }

        const listingCategoryId = getListingCategoryId();
        if (listingCategoryId && categoryId !== listingCategoryId) {
            return [];
        }

        return state.allProducts.sort((a, b) => a.productRank - b.productRank);
    },

    getSubcategoriesForCategory: (categoryId) => {
        if (!categoryId) {
            return [];
        }

        const listingCategoryId = getListingCategoryId();
        if (listingCategoryId && categoryId !== listingCategoryId) {
            return [];
        }

        return getSubcategoriesFromNavigation();
    },

    getProductsForSubcategory: (subcategoryId) => {
        const state = get();

        if (!subcategoryId) {
            return state.categoryProducts;
        }

        const subcategoryName = getSubcategoryNameById(subcategoryId);
        if (!subcategoryName) {
            return state.categoryProducts;
        }

        return state.categoryProducts.filter(
            (product) => product.subcategory?.name === subcategoryName
        );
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
