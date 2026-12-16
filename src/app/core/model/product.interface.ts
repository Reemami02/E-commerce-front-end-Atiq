
import { ICategory } from './category.interface';

export interface IProduct {
  _id: string;

  name: string;
  description?: string;

  price: number;

  category: ICategory | string;

  image?: string;

  stock: number;

  slug: string;

  type: 'men' | 'women';

  isAvailable: boolean;
  isDeleted: boolean;

  season: 'all' | 'summer' | 'winter';

  isNewArrival: boolean;

  createdAt?: string;
  updatedAt?: string;
}

export interface IProductFilters {
  category?: string;
  type?: 'men' | 'women';
  name?: string;
  priceMin?: number;
  priceMax?: number;
}
