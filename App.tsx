import React, { useState } from 'react';
import { StatusBar, StyleSheet, View, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HomeScreen } from './src/screens/HomeScreen';
import CategoryListingScreen from './src/screens/CategoryListingScreen';
import CartScreen from './src/screens/CartScreen';
import { SearchScreen } from './src/screens/SearchScreen';
import { Screen } from './src/constants';
import { ListingNavigationParams } from './src/types';
import { useCategoryStore } from './src/store/useCategoryStore';
import { useListingStore } from './src/store/useListingStore';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.HOME);
  const [listingParams, setListingParams] = useState<ListingNavigationParams>(
    {},
  );

  const resetCategorySelections = useCategoryStore(
    state => state.resetSelections,
  );
  const clearCategoryProducts = useListingStore(
    state => state.clearCategoryProducts,
  );

  const navigateToHome = () => {
    resetCategorySelections();
    clearCategoryProducts();
    setListingParams({});
    setCurrentScreen(Screen.HOME);
  };

  const navigateToListing = (params: ListingNavigationParams = {}) => {
    resetCategorySelections();
    clearCategoryProducts();
    setListingParams(params);
    setCurrentScreen(Screen.LISTING);
  };

  const navigateToCart = () => {
    setCurrentScreen(Screen.CART);
  };

  const navigateToSearch = () => {
    setCurrentScreen(Screen.SEARCH);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.HOME:
        return <HomeScreen onNavigateToListing={navigateToListing} />;
      case Screen.LISTING:
        return (
          <CategoryListingScreen
            onNavigateToCart={navigateToCart}
            onNavigateToSearch={navigateToSearch}
            onNavigateBack={navigateToHome}
            initialParams={listingParams}
          />
        );
      case Screen.CART:
        return <CartScreen onBack={navigateToHome} />;
      case Screen.SEARCH:
        return (
          <SearchScreen
            onBack={navigateToHome}
            onNavigateToCart={navigateToCart}
          />
        );
      default:
        return <HomeScreen onNavigateToListing={navigateToListing} />;
    }
  };

  return <View style={styles.container}>{renderScreen()}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
