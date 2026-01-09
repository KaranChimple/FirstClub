import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Minus, Plus, Trash2 } from 'lucide-react-native';
import { useCart } from '../hooks/useCart';
import { CartItem } from '../types';
import { styles } from './CartScreen.styles';

interface CartScreenProps {
  onBack: () => void;
}

const CartScreen = ({ onBack }: CartScreenProps) => {
  const { cart, cartTotal, updateQuantity, removeFromCart } = useCart();

  const handleIncrease = (item: CartItem) => {
    updateQuantity(item.product.listingId, item.quantity + 1);
  };

  const handleDecrease = (item: CartItem) => {
    if (item.quantity > 1) {
      updateQuantity(item.product.listingId, item.quantity - 1);
    } else {
      removeFromCart(item.product.listingId);
    }
  };

  const deliveryFee = cartTotal > 500 ? 0 : 40;
  const platformFee = 10;
  const grandTotal = cartTotal + deliveryFee + platformFee;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Shopping Cart</Text>
        <View style={{ width: 32 }} /> 
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {cart.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Your cart is empty</Text>
            <TouchableOpacity onPress={onBack} style={styles.shopNowButton}>
              <Text style={styles.shopNowText}>Shop Now</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={styles.itemsList}>
              {cart.map((item) => (
                <View key={item.product.listingId} style={styles.cartItem}>
                  <Image
                    source={{
                      uri: item.product.displayAssetUrl?.startsWith('http')
                        ? item.product.displayAssetUrl
                        : `https://${item.product.displayAssetUrl}`,
                    }}
                    style={styles.itemImage}
                    resizeMode="contain"
                  />
                  
                  <View style={styles.itemDetails}>
                    <Text style={styles.itemName} numberOfLines={2}>
                      {item.product.displayName || item.product.name}
                    </Text>
                    <Text style={styles.itemPrice}>
                      ₹{item.product.price?.oneTimePrice?.memberPrice || 0}
                    </Text>
                  </View>

                  <View style={styles.quantityContainer}>
                    <TouchableOpacity
                      style={styles.qtyButton}
                      onPress={() => handleDecrease(item)}
                    >
                      {item.quantity === 1 ? (
                        <Trash2 size={16} color="#EF4444" />
                      ) : (
                        <Minus size={16} color="#1B4B33" />
                      )}
                    </TouchableOpacity>
                    <Text style={styles.quantityText}>{item.quantity}</Text>
                    <TouchableOpacity
                      style={styles.qtyButton}
                      onPress={() => handleIncrease(item)}
                    >
                      <Plus size={16} color="#1B4B33" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>

            <View style={styles.billSection}>
              <Text style={styles.billTitle}>Bill Details</Text>
              
              <View style={styles.billRow}>
                <Text style={styles.billLabel}>Item Total</Text>
                <Text style={styles.billValue}>₹{cartTotal.toFixed(0)}</Text>
              </View>
              
              <View style={styles.billRow}>
                <Text style={styles.billLabel}>Delivery Fee</Text>
                <Text style={styles.billValue}>
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </Text>
              </View>

              <View style={styles.billRow}>
                <Text style={styles.billLabel}>Platform Fee</Text>
                <Text style={styles.billValue}>₹{platformFee}</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.billRowTotal}>
                <Text style={styles.billLabelTotal}>To Pay</Text>
                <Text style={styles.billValueTotal}>₹{grandTotal.toFixed(0)}</Text>
              </View>
            </View>
          </>
        )}
      </ScrollView>

      {cart.length > 0 && (
         <View style={styles.footer}>
            <TouchableOpacity style={styles.payButton}>
               <Text style={styles.payButtonText}>Proceed to Pay</Text>
               <Text style={styles.payButtonTotal}>₹{grandTotal.toFixed(0)}</Text>
            </TouchableOpacity>
         </View>
      )}
    </SafeAreaView>
  );
};

export default CartScreen;
