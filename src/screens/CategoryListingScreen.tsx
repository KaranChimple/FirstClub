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

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { superCategories, isLoading: loadingSuperCategories } =
    useSuperCategories();
  const { categories, isLoading: loadingCategories } = useCategories(
    selectedSuperCategory,
  );
  const {
    subcategories,
    products,
    isLoading: loadingProducts,
  } = useListings(selectedSubcategory?.id || null);

  // Initialize with first super category
  useEffect(() => {
    if (superCategories.length > 0 && !selectedSuperCategory) {
      setSelectedSuperCategory(superCategories[0]);
    }
  }, [superCategories, selectedSuperCategory, setSelectedSuperCategory]);

  // Select first category when categories change and super category changes
  useEffect(() => {
    if (categories.length > 0) {
      // Get current selected category from store to avoid stale closure
      const currentSelectedCategory =
        useCategoryStore.getState().selectedCategory;
      const firstCategory = categories[0];
      // Only reset if:
      // 1. No category is selected, OR
      // 2. Current category is not in the new categories list (super category changed)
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
        // If no categories available, clear selection
        setSelectedCategory(null);
      }
    }
  }, [categories, selectedSuperCategory?.categoryId, setSelectedCategory]);

  // Select first subcategory when subcategories change or category changes
  useEffect(() => {
    if (subcategories.length > 0) {
      // Get current selected subcategory from store to avoid stale closure
      const currentSelectedSubcategory =
        useCategoryStore.getState().selectedSubcategory;
      const firstSubcategory = subcategories[0];
      // Only select first subcategory if:
      // 1. No subcategory is selected, OR
      // 2. Current subcategory is not in the subcategories list (category changed)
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
        // Reset subcategory if no subcategories available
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
