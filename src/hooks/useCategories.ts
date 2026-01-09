import { useState, useEffect } from 'react';
import type { Category, SuperCategory } from '../types';
import superCategoriesData from '../data/super_categories.json';

export const useCategories = (selectedSuperCategory: SuperCategory | null) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (!selectedSuperCategory) {
        setCategories([]);
        setIsLoading(false);
        return;
      }

      const componentMap = superCategoriesData.body.pageResponseDto.componentMap;

      // Find the component that matches the selected super category
      const matchingComponent = Object.values(componentMap).find((component: any) => {
        return component.data?.title === selectedSuperCategory.categoryName;
      });

      if (matchingComponent && (matchingComponent as any).componentData) {
        const categoryData = (matchingComponent as any).componentData as Category[];
        setCategories(categoryData.sort((a, b) => a.rank - b.rank));
      } else {
        setCategories([]);
      }

      setIsLoading(false);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      setError('Failed to load categories');
      setIsLoading(false);
    }
  }, [selectedSuperCategory]);

  return { categories, isLoading, error };
};