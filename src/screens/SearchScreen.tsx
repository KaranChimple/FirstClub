import React from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Search, X } from 'lucide-react-native';
import { useSearch } from '../hooks/useSearch';
import { ProductCard } from '../components/ProductCard';
import { CartBar } from '../components/CartBar';
import { styles } from './SearchScreen.styles';

interface SearchScreenProps {
  onBack: () => void;
  onNavigateToCart: () => void;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({ onBack, onNavigateToCart }) => {
  const { searchQuery, setSearchQuery, filteredProducts, clearSearch } = useSearch();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <ArrowLeft size={24} color="#1B4B33" />
        </TouchableOpacity>

        <View style={styles.searchContainer}>
          <Search size={20} color="#1B4B33" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for products..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={clearSearch} style={styles.clearButton}>
              <X size={20} color="#1B4B33" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {searchQuery.trim() === '' ? (
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <Search size={64} color="#D1D5DB" />
          </View>
          <Text style={styles.emptyText}>
            Search for products by name or category
          </Text>
        </View>
      ) : filteredProducts.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.noResultsText}>No products found</Text>
          <Text style={styles.noResultsSubtext}>
            Try searching with different keywords
          </Text>
        </View>
      ) : (
        <View style={styles.resultsContainer}>
          <View style={styles.resultsHeader}>
            <Text style={styles.resultsCount}>
              {filteredProducts.length} {filteredProducts.length === 1 ? 'result' : 'results'} found
            </Text>
          </View>
          <FlatList
            data={filteredProducts}
            renderItem={({ item }) => <ProductCard product={item} />}
            keyExtractor={(item) => item.listingId}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        </View>
      )}
      
      <CartBar onViewCart={onNavigateToCart} />
      </View>
    </SafeAreaView>
  );
};

