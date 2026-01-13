import { create } from 'zustand';
import { CartState, ProductListing } from '../types';

export const useCartStore = create<CartState>((set, get) => ({
    cart: [],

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

    clearCart: () => set({ cart: [] }),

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

    getItemQuantity: (productId: string) => {
        const state = get();
        const item = state.cart.find((i) => i.product.listingId === productId);
        return item?.quantity || 0;
    },
}));
