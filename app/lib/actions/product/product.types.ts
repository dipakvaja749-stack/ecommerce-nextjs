export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  image?: string;
  isActive: boolean;

  categoryId: string;
  brandId?: string;

  createdAt: string;
  updatedAt: string;
}

// export interface CreateProductPayload {
//   name: string;
//   description: string;
//   price: number;
//   stock: number;
//   image?: string;

//   categoryId: string;
//   brandId?: string;
// }
// export interface CreateProductPayload {
//   name: string;
//   slug?: string;

//   description: string;

//   price: number;

//   stock: number;
//   sku: string;

//   image?: string;

//   categoryId: string;

//   brandId?: string;
// }
// export interface CreateProductPayload {
//   name: string;

//   slug?: string;

//   description: string;

//   sku: string;

//   price: number;

//   stock: number;

//   image?: string;

//   categoryId: string;

//   brandId?: string;
// }
// export interface CreateProductPayload {
//   name: string;
//   slug?: string;
//   description?: string;

//   sku: string;
//   price: number;
//   stock: number;

//   image?: string;

//   categoryId: string;
//   brandId?: string | null;

//   featured?: boolean;

//   flashSale?: boolean;
//   salePrice?: number | null;
//   flashSaleEnd?: Date | null;
// }



// export type UpdateProductPayload = Partial<CreateProductPayload>
export interface CreateProductPayload {
  name: string;
  slug?: string;
  description?: string;
  sku: string;
  price: number;
  stock: number;
  image?: string;
  categoryId: string;
  brandId?: string | null;

  featured?: boolean;

  flashSale?: boolean;

  salePrice?: number | null;

  flashSaleEnd?: Date | null;
}
export interface UpdateProductPayload {
  name?: string;
  slug?: string;
  description?: string;
  sku?: string;
  price?: number;
  stock?: number;
  image?: string;
  categoryId?: string;
  brandId?: string | null;

  featured?: boolean;

  flashSale?: boolean;

  salePrice?: number | null;

  flashSaleEnd?: Date | null;
}