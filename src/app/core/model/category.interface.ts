
export interface ICategory {
  _id: string;
  name: string;

  type: 'men' | 'women' | 'all';

  parentCategory: ICategory | string | null;

  isDeleted?: boolean;

  createdAt?: string;
  updatedAt?: string;
}
