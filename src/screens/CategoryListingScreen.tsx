import { useEffect, useRef } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCategoryStore } from '../store/useCategoryStore';
import { useSuperCategories } from '../hooks/useSuperCategories';
import { useCategories } from '../hooks/useCategories';
import { useCategoryListings } from '../hooks/useCategoryListings';
import { useSubcategoryListings } from '../hooks/useSubcategoryListings';
import { useCategoryInitialization } from '../hooks/useCategoryInitialization';
import { Header } from '../components/Header';
import { CategoryTabs } from '../components/CategoryTabs';
import { SubcategoryPills } from '../components/SubCategoryPills';
import { ProductGrid } from '../components/ProductGrid';
import { SuperCategoryModal } from '../components/SuperCategoryModal';
import { CartBar } from '../components/CartBar';
import { ListingNavigationParams } from '../types';
import { styles } from './CategoryListingScreen.styles';

interface CategoryListingScreenProps {
  onNavigateToCart: () => void;
  onNavigateToSearch: () => void;
  onNavigateBack?: () => void;
  initialParams?: ListingNavigationParams;
}

const CategoryListingScreen = ({
  onNavigateToCart,
  onNavigateToSearch,
  onNavigateBack,
  initialParams,
}: CategoryListingScreenProps) => {
  const hasAppliedParams = useRef(false);

  const {
    selectedSuperCategory,
    selectedCategory,
    selectedSubcategory,
    isModalOpen,
    setSelectedSuperCategory,
    setSelectedCategory,
    setSelectedSubcategory,
    setIsModalOpen,
  } = useCategoryStore();

  const { superCategories } = useSuperCategories();
  const { categories, isLoading: loadingCategories } = useCategories(
    selectedSuperCategory,
  );

  const { subcategories, isLoading: loadingCategoryProducts } =
    useCategoryListings({
      categoryId: selectedCategory?.categoryId || null,
    });

  const { products } = useSubcategoryListings({
    categoryId: selectedCategory?.categoryId || null,
    subcategoryId: selectedSubcategory?.id || null,
  });

  useEffect(() => {
    if (hasAppliedParams.current || superCategories.length === 0) {
      return;
    }

    if (initialParams?.superCategoryId) {
      const superCategory = superCategories.find(
        sc => sc.categoryId === initialParams.superCategoryId,
      );
      if (superCategory) {
        setSelectedSuperCategory(superCategory);
        hasAppliedParams.current = true;
      }
    } else if (initialParams?.categoryId && categories.length > 0) {
      const category = categories.find(
        c => c.categoryId === initialParams.categoryId,
      );
      if (category) {
        setSelectedCategory(category);
        hasAppliedParams.current = true;
      }
    }
  }, [
    superCategories,
    categories,
    initialParams,
    setSelectedSuperCategory,
    setSelectedCategory,
  ]);

  useEffect(() => {
    return () => {
      hasAppliedParams.current = false;
    };
  }, []);

  useCategoryInitialization({
    superCategories,
    categories,
    subcategories,
    selectedSuperCategory,
    selectedCategory,
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.container}>
        <Header
          selectedSuperCategory={selectedSuperCategory ?? undefined}
          onModalOpen={() => setIsModalOpen(true)}
          onSearchPress={onNavigateToSearch}
          onBack={onNavigateBack}
        />

        {!loadingCategories && categories.length > 0 && (
          <CategoryTabs
            categories={categories}
            selectedCategory={selectedCategory}
            onCategorySelect={setSelectedCategory}
          />
        )}

        <SubcategoryPills
          subcategories={subcategories}
          selectedSubcategory={selectedSubcategory}
          onSubcategorySelect={setSelectedSubcategory}
        />

        <View style={styles.container}>
          <ProductGrid
            products={products}
            isLoading={loadingCategoryProducts}
          />
        </View>

        <SuperCategoryModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          superCategories={superCategories}
          selectedSuperCategory={selectedSuperCategory}
          onSuperCategorySelect={setSelectedSuperCategory}
        />

        <CartBar onViewCart={onNavigateToCart} />
      </View>
    </SafeAreaView>
  );
};

export default CategoryListingScreen;
