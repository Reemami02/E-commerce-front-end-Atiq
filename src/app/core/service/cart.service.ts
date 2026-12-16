import { inject, Service } from '@angular/core';
import { env } from '../../../../environments/env';
import { HttpClient } from '@angular/common/http';
import { ICart } from '../model/cart.model';
import { IResponse } from '../model/response.interface';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Service()
export class CartService {
  private apiURL = env.apiURL + 'cart';
  private _http = inject(HttpClient);

  // number of pieces in the cart, shown in the header
  count$ = new BehaviorSubject<number>(0);

  getUserCart(): Observable<IResponse<ICart>> {
    return this._http.get<IResponse<ICart>>(this.apiURL).pipe(tap((res) => this.setCount(res.data)));
  }

  getAllCarts(): Observable<IResponse<ICart[]>> {
    return this._http.get<IResponse<ICart[]>>(`${this.apiURL}/all-carts`);
  }

  addToCart(productId: string, quantity: number): Observable<IResponse<ICart>> {
    return this._http
      .post<IResponse<ICart>>(`${this.apiURL}/add`, { productId, quantity })
      .pipe(tap((res) => this.setCount(res.data)));
  }

  // removes ONE piece of the product (the api decreases the quantity by 1)
  deleteItem(productId: string): Observable<IResponse<ICart>> {
    return this._http
      .delete<IResponse<ICart>>(`${this.apiURL}/${productId}`)
      .pipe(tap((res) => this.setCount(res.data)));
  }

  // saves the current product prices as the cart prices (hides the "price changed" notice)
  acceptPrices(): Observable<IResponse<ICart>> {
    return this._http
      .put<IResponse<ICart>>(`${this.apiURL}/accept-prices`, {})
      .pipe(tap((res) => this.setCount(res.data)));
  }

  clearCart(): Observable<IResponse<ICart>> {
    return this._http.delete<IResponse<ICart>>(this.apiURL).pipe(tap(() => { this.count$.next(0); }));
  }

  refreshCount() {
    this.getUserCart().subscribe({ error: () => { this.count$.next(0); } });
  }

  resetCount() {
    this.count$.next(0);
  }

  private setCount(cart: ICart) {
    let total = 0;
    for (const item of cart.items ?? []) {
      if (item.isAvailable !== false) total += item.quantity;
    }
    this.count$.next(total);
  }
}
