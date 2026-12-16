export type OrderStatus =
  | 'Pending'
  | 'Preparing'
  | 'Shipped'
  | 'Delivered'
  | 'Rejected'
  | 'Cancelled by Admin'
  | 'Cancelled by User'
  | 'Refund';

export const ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Preparing',
  'Shipped',
  'Delivered',
  'Rejected',
  'Cancelled by Admin',
  'Cancelled by User',
  'Refund',
];

export interface IOrderProduct {
  _id: string;
  name: string;
  image?: string;
  slug?: string;
}

export interface IOrderItem {
  productId: IOrderProduct | string;
  quantity: number;
  price: number;
}

export interface IOrderUser {
  _id: string;
  name: string;
  email: string;
}

export interface IOrder {
  _id: string;
  userId: IOrderUser | string;
  items: IOrderItem[];
  address: string;
  phone: string;
  total: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt?: string;
}

export interface ICreateOrder {
  address: string;
  phone: string;
}
