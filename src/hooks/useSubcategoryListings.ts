import { useListingStore } from '../store/useListingStore';

interface UseSubcategoryListingsParams {
    subcategoryId: string | null;
}

export const useSubcategoryListings = ({ subcategoryId }: UseSubcategoryListingsParams) => {
    const getProductsForSubcategory = useListingStore((state) => state.getProductsForSubcategory);

    const products = getProductsForSubcategory(subcategoryId);

    return {
        products,
    };
};
