export interface IOverallSales {
  totalSales: number;
  totalQuantity: number;
  totalOrders: number;
}

export interface ITopProduct {
  productId: string;
  name?: string;
  revenue: number;
  quantitySold: number;
}

export interface IMonthlySales {
  _id: { year: number; month: number };
  totalSales: number;
  totalQuantity: number;
}

export interface ISalesReport {
  overallSales: IOverallSales[];
  topProducts: ITopProduct[];
  monthlySales: IMonthlySales[];
}
