import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ShoppingCart, ChevronRight } from 'lucide-react-native';
import { useCart } from '../hooks/useCart';
import { styles } from './CartBar.styles';

interface CartBarProps {
  onViewCart?: () => void;
}

export const CartBar: React.FC<CartBarProps> = ({ onViewCart }) => {
  const { cartTotal, cartItemCount, cartSavings } = useCart();
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 12);

  if (cartItemCount === 0) {
    return null;
  }

  return (
    <View style={[styles.container, { bottom: bottomPadding + 12 }]}>
      <View style={styles.leftContent}>
        <View style={styles.imageContainer}>
          <ShoppingCart size={20} color="#1B4B33" fill="#1B4B33" />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.itemsText}>
            {cartItemCount} {cartItemCount === 1 ? 'Item' : 'Items'} added
          </Text>
          {cartSavings > 0 ? (
            <Text style={styles.savingsText}>
              You saved ₹{cartSavings.toFixed(0)} on this order
            </Text>
          ) : (
            <Text style={styles.totalSimpleText}>₹{cartTotal.toFixed(0)}</Text>
          )}
        </View>
      </View>

      <TouchableOpacity style={styles.viewCartButton} onPress={onViewCart}>
        <Text style={styles.viewCartText}>View Cart</Text>
        <ChevronRight size={16} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};
