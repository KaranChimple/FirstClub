import { useEffect } from 'react';
import { useListingStore } from '../store/useListingStore';

interface UseListingsParams {
  selectedSuperCategoryName: string | null;
  selectedSubcategoryId: string | null;
}

export const useListings = ({
  selectedSuperCategoryName,
  selectedSubcategoryId,
}: UseListingsParams) => {
  const isLoading = useListingStore((state) => state.isLoading);
  const error = useListingStore((state) => state.error);
  const isInitialized = useListingStore((state) => state.isInitialized);
  const initializeProducts = useListingStore((state) => state.initializeProducts);
  const getProductsBySubcategory = useListingStore((state) => state.getProductsBySubcategory);
  const getSubcategoriesForSuperCategory = useListingStore((state) => state.getSubcategoriesForSuperCategory);

  // Initialize products on mount
  useEffect(() => {
    if (!isInitialized) {
      initializeProducts();
    }
  }, [isInitialized, initializeProducts]);

  const subcategories = getSubcategoriesForSuperCategory(selectedSuperCategoryName);
  const products = getProductsBySubcategory(selectedSuperCategoryName, selectedSubcategoryId);

  return {
    subcategories,
    products,
    isLoading,
    error,
  };
};
