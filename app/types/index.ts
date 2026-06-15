// export enum Role {
//   ADMIN = "ADMIN",
//   MANAGER = "MANAGER",
//   USER = "USER",
//   GUEST = "GUEST",
// }
// export interface User {
//   id: string;
//   name: string;
//   email: string;
//   role: Role;
//   teamid?: string;
//   team?: Team;
//   createdAt: Date;
//   updatedAt: Date;
// }

// export interface Team {
//   id: string;
//   name: string;
//   description?: string | null;
//   code: string;
//   members: User[];
//   createdAt: Date; 
//   updatedAt: Date;
// }
export enum Role {
  SUPER_ADMIN = "SUPER_ADMIN",
  ADMIN = "ADMIN",
  HQ_MANAGER = "HQ_MANAGER",
  OFFICE_MANAGER = "OFFICE_MANAGER",
  WAREHOUSE_MANAGER = "WAREHOUSE_MANAGER",
  SELLER = "SELLER",
  DELIVERY_PARTNER = "DELIVERY_PARTNER",
  CUSTOMER = "CUSTOMER",
}

export interface User {
  id: string;

  name: string;
  email: string;

  role: Role;

  isVerified: boolean;
  isBlocked: boolean;

  createdAt: Date;
  updatedAt: Date;
}

export interface HQ {
  id: string;

  name: string;
  code: string;

  location?: string;

  offices?: Office[];

  createdAt: Date;
  updatedAt: Date;
}

export interface Office {
  id: string;

  name: string;
  code: string;

  location?: string;

  hqId: string;

  hq?: HQ;

  warehouses?: Warehouse[];

  createdAt: Date;
  updatedAt: Date;
}

export interface Warehouse {
  id: string;

  name: string;
  code: string;

  location?: string;

  officeId: string;

  office?: Office;

  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;

  name: string;
  slug: string;

  image?: string;

  createdAt: Date;
  updatedAt: Date;
}

export interface Brand {
  id: string;

  name: string;
  slug: string;

  logo?: string;

  createdAt: Date;
  updatedAt: Date;
}

export interface Product {
  id: string;

  name: string;
  slug: string;

  description?: string;

  sku: string;

  price: number;
  stock: number;

  image?: string;

  categoryId: string;
  category?: Category;

  brandId?: string;
  brand?: Brand;

  createdAt: Date;
  updatedAt: Date;
}

export interface Cart {
  id: string;

  userId: string;

  user?: User;

  items?: CartItem[];

  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  id: string;

  cartId: string;

  cart?: Cart;

  productId: string;

  product?: Product;

  quantity: number;

  createdAt: Date;
  updatedAt: Date;
}

export enum OrderStatus {
  PENDING = "PENDING",
  CONFIRMED = "CONFIRMED",
  PROCESSING = "PROCESSING",
  PACKED = "PACKED",
  SHIPPED = "SHIPPED",
  OUT_FOR_DELIVERY = "OUT_FOR_DELIVERY",
  DELIVERED = "DELIVERED",
  CANCELLED = "CANCELLED",
  RETURNED = "RETURNED",
}

export interface Order {
  id: string;

  userId: string;

  user?: User;

  totalAmount: number;

  status: OrderStatus;

  items?: OrderItem[];

  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  id: string;

  orderId: string;

  order?: Order;

  productId: string;

  product?: Product;

  quantity: number;

  price: number;

  createdAt: Date;
  updatedAt: Date;
}