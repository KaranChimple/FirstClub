import React, { useState } from 'react';
import { StatusBar, StyleSheet, View, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import CategoryListingScreen from './src/screens/CategoryListingScreen';
import CartScreen from './src/screens/CartScreen';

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
  const [currentScreen, setCurrentScreen] = useState('listing'); // 'listing' | 'cart'

  const navigateToCart = () => {
    setCurrentScreen('cart');
  };

  const navigateToHome = () => {
    setCurrentScreen('listing');
  };

  return (
    <View style={styles.container}>
      {currentScreen === 'listing' ? (
        <CategoryListingScreen onNavigateToCart={navigateToCart} />
      ) : (
        <CartScreen onBack={navigateToHome} />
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
