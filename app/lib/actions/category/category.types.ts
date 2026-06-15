export interface Category {
  id: string;
  name: string;
  slug: string;
  image?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateCategoryPayload {
  name: string;
  image?: string;
}

export interface UpdateCategoryPayload {
  name?: string;
  image?: string;
}