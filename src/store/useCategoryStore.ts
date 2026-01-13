import { create } from 'zustand';
import { CategoryState } from '../types';

export const useCategoryStore = create<CategoryState>((set) => ({
    selectedSuperCategory: null,
    selectedCategory: null,
    selectedSubcategory: null,
    isModalOpen: false,

    setSelectedSuperCategory: (superCategory) =>
        set({
            selectedSuperCategory: superCategory,
            selectedCategory: null,
            selectedSubcategory: null,
        }),

    setSelectedCategory: (category) =>
        set({
            selectedCategory: category,
            selectedSubcategory: null,
        }),

    setSelectedSubcategory: (subcategory) =>
        set({
            selectedSubcategory: subcategory,
        }),

    setIsModalOpen: (isOpen) => set({ isModalOpen: isOpen }),

    toggleModal: () =>
        set((state) => ({
            isModalOpen: !state.isModalOpen,
        })),

    openModal: () => set({ isModalOpen: true }),
    closeModal: () => set({ isModalOpen: false }),

    resetSelections: () =>
        set({
            selectedSuperCategory: null,
            selectedCategory: null,
            selectedSubcategory: null,
            isModalOpen: false,
        }),
}));

