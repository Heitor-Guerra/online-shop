import type { Category } from "./category";

export interface Item {
  id: number;
  name: string;
  brand: string;
  price: number;
  selled: number;
  stock: number;
  image_url: string;
  categories: Category[];
}

export interface CreateItemRequest {
  name: string;
  brand: string;
  price: number;
  stock: number;
  categoryIds: number[];
}

export interface UpdateItemRequest {
  name?: string;
  brand?: string;
  price?: number;
  stock?: number;
  categoryIds?: number[];
}
