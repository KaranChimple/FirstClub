import { useState, useEffect } from 'react';
import type { SuperCategory } from '../types';
import superCategoriesData from '../data/super_categories.json';

export const useSuperCategories = () => {
  const [superCategories, setSuperCategories] = useState<SuperCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const componentMap = superCategoriesData.body.pageResponseDto.componentMap;
      // eslint-disable-next-line dot-notation
      const leftPanelComponent = componentMap['dc76aa05e549cb03a7605b5e7e04564d'];

      if (leftPanelComponent && leftPanelComponent.componentData) {
        const categories = leftPanelComponent.componentData as SuperCategory[];
        setSuperCategories(categories.sort((a, b) => a.rank - b.rank));
      }
      setIsLoading(false);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      setError('Failed to load super categories');
      setIsLoading(false);
    }
  }, []);

  return { superCategories, isLoading, error };
};