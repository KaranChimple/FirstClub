import React from 'react';
import { View, FlatList, ActivityIndicator, Text } from 'react-native';
import { ProductCard } from './ProductCard';
import { styles } from './ProductGrid.styles';
import { ProductListing } from '../types';

interface ProductGridProps {
  products?: ProductListing[];
  isLoading?: boolean;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products = [],
  isLoading = false,
}) => {
  if (isLoading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#1B4B33" />
      </View>
    );
  }

  if (!products?.length) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No products found</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: ProductListing }) => (
    <ProductCard product={item} />
  );

  return (
    <FlatList
      data={products}
      renderItem={renderItem}
      keyExtractor={(item) => item.listingId}
      numColumns={2}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    />
  );
};
