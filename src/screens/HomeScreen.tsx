import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSuperCategories } from '../hooks/useSuperCategories';
import { useCategories } from '../hooks/useCategories';
import { SuperCategory, Category } from '../types';
import { DEFAULT_SUPER_CATEGORY } from '../constants';
import { styles } from './HomeScreen.styles';

interface HomeScreenProps {
  onNavigateToListing: (params: {
    superCategoryId?: string;
    categoryId?: string;
  }) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onNavigateToListing,
}) => {
  const { superCategories } = useSuperCategories();

  const quickAccessSuperCategory = superCategories.find(
    sc => sc.categoryName === DEFAULT_SUPER_CATEGORY,
  );
  const { categories } = useCategories(quickAccessSuperCategory || null);

  const handleSuperCategoryPress = (superCategory: SuperCategory) => {
    onNavigateToListing({ superCategoryId: superCategory.categoryId });
  };

  const handleCategoryPress = (category: Category) => {
    onNavigateToListing({ categoryId: category.categoryId });
  };

  const getValidImageUrl = (url: string) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return url;
    }
    return `https://${url.startsWith('//') ? url.substring(2) : url}`;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>FirstClub</Text>
        <Text style={styles.headerSubtitle}>
          Fresh groceries delivered to your door
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Browse by Category</Text>
          <View style={styles.bannerGrid}>
            {superCategories.map(superCategory => (
              <TouchableOpacity
                key={superCategory.categoryId}
                style={[styles.bannerButton, styles.superCategoryBanner]}
                onPress={() => handleSuperCategoryPress(superCategory)}
                activeOpacity={0.7}
              >
                <Image
                  source={{ uri: getValidImageUrl(superCategory.displayAssetUrl) }}
                  style={styles.categoryImage}
                  resizeMode="contain"
                />
                <Text style={styles.bannerText}>
                  {superCategory.categoryName}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {categories.length > 0 && quickAccessSuperCategory && (
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>
              Quick Access - {quickAccessSuperCategory.categoryName}
            </Text>
            <View style={styles.bannerGrid}>
              {categories.slice(0, 6).map(category => (
                <TouchableOpacity
                  key={category.categoryId}
                  style={[styles.bannerButton, styles.categoryBanner]}
                  onPress={() => handleCategoryPress(category)}
                  activeOpacity={0.7}
                >
                  <Image
                    source={{ uri: getValidImageUrl(category.displayAssetUrl) }}
                    style={styles.categoryImage}
                    resizeMode="contain"
                  />
                  <Text style={styles.bannerText}>
                    {category.displayName || category.categoryId}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};



