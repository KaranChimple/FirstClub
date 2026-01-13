import { useCartStore } from '../store/useCartStore';

export const useCart = () => {
    const cart = useCartStore((state) => state.cart);
    const addToCart = useCartStore((state) => state.addToCart);
    const removeFromCart = useCartStore((state) => state.removeFromCart);
    const updateQuantity = useCartStore((state) => state.updateQuantity);
    const clearCart = useCartStore((state) => state.clearCart);
    const getItemQuantity = useCartStore((state) => state.getItemQuantity);
    const cartTotal = useCartStore((state) => state.getCartTotal)();
    const cartItemCount = useCartStore((state) => state.getCartItemCount)();
    const cartSavings = useCartStore((state) => state.getCartSavings)();

    return {
        cart,
        cartTotal,
        cartItemCount,
        cartSavings,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getItemQuantity,
    };
};
