import React from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { useCategoryStore } from '../store/useCategoryStore';
import { styles } from './SubCategoryPills.styles';
import { Subcategory } from '../types';

interface SubcategoryPillsProps {
  subcategories?: Subcategory[];
  selectedSubcategory?: Subcategory | null;
  onSubcategorySelect?: (subcategory: Subcategory | null) => void;
}

export const SubcategoryPills: React.FC<SubcategoryPillsProps> = ({
  subcategories = [],
  selectedSubcategory,
  onSubcategorySelect,
}) => {
  const setSelectedSubcategory = useCategoryStore(
    (state) => state.setSelectedSubcategory
  );

  const handlePress = (subcategory: Subcategory) => {
    if (selectedSubcategory?.id === subcategory.id) {
      setSelectedSubcategory(null);
      if (onSubcategorySelect) {
        onSubcategorySelect(null);
      }
    } else {
      setSelectedSubcategory(subcategory);
      if (onSubcategorySelect) {
        onSubcategorySelect(subcategory);
      }
    }
  };

  if (!subcategories?.length) {
    return null;
  }

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        scrollEnabled={true}
      >
        {subcategories.map((subcategory) => {
          const isSelected = selectedSubcategory?.id === subcategory.id;

          return (
            <TouchableOpacity
              key={subcategory.id}
              onPress={() => handlePress(subcategory)}
              style={[styles.pill, isSelected && styles.activePill]}
            >
              <Text
                style={[styles.pillText, isSelected && styles.activePillText]}
              >
                {subcategory.displayText}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};
