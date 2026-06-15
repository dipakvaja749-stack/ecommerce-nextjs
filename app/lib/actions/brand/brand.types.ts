export interface CreateBrandPayload {
  name: string;
  image?: string;
}

export interface UpdateBrandPayload {
  name?: string;
  image?: string;
}