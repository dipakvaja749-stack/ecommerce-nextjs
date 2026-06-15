// ─── Base Types ───────────────────────────────────────────────────────────────

export interface HeroBanner {
  id:        string;
  title:     string;
  subtitle?: string | null;
  image:     string;
  link?:     string | null;
  type:      string;
  priority:  number;
  isActive:  boolean;
  startDate?: string | null;
  endDate?:   string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id:          string;
  name:        string;
  slug:        string;
  description?: string | null;
  image?:       string | null;
  createdAt:   string;
  updatedAt:   string;
  _count?: {
    products: number;
  };
}

export interface Brand {
  id:        string;
  name:      string;
  slug:      string;
  image?:    string | null;
  logo?:     string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id:           string;
  name:         string;
  slug:         string;
  description?: string | null;
  sku:          string;
  price:        number;
  stock:        number;
  image?:       string | null;
  isActive:     boolean;
  featured?:    boolean;
  flashSale?:   boolean;
  soldCount?:   number;
  category?: {
    id:   string;
    name: string;
    slug: string;
  } | null;
  brand?: {
    id:    string;
    name:  string;
    slug:  string;
    logo?: string | null;
  } | null;
  createdAt: string;
  updatedAt: string;
}

// ─── Homepage Data Shape ──────────────────────────────────────────────────────

export interface HomepageData {
  hero:        HeroBanner[];
  flashSale:   Product[];
  featured:    Product[];
  trending:    Product[];
  bestSellers: Product[];
  newArrivals: Product[];
  categories:  Category[];
  brands:      Brand[];
}

// ─── API Response ─────────────────────────────────────────────────────────────

export interface HomepageResponse {
  success: boolean;
  data:    HomepageData;
  message?: string;
}

// ─── Section Prop Types ───────────────────────────────────────────────────────

export interface HeroBannerProps    { data:       HeroBanner[] }
export interface CategoriesProps    { categories: Category[]  }
export interface FlashSaleProps     { products:   Product[]   }
export interface FeaturedProductsProps { products: Product[]  }
export interface BrandShowcaseProps { brands:     Brand[]     }
export interface TopDealsProps      { products:   Product[]   }
export interface TrendingProps      { products:   Product[]   }
export interface NewArrivalsProps   { products:   Product[]   }