import { Brand, Category, HeroSection, Product } from "@prisma/client";

export type BannerType = "FESTIVAL" | "DEAL" | "NEW_ARRIVAL" | "SALE" | "BRAND"|"TRENDING";

export interface HeroBanner {
  id:        string;
  title:     string;
  subtitle?: string | null;
  image:     string;
  link?:     string | null;
  type:      BannerType;
  priority:  number;
  isActive:  boolean;
  startDate?: string | null;
  endDate?:   string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateHeroBannerPayload {
  title:     string;
  subtitle?: string;
  image:     string;
  link?:     string;
  type:      BannerType;
  priority:  number;
  isActive:  boolean;
  startDate?: string | null;
  endDate?:   string | null;
}

export type UpdateHeroBannerPayload = Partial<CreateHeroBannerPayload>;

export interface HeroBannerStats {
  total:     number;
  active:    number;
  inactive:  number;
  scheduled: number;
}
export interface FlashSaleProps {
  products: Product[];
  flashSaleEnd?: string | null; // ← add this
}
export interface FlashSaleData {
  products:    Product[];
  flashSaleEnd: string | null;
}

export interface HomepageData {
  hero:         HeroSection[];
  flashSale:    FlashSaleData;   // ← array નહીં, object
  featured:     Product[];
  trending:     Product[];
  bestSellers:  Product[];
  newArrivals:  Product[];
  categories:   Category[];
  brands:       Brand[];
}