import { useEffect } from 'react';
import { useListingStore } from '../store/useListingStore';

interface UseCategoryListingsParams {
    categoryId: string | null;
}

export const useCategoryListings = ({ categoryId }: UseCategoryListingsParams) => {
    const isLoading = useListingStore((state) => state.isLoading);
    const error = useListingStore((state) => state.error);
    const isInitialized = useListingStore((state) => state.isInitialized);
    const initializeProducts = useListingStore((state) => state.initializeProducts);
    const getProductsForCategory = useListingStore((state) => state.getProductsForCategory);
    const getSubcategoriesForCategory = useListingStore((state) => state.getSubcategoriesForCategory);
    const setCategoryProducts = useListingStore((state) => state.setCategoryProducts);

    useEffect(() => {
        if (!isInitialized) {
            initializeProducts();
        }
    }, [isInitialized, initializeProducts]);

    useEffect(() => {
        if (isInitialized && categoryId) {
            const products = getProductsForCategory(categoryId);
            setCategoryProducts(products);
        }
    }, [isInitialized, categoryId, getProductsForCategory, setCategoryProducts]);

    const subcategories = getSubcategoriesForCategory(categoryId);
    const products = getProductsForCategory(categoryId);

    return {
        subcategories,
        products,
        isLoading,
        error,
    };
};
