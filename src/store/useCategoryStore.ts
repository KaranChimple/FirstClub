import { create } from 'zustand';
import { CategoryState, ProductListing } from '../types';

export const useCategoryStore = create<CategoryState>((set, get) => ({
    selectedSuperCategory: null,
    selectedCategory: null,
    selectedSubcategory: null,
    isModalOpen: false,
    cart: [],

    setSelectedSuperCategory: (superCategory) =>
        set({
            selectedSuperCategory: superCategory,
            selectedCategory: null, // Will be set by CategoryListingScreen when categories load
            selectedSubcategory: null,
        }),

    setSelectedCategory: (category) =>
        set({
            selectedCategory: category,
            selectedSubcategory: null, // Will be set when subcategories load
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

    addToCart: (product: ProductListing) =>
        set((state) => {
            const existingItem = state.cart.find(
                (item) => item.product.listingId === product.listingId
            );
            if (existingItem) {
                return {
                    cart: state.cart.map((item) =>
                        item.product.listingId === product.listingId
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                };
            }
            return { cart: [...state.cart, { product, quantity: 1 }] };
        }),

    removeFromCart: (productId: string) =>
        set((state) => ({
            cart: state.cart.filter((item) => item.product.listingId !== productId),
        })),

    updateQuantity: (productId: string, quantity: number) =>
        set((state) => ({
            cart:
                quantity <= 0
                    ? state.cart.filter((item) => item.product.listingId !== productId)
                    : state.cart.map((item) =>
                        item.product.listingId === productId
                            ? { ...item, quantity }
                            : item
                    ),
        })),

    getCartTotal: () => {
        const state = get();
        return state.cart.reduce(
            (total, item) =>
                total + item.product.price.oneTimePrice.memberPrice * item.quantity,
            0
        );
    },

    getCartSavings: () => {
        const state = get();
        return state.cart.reduce((savings, item) => {
            const mrp = item.product.price.mrp || 0;
            const memberPrice = item.product.price.oneTimePrice.memberPrice;
            if (mrp > memberPrice) {
                return savings + (mrp - memberPrice) * item.quantity;
            }
            return savings;
        }, 0);
    },

    getCartItemCount: () => {
        const state = get();
        return state.cart.reduce((count, item) => count + item.quantity, 0);
    },
}));
