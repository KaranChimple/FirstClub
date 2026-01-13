
export interface SuperCategory {
    categoryType: string;
    ctaId: string;
    displayAssetUrl: string;
    rank: number;
    categoryName: string;
    categoryId: string;
    widgetType: string;
}


export interface Category {
    categoryType: string;
    ctaId: string;
    ctaType?: string;
    pageType?: string;
    displayAssetUrl: string;
    displayName: string;
    rank: number;
    categoryId: string;
    widgetType: string;
}


export interface Subcategory {
    id: string;
    imageUrl: string;
    displayText: string;
}


export interface ProductPrice {
    mrp: number;
    oneTimePrice: {
        memberPrice: number;
        nonMemberPrice: number;
    };
    subscriptionPrice: Record<string, unknown>;
}

export interface ProductInventory {
    inStock: boolean;
    remainingQuantity: number;
}

export interface ProductAsset {
    id: string;
    cdnBaseUrl: string;
}

export interface ProductListing {
    fsn: string;
    productRank: number;
    listingId: string;
    name: string;
    displayName: string;
    displayAssetUrl: string;
    firstClubApproved: boolean;
    quantity: string;
    packagingForm: string | null;
    markerImageCallOut: {
        callOut?: string;
    } | null;
    markerTextCallOut: {
        callOut?: string;
    } | null;
    assets: ProductAsset[];
    superCategory: {
        id: string;
        name: string;
    };
    category: {
        id: string;
        name: string;
    };
    subcategory: {
        id: string;
        name: string;
    };
    price: ProductPrice;
    inventory: ProductInventory;
    vertical: string;
}


export interface CartItem {
    product: ProductListing;
    quantity: number;
}


export interface CartState {
    cart: CartItem[];
    addToCart: (product: ProductListing) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    getCartTotal: () => number;
    getCartSavings: () => number;
    getCartItemCount: () => number;
    getItemQuantity: (productId: string) => number;
}


export interface CategoryState {
    selectedSuperCategory: SuperCategory | null;
    selectedCategory: Category | null;
    selectedSubcategory: Subcategory | null;
    isModalOpen: boolean;
    setSelectedSuperCategory: (category: SuperCategory | null) => void;
    setSelectedCategory: (category: Category | null) => void;
    setSelectedSubcategory: (subcategory: Subcategory | null) => void;
    setIsModalOpen: (isOpen: boolean) => void;
    toggleModal: () => void;
    openModal: () => void;
    closeModal: () => void;
    resetSelections: () => void;
}


export interface CategoryComponentData {
    componentData: Category[];
    data: {
        title: string;
    };
}

export interface ListingComponentData {
    subcategories: Subcategory[];
}

export interface ProductListingComponentData {
    productListings: ProductListing[];
}

export interface ListingNavigationParams {
    superCategoryId?: string;
    categoryId?: string;
}