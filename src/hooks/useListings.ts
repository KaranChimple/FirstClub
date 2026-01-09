import { useState, useEffect, useMemo } from 'react';
import type { Subcategory, ProductListing } from '../types';
import listingData from '../data/listing.json';

interface UseListingsParams {
  selectedSuperCategoryName: string | null;
  selectedCategoryName: string | null;
  selectedSubcategoryId: string | null;
}

export const useListings = ({
  selectedSuperCategoryName,
  selectedCategoryName,
  selectedSubcategoryId,
}: UseListingsParams) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  const productsForSuperCategory = useMemo(() => {
    if (!selectedSuperCategoryName) {
      return [];
    }
    return allProducts.filter(
      product => product.superCategory?.name === selectedSuperCategoryName
    );
  }, [allProducts, selectedSuperCategoryName]);

  const productsForCategory = useMemo(() => {
    return productsForSuperCategory;
  }, [productsForSuperCategory]);


  const subcategories = useMemo(() => {
    const uniqueSubcategories = new Map<string, Subcategory>();
    productsForCategory.forEach(product => {
      if (product.subcategory?.id && !uniqueSubcategories.has(product.subcategory.id)) {
        uniqueSubcategories.set(product.subcategory.id, {
          id: product.subcategory.id,
          displayText: product.subcategory.name,
          imageUrl: '',
        });
      }
    });
    return Array.from(uniqueSubcategories.values());
  }, [productsForCategory]);


  const products = useMemo(() => {
    let filteredProducts = productsForCategory;

    if (selectedSubcategoryId) {
      filteredProducts = filteredProducts.filter(
        product => product.subcategory?.id === selectedSubcategoryId
      );
    }


    return filteredProducts.sort((a, b) => a.productRank - b.productRank);
  }, [productsForCategory, selectedSubcategoryId]);


  useEffect(() => {
    setIsLoading(false);
    setError(null);
  }, []);

  return {
    subcategories,
    products,
    isLoading,
    error,
  };
};
