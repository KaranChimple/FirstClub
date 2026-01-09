import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { X, Check } from 'lucide-react-native';
import { useCategoryStore } from '../store/useCategoryStore';
import { styles } from './SuperCategoryModal.styles';
import { SuperCategory } from '../types';

interface SuperCategoryModalProps {
  superCategories?: SuperCategory[];
  isOpen?: boolean;
  onClose?: () => void;
  selectedSuperCategory?: SuperCategory | null;
  onSuperCategorySelect?: (category: SuperCategory) => void;
}

export const SuperCategoryModal: React.FC<SuperCategoryModalProps> = ({
  superCategories,
  isOpen = false,
  onClose = () => {},
  selectedSuperCategory,
  onSuperCategorySelect = () => {},
}) => {
  const categoriesList = superCategories || [];
  const setSelectedSuperCategory = useCategoryStore(
    (state) => state.setSelectedSuperCategory
  );

  const handleSelect = (superCategory: SuperCategory) => {
    setSelectedSuperCategory(superCategory);
    onSuperCategorySelect(superCategory);
    onClose();
  };

  return (
    <Modal
      visible={isOpen}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
        <View style={styles.container} onStartShouldSetResponder={() => true}>
          <View style={styles.header}>
            <Text style={styles.title}>Browse Categories</Text>
          </View>

          <ScrollView
            contentContainerStyle={styles.grid}
            showsVerticalScrollIndicator={false}
          >
            {categoriesList.map((item) => {
              const isSelected =
                selectedSuperCategory?.categoryId === item.categoryId;

              return (
                <TouchableOpacity
                  key={item.categoryId}
                  style={styles.item}
                  onPress={() => handleSelect(item)}
                >
                  <View style={styles.imageWrapper}>
                    <View
                      style={[
                        styles.imageContainer,
                        isSelected && styles.selectedImageContainer,
                      ]}
                    >
                      <Image
                        source={{
                          uri: item.displayAssetUrl.startsWith('http')
                            ? item.displayAssetUrl
                            : `https://${item.displayAssetUrl}`,
                        }}
                        style={styles.image}
                        resizeMode="cover"
                      />
                    </View>
                    {isSelected && (
                      <View style={styles.checkmark}>
                        <Check size={14} color="#fff" />
                      </View>
                    )}
                  </View>
                  <Text
                    style={[
                      styles.itemText,
                      isSelected && styles.selectedText,
                    ]}
                    numberOfLines={2}
                  >
                    {item.categoryName}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};
