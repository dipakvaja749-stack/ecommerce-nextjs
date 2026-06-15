import  api  from "@/app/lib/axios";
import { OrderStats } from "@/types/ordertypes";
import { Order, OrderStatus } from "@prisma/client";

// ── Types ──────────────────────────────────────────────────────────────────────

export interface Product {
  id: string; name: string; slug: string;
  description?: string; sku: string;
  price: number; stock: number; image?: string;
  category?: { id: string; name: string; slug: string };
  brand?:    { id: string; name: string; slug: string; logo?: string };
  createdAt: string; updatedAt: string;
}

export interface ProductsResponse {
  success: boolean;
  products: Product[];
  pagination: { total: number; page: number; limit: number; totalPages: number };
  filters?: Record<string, unknown>;
}

export interface Category {
  id: string; name: string; slug: string;
  description?: string; image?: string;
  createdAt: string; updatedAt: string;
  _count?: { products: number };
}

export interface Brand {
  id: string; name: string; slug: string;
  image?: string; logo?: string;
  createdAt: string; updatedAt: string;
}

export interface CartItem {
  id: string; productId: string; quantity: number;
  product: Product;
}

export interface WishlistItem {
  id: string; productId: string; product: Product;
}

export interface ProductFilters {
  page?: number; limit?: number; search?: string;
  category?: string; brand?: string;
  minPrice?: number; maxPrice?: number;
  sort?: string;
}
// ── Hero Types ─────────────────────────────────────────────

export interface Hero {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  link?: string;

  type:
    | "FESTIVAL"
    | "DEAL"
    | "FEATURED"
    | "TRENDING"
    | "NEW_ARRIVAL";

  isActive: boolean;
  priority: number;

  startDate?: string | null;
  endDate?: string | null;

  createdAt: string;
  updatedAt: string;
}

// ── Product APIs ───────────────────────────────────────────────────────────────

export const productApi = {
  getAll: (filters: ProductFilters = {}) =>
    api.get<ProductsResponse>("/api/products", { params: filters }).then((r) => r.data),

  getById: (id: string) =>
    api.get<{ success: boolean; product: Product }>(`/api/products/${id}`).then((r) => r.data),

  getBySlug: (slug: string) =>
    api.get<{ success: boolean; product: Product }>(`/api/products/${slug}`).then((r) => r.data),
};

// ── Category APIs ──────────────────────────────────────────────────────────────

export const categoryApi = {
  getAll: () =>
    api.get<{ success: boolean; categories: Category[] }>("/api/categories").then((r) => r.data),

  getById: (id: string) =>
    api.get<{ success: boolean; category: Category }>(`/api/categories/${id}`).then((r) => r.data),
};

// ── Brand APIs ─────────────────────────────────────────────────────────────────

export const brandApi = {
  getAll: () =>
    api.get<{ success: boolean; data: Brand[] }>("/api/brands").then((r) => r.data),

  getById: (id: string) =>
    api.get<{ success: boolean; data: Brand }>(`/api/brands/${id}`).then((r) => r.data),
};

// ── Cart APIs ──────────────────────────────────────────────────────────────────

export const cartApi = {
  get: () =>
    api.get<{ success: boolean; cart: CartItem[] }>("/api/cart").then((r) => r.data),

  add: (productId: string, quantity = 1) =>
    api.post<{ success: boolean; message: string }>("/api/cart", { productId, quantity }).then((r) => r.data),

  update: (itemId: string, quantity: number) =>
    api.patch<{ success: boolean; message: string }>(`/api/cart/${itemId}`, { quantity }).then((r) => r.data),

  remove: (itemId: string) =>
    api.delete<{ success: boolean; message: string }>(`/api/cart/${itemId}`).then((r) => r.data),
};

// ── Wishlist API ─────────────────────────────────────────

export const wishlistApi = {
  get: async () => {
    const res = await api.get("/api/wishlist");
    return res.data;
  },

  add: async (productId: string) => {
    const res = await api.post("/api/wishlist", {
      productId,
    });

    return res.data;
  },

  remove: async (itemId: string) => {
    const res = await api.delete(`/api/wishlist/${itemId}`);
    return res.data;
  },
};

// ── Order APIs ─────────────────────────────────────────────────────────────────

// export const orderApi = {
//   create: (data: Record<string, unknown>) =>
//     api.post<{ success: boolean; order: unknown }>("/api/orders", data).then((r) => r.data),

//   getAll: () =>
//     api.get<{ success: boolean; orders: unknown[] }>("/api/orders").then((r) => r.data),
// };
export const orderApi = {
  create: (data: Record<string, unknown>) =>
    api.post<{ success: boolean; order: unknown }>("/api/orders", data).then((r) => r.data),

  // યુઝરના પોતાના ઓર્ડર્સ માટે
  getAll: () =>
    api.get<{ success: boolean; orders: unknown[] }>("/api/orders").then((r) => r.data),

  // એડમિન માટે બધા જ ઓર્ડર્સ ફેચ કરવા
  getAdminOrders: () =>
    api.get<{ success: boolean; orders: Order[] }>("/api/admin/orders").then((r) => r.data),

  // ડેશબોર્ડ કાઉન્ટ્સ અને રેવન્યુ સ્ટેટ્સ માટે
  getAdminStats: () =>
    api.get<{ success: boolean; stats: OrderStats }>("/api/admin/orders/stats").then((r) => r.data),

  // ઓર્ડરનું સ્ટેટ્સ (Processing, Shipped, Delivered) બદલવા માટે
  updateStatus: (orderId: string, orderStatus: OrderStatus) =>
    api.patch<{ success: boolean; order: Order }>(`/api/admin/orders/${orderId}`, { orderStatus }).then((r) => r.data),
};

// ── Auth APIs ──────────────────────────────────────────────────────────────────

export interface AuthUser {
  id: string; name: string; email: string; role: string;
}

export const authApi = {
  login: (email: string, password: string) =>
    api.post<{ success: boolean; token: string; user: AuthUser }>("/api/auth/login", { email, password }).then((r) => r.data),

  register: (name: string, email: string, password: string) =>
    api.post<{ success: boolean; token: string; user: AuthUser }>("/api/auth/register", { name, email, password }).then((r) => r.data),
};
// ── Hero APIs ─────────────────────────────────────────────

export const heroApi = {

  getAll: () =>
    api
      .get<{ success: boolean; data: Hero[] }>("/api/hero")
      .then((r) => r.data),

};