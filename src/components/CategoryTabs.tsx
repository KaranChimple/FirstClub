import React, { useRef, useEffect } from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { useCategoryStore } from '../store/useCategoryStore';
import { styles } from './CategoryTabs.styles';
import { Category } from '../types';
import { ESTIMATED_TAB_WIDTH, SCROLL_PADDING } from '../constants';

interface CategoryTabsProps {
  categories?: Category[];
  selectedCategory?: Category | null;
  onCategorySelect?: (category: Category) => void;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  categories = [],
  selectedCategory,
  onCategorySelect,
}) => {
  const scrollViewRef = useRef<ScrollView>(null);
  const setSelectedCategory = useCategoryStore(
    (state) => state.setSelectedCategory
  );

  useEffect(() => {
    if (selectedCategory && categories.length > 0 && scrollViewRef.current) {
      const selectedIndex = categories.findIndex(
        cat => cat.categoryId === selectedCategory.categoryId
      );
      
      if (selectedIndex > 0) {
        const scrollX = (selectedIndex * ESTIMATED_TAB_WIDTH) - SCROLL_PADDING;
        scrollViewRef.current.scrollTo({
          x: Math.max(0, scrollX),
          animated: true,
        });
      } else if (selectedIndex === 0) {
        scrollViewRef.current.scrollTo({ x: 0, animated: true });
      }
    }
  }, [selectedCategory?.categoryId, categories]);

  const handleCategoryPress = (category: Category) => {
    setSelectedCategory(category);
    if (onCategorySelect) {
      onCategorySelect(category);
    }
  };

  if (!categories.length) {
    return null;
  }

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        scrollEnabled={true}
      >
        {categories.map((category) => {
          const isSelected =
            selectedCategory?.categoryId === category.categoryId;

          return (
            <TouchableOpacity
              key={category.categoryId}
              onPress={() => handleCategoryPress(category)}
              style={styles.tab}
            >
              <Text
                style={[styles.tabText, isSelected && styles.activeTabText]}
              >
                {category.displayName}
              </Text>
              {isSelected && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};
