import { useEffect } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCategoryStore } from '../store/useCategoryStore';
import { useSuperCategories } from '../hooks/useSuperCategories';
import { useCategories } from '../hooks/useCategories';
import { useListings } from '../hooks/useListings';
import { Header } from '../components/Header';
import { CategoryTabs } from '../components/CategoryTabs';
import { SubcategoryPills } from '../components/SubCategoryPills';
import { ProductGrid } from '../components/ProductGrid';
import { SuperCategoryModal } from '../components/SuperCategoryModal';
import { CartBar } from '../components/CartBar';
import { styles } from './CategoryListingScreen.styles';

const CategoryListingScreen = ({
  onNavigateToCart,
}: {
  onNavigateToCart: () => void;
}) => {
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

  const { superCategories, isLoading: loadingSuperCategories } =
    useSuperCategories();
  const { categories, isLoading: loadingCategories } = useCategories(
    selectedSuperCategory,
  );
  const {
    subcategories,
    products,
    isLoading: loadingProducts,
  } = useListings({
    selectedSuperCategoryName: selectedSuperCategory?.categoryName || null,
    selectedCategoryName: selectedCategory?.displayName || null,
    selectedSubcategoryId: selectedSubcategory?.id || null,
  });


  useEffect(() => {
    if (superCategories.length > 0 && !selectedSuperCategory) {
      const fruitsAndVegetables = superCategories.find(
        sc => sc.categoryName === 'Fruits & Vegetables'
      );
      setSelectedSuperCategory(fruitsAndVegetables || superCategories[0]);
    }
  }, [superCategories, selectedSuperCategory, setSelectedSuperCategory]);

  useEffect(() => {
    if (categories.length > 0) {
      const currentSelectedCategory =
        useCategoryStore.getState().selectedCategory;
      const firstCategory = categories[0];
      if (
        !currentSelectedCategory ||
        !categories.some(
          cat => cat.categoryId === currentSelectedCategory.categoryId,
        )
      ) {
        setSelectedCategory(firstCategory);
      }
    } else {
      const currentSelectedCategory =
        useCategoryStore.getState().selectedCategory;
      if (currentSelectedCategory) {
        setSelectedCategory(null);
      }
    }
  }, [categories, selectedSuperCategory?.categoryId, setSelectedCategory]);

  useEffect(() => {
    if (subcategories.length > 0) {
      const currentSelectedSubcategory =
        useCategoryStore.getState().selectedSubcategory;
      const firstSubcategory = subcategories[0];
      if (
        !currentSelectedSubcategory ||
        !subcategories.some(sub => sub.id === currentSelectedSubcategory.id)
      ) {
        setSelectedSubcategory(firstSubcategory);
      }
    } else {
      const currentSelectedSubcategory =
        useCategoryStore.getState().selectedSubcategory;
      if (currentSelectedSubcategory) {
        setSelectedSubcategory(null);
      }
    }
  }, [subcategories, selectedCategory?.categoryId, setSelectedSubcategory]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.container}>
        <Header
          selectedSuperCategory={selectedSuperCategory ?? undefined}
          onModalOpen={() => setIsModalOpen(true)}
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
          <ProductGrid products={products} isLoading={loadingProducts} />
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
