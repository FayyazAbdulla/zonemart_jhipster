import { ICategory } from 'app/entities/category/category.model';

export interface IProduct {
  id: number;
  name?: string | null;
  description?: string | null;
  price?: number | null;
  stockQuantity?: number | null;
  sku?: string | null;
  imageUrl?: string | null;
  isActive?: boolean | null;
  relatedProducts?: Pick<IProduct, 'id'>[] | null;
  category?: Pick<ICategory, 'id'> | null;
  relatedTos?: Pick<IProduct, 'id'>[] | null;
}

export type NewProduct = Omit<IProduct, 'id'> & { id: null };
