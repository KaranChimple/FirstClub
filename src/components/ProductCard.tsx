import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Plus, Minus } from 'lucide-react-native';
import { useCart } from '../hooks/useCart';
import { styles } from './ProductCard.styles';
import { ProductListing } from '../types';

interface ProductCardProps {
  product: ProductListing;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, updateQuantity, getItemQuantity } = useCart();
  const quantity = getItemQuantity(product.listingId);

  const handleAdd = () => {
    addToCart(product);
  };

  const handleIncrease = () => {
    updateQuantity(product.listingId, quantity + 1);
  };

  const handleDecrease = () => {
    updateQuantity(product.listingId, quantity - 1);
  };

  const discountPercent =
    product.price?.mrp && product.price?.oneTimePrice?.memberPrice
      ? Math.round(
          ((product.price.mrp - product.price.oneTimePrice.memberPrice) /
            product.price.mrp) *
            100
        )
      : 0;

  return (
    <View style={styles.container}>
      <View style={styles.badgesContainer}>
        {product.markerImageCallOut?.callOut ? (
          <View style={styles.calloutBadge}>
            <Text style={styles.calloutText}>
              {product.markerImageCallOut.callOut}
            </Text>
          </View>
        ) : discountPercent > 0 ? (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{discountPercent}% OFF</Text>
          </View>
        ) : null}
      </View>

      <Image
        source={{
          uri: product.displayAssetUrl?.startsWith('http')
            ? product.displayAssetUrl
            : `https://${product.displayAssetUrl}`,
        }}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>
          {product.displayName || product.name}
        </Text>

        <Text style={styles.unit}>{product.quantity}</Text>

        {product.markerTextCallOut?.callOut && (
          <Text style={styles.description} numberOfLines={1}>
            {product.markerTextCallOut.callOut}
          </Text>
        )}

        <View style={styles.priceRow}>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>
              ₹{product.price?.oneTimePrice?.memberPrice || 0}
            </Text>
            {product.price?.mrp &&
              product.price.mrp > product.price.oneTimePrice.memberPrice && (
                <Text style={styles.originalPrice}>₹{product.price.mrp}</Text>
              )}
          </View>

          {quantity === 0 ? (
            <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
              <Plus size={18} color="#1B4B33" />
            </TouchableOpacity>
          ) : (
            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={handleDecrease}
              >
                <Minus size={14} color="#1B4B33" />
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={handleIncrease}
              >
                <Plus size={14} color="#1B4B33" />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};
