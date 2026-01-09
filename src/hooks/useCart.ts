import { useCategoryStore } from '../store/useCategoryStore';
import { CartItem } from '../types';

export const useCart = () => {
    const cart = useCategoryStore((state) => state.cart);
    const addToCart = useCategoryStore((state) => state.addToCart);
    const removeFromCart = useCategoryStore((state) => state.removeFromCart);
    const updateQuantity = useCategoryStore((state) => state.updateQuantity);

    const cartTotal = cart.reduce(
        (total: number, item: CartItem) =>
            total + item.product.price.oneTimePrice.memberPrice * item.quantity,
        0
    );

    const cartItemCount = cart.reduce(
        (count: number, item: CartItem) => count + item.quantity,
        0
    );

    const getItemQuantity = (productId: string): number => {
        const item = cart.find((i: CartItem) => i.product.listingId === productId);
        return item?.quantity || 0;
    };

    const cartSavings = cart.reduce((savings, item) => {
        const mrp = item.product.price.mrp || 0;
        const memberPrice = item.product.price.oneTimePrice.memberPrice;
        if (mrp > memberPrice) {
            return savings + (mrp - memberPrice) * item.quantity;
        }
        return savings;
    }, 0);

    return {
        cart,
        cartTotal,
        cartItemCount,
        cartSavings,
        addToCart,
        removeFromCart,
        updateQuantity,
        getItemQuantity,
    };
};
