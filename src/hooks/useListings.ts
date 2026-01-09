import { useState, useEffect } from 'react';
import type { Subcategory, ProductListing } from '../types';
import listingData from '../data/listing.json';

export const useListings = (selectedSubcategoryId: string | null) => {
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [products, setProducts] = useState<ProductListing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const componentMap = listingData.body?.componentMap;

      if (!componentMap) {
        console.error('Component map not found in listing data');
        setProducts([]);
        setSubcategories([]);
        setIsLoading(false);
        return;
      }

      // Get subcategories from SubcategoryNavigationComponent
      const subcategoryComponent = componentMap['6a3a7d60932ccb9f02f209dca5401ef1'];
      let currentSubcategories: Subcategory[] = [];
      if (subcategoryComponent?.componentData?.subcategories) {
        currentSubcategories = subcategoryComponent.componentData.subcategories;
        setSubcategories(currentSubcategories);
      } else {
        console.warn('Subcategory component not found or has no subcategories');
      }

      // Get products from ProductListingComponent
      const productComponent = componentMap['26fedd6b7c069122fb415cfd47a77c0a'];
      if (productComponent?.componentData?.productListings) {
        let productListings = productComponent.componentData.productListings as ProductListing[];

        // Filter by selected subcategory if provided
        // Match by subcategory name since IDs don't match between subcategories and products
        if (selectedSubcategoryId && currentSubcategories.length > 0) {
          // Find the selected subcategory by ID to get its displayText (which matches product subcategory name)
          const selectedSubcategory = currentSubcategories.find(sub => sub.id === selectedSubcategoryId);
          if (selectedSubcategory && selectedSubcategory.displayText) {
            productListings = productListings.filter(
              product => product.subcategory?.name === selectedSubcategory.displayText
            );
          }
        }
        // If no subcategory is selected (selectedSubcategoryId is null), show all products

        console.log(`Loaded ${productListings.length} products (filtered by subcategory: ${selectedSubcategoryId || 'none'})`);
        setProducts(productListings.sort((a, b) => a.productRank - b.productRank));
      } else {
        console.warn('Product component not found or has no productListings');
        setProducts([]);
      }

      setIsLoading(false);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      console.error('Error loading listings:', err);
      setError('Failed to load listings');
      setIsLoading(false);
      setProducts([]);
    }
  }, [selectedSubcategoryId]);

  return { subcategories, products, isLoading, error };
};
