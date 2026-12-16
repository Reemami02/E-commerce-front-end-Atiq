import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { env } from '../../../../environments/env';
import { IResponse } from '../model/response.interface';
import { ICreateOrder, IOrder, OrderStatus } from '../model/order.model';

@Service()
export class OrderService {
  private apiURL = env.apiURL + 'order';
  private _http = inject(HttpClient);

  createOrder(body: ICreateOrder) {
    return this._http.post<IResponse<IOrder>>(this.apiURL, body);
  }

  getMyOrders() {
    return this._http.get<IResponse<IOrder[]>>(this.apiURL + '/my-orders');
  }

  getLastOrders() {
    return this._http.get<IResponse<IOrder[]>>(this.apiURL + '/last-orders');
  }

  // admin
  getAllOrders() {
    return this._http.get<IResponse<IOrder[]>>(this.apiURL);
  }

  getOrderById(id: string) {
    return this._http.get<IResponse<IOrder>>(`${this.apiURL}/${id}`);
  }

  updateStatus(id: string, status: OrderStatus) {
    return this._http.put<IResponse<IOrder>>(`${this.apiURL}/${id}/status`, { status });
  }
}
