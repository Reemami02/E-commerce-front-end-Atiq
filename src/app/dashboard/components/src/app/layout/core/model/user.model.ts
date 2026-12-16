export interface IAddress {
  _id: string;
  label: 'home' | 'work' | 'others';
  address: string;
  isDefault: boolean;
  isDeleted?: boolean;
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
  age?: number;
  role: string;
  isActive?: boolean;
  isDeleted?: boolean;
  address?: IAddress[];
  createdAt?: string;
}
