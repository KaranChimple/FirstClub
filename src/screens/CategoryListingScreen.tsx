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
import { styles } from './CategoryListingScreen.styles';

const CategoryListingScreen = ({
  onNavigateToCart,
  onNavigateToSearch,
}: {
  onNavigateToCart: () => void;
  onNavigateToSearch: () => void;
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
    isLoading: loadingCategoryProducts,
  } = useCategoryListings({
    categoryId: selectedCategory?.categoryId || null,
  });

  const { products } = useSubcategoryListings({
    subcategoryId: selectedSubcategory?.id || null,
  });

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
          <ProductGrid products={products} isLoading={loadingCategoryProducts} />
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
