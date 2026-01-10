import React from 'react';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { ArrowLeft, ChevronDown, Search, Mic } from 'lucide-react-native';
import { useCategoryStore } from '../store/useCategoryStore';
import { styles } from './Header.styles';
import { SuperCategory } from '../types';

interface HeaderProps {
  onBack?: () => void;
  selectedSuperCategory?: SuperCategory | null;
  onModalOpen?: () => void;
  onSearchPress?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onBack = () => {},
  selectedSuperCategory,
  onModalOpen,
  onSearchPress,
}) => {
  const toggleModal = useCategoryStore((state) => state.toggleModal);
  const handleModalOpen = onModalOpen || toggleModal;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.topRow}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity onPress={handleModalOpen} style={styles.titleContainer}>
          <Text style={styles.title}>
            {selectedSuperCategory?.categoryName || 'Select Category'}
          </Text>
          <ChevronDown size={16} color="#333" />
        </TouchableOpacity>

        <View style={styles.rightIcons}>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={onSearchPress}
          >
            <Search size={22} color="#333" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
