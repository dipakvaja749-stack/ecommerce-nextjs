// // app/admin/orders/types.ts
// export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
// export type PaymentStatus = 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';

// export interface OrderItem {
//   id: string;
//   productName: string;
//   sku: string;
//   price: number;
//   quantity: number;
//   image?: string;
// }

// export interface OrderTimeline {
//   status: OrderStatus;
//   title: string;
//   description: string;
//   createdAt: string;
// }

// export interface Order {
//   id: string;
//   customerName: string;
//   customerEmail: string;
//   customerPhone: string;
//   shippingAddress: {
//     street: string;
//     city: string;
//     state: string;
//     postalCode: string;
//     country: string;
//   };
//   totalAmount: number;
//   paymentMethod: 'COD' | 'UPI' | 'CARD' | 'NET_BANKING';
//   paymentStatus: PaymentStatus;
//   orderStatus: OrderStatus;
//   totalItems: number;
//   items: OrderItem[];
//   timeline: OrderTimeline[];
//   createdAt: string;
// }

// export interface OrderStats {
//   totalOrders: number;
//   totalRevenue: number;
//   pendingOrders: number;
//   processingOrders: number;
//   shippedOrders: number;
//   deliveredOrders: number;
//   cancelledOrders: number;
// }
export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

export type PaymentStatus =
  | "PENDING"
  | "PAID"
  | "FAILED"
  | "REFUNDED";

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  price: number;
  image?: string;
}

export interface OrderItem {
  id: string;
  quantity: number;
  price: number;

  product: Product;
}

export interface OrderUser {
  name: string;
  email: string;
}

export interface Order {
  id: string;

  totalAmount: number;

  status: OrderStatus;

  paymentMethod: string;

  paymentStatus: PaymentStatus;

  shippingAddress: string;

  phone: string;

  createdAt: string;

  user: OrderUser;

  orderItems: OrderItem[];
}

export interface OrderStats {
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  processingOrders: number;
  shippedOrders: number;
  deliveredOrders: number;
  cancelledOrders: number;
}
