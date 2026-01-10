import React, { useState } from 'react';
import { StatusBar, StyleSheet, View, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import CategoryListingScreen from './src/screens/CategoryListingScreen';
import CartScreen from './src/screens/CartScreen';
import { SearchScreen } from './src/screens/SearchScreen';
import { Screen } from './src/constants';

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
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.LISTING);

  const navigateToCart = () => {
    setCurrentScreen(Screen.CART);
  };

  const navigateToSearch = () => {
    setCurrentScreen(Screen.SEARCH);
  };

  const navigateToHome = () => {
    setCurrentScreen(Screen.LISTING);
  };

  return (
    <View style={styles.container}>
      {currentScreen === Screen.LISTING ? (
        <CategoryListingScreen 
          onNavigateToCart={navigateToCart}
          onNavigateToSearch={navigateToSearch}
        />
      ) : currentScreen === Screen.CART ? (
        <CartScreen onBack={navigateToHome} />
      ) : (
        <SearchScreen onBack={navigateToHome} onNavigateToCart={navigateToCart} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
