export interface ICartProduct {
  _id: string;
  name: string;
  price: number;
  image?: string;
  slug: string;
  stock?: number;
}

export interface ICartItem {
  // when the product is deleted/unavailable the API returns only its id
  productId: ICartProduct | string;
  quantity: number;
  oldPrice?: number;
  currentPrice?: number;
  productPrice?: number;
  isPriceChanged?: boolean;
  isAvailable?: boolean;
  message?: string;
}

export interface ICart {
  _id?: string;
  userId?: string;
  items: ICartItem[];
  totalPrice: number;
}

// a product kept in the browser while the visitor is not logged in
export interface IGuestCartItem {
  product: ICartProduct;
  quantity: number;
}
