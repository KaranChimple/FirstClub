import { useListingStore } from '../store/useListingStore';

interface UseSubcategoryListingsParams {
    categoryId: string | null;
    subcategoryId: string | null;
}

export const useSubcategoryListings = ({
    categoryId,
    subcategoryId,
}: UseSubcategoryListingsParams) => {
    const getProductsForCategory = useListingStore(
        state => state.getProductsForCategory,
    );
    const getProductsForSubcategory = useListingStore(
        state => state.getProductsForSubcategory,
    );

    const categoryProducts = getProductsForCategory(categoryId);

    if (!subcategoryId) {
        return { products: categoryProducts };
    }

    const products = getProductsForSubcategory(subcategoryId);

    return {
        products,
    };
};

