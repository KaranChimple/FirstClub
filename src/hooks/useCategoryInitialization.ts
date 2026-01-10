import { useEffect } from 'react';
import { useCategoryStore } from '../store/useCategoryStore';
import { SuperCategory, Category, Subcategory } from '../types';

interface UseCategoryInitializationProps {
    superCategories: SuperCategory[];
    categories: Category[];
    subcategories: Subcategory[];
    selectedSuperCategory: SuperCategory | null;
    selectedCategory: Category | null;
}

export const useCategoryInitialization = ({
    superCategories,
    categories,
    subcategories,
    selectedSuperCategory,
    selectedCategory,
}: UseCategoryInitializationProps) => {
    const {
        setSelectedSuperCategory,
        setSelectedCategory,
        setSelectedSubcategory,
    } = useCategoryStore();

    useEffect(() => {
        if (superCategories.length > 0 && !selectedSuperCategory) {
            const fruitsAndVegetables = superCategories.find(
                sc => sc.categoryName === 'Fruits & Vegetables'
            );
            setSelectedSuperCategory(fruitsAndVegetables || superCategories[0]);
        }
    }, [superCategories, selectedSuperCategory, setSelectedSuperCategory]);

    useEffect(() => {
        if (categories.length > 0) {
            const currentSelectedCategory =
                useCategoryStore.getState().selectedCategory;
            const firstCategory = categories[0];
            if (
                !currentSelectedCategory ||
                !categories.some(
                    cat => cat.categoryId === currentSelectedCategory.categoryId,
                )
            ) {
                setSelectedCategory(firstCategory);
            }
        } else {
            const currentSelectedCategory =
                useCategoryStore.getState().selectedCategory;
            if (currentSelectedCategory) {
                setSelectedCategory(null);
            }
        }
    }, [categories, selectedSuperCategory?.categoryId, setSelectedCategory]);

    useEffect(() => {
        if (subcategories.length > 0) {
            const currentSelectedSubcategory =
                useCategoryStore.getState().selectedSubcategory;
            const firstSubcategory = subcategories[0];
            if (
                !currentSelectedSubcategory ||
                !subcategories.some(sub => sub.id === currentSelectedSubcategory.id)
            ) {
                setSelectedSubcategory(firstSubcategory);
            }
        } else {
            const currentSelectedSubcategory =
                useCategoryStore.getState().selectedSubcategory;
            if (currentSelectedSubcategory) {
                setSelectedSubcategory(null);
            }
        }
    }, [subcategories, selectedCategory?.categoryId, setSelectedSubcategory]);
};
