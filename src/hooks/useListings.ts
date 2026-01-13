import { useEffect } from 'react';
import { useListingStore } from '../store/useListingStore';

interface UseListingsParams {
  selectedCategoryId: string | null;
  selectedSubcategoryId: string | null;
}

export const useListings = ({
  selectedCategoryId,
  selectedSubcategoryId,
}: UseListingsParams) => {
  const isLoading = useListingStore((state) => state.isLoading);
  const error = useListingStore((state) => state.error);
  const isInitialized = useListingStore((state) => state.isInitialized);
  const initializeProducts = useListingStore((state) => state.initializeProducts);
  const getProductsByCategory = useListingStore((state) => state.getProductsByCategory);
  const getSubcategoriesForCategory = useListingStore((state) => state.getSubcategoriesForCategory);

  // Initialize products on mount
  useEffect(() => {
    if (!isInitialized) {
      initializeProducts();
    }
  }, [isInitialized, initializeProducts]);

  const subcategories = getSubcategoriesForCategory(selectedCategoryId);
  const products = getProductsByCategory(selectedCategoryId, selectedSubcategoryId);

  return {
    subcategories,
    products,
    isLoading,
    error,
  };
};
