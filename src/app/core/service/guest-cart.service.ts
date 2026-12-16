import { inject, Service } from '@angular/core';
import { catchError, concat, EMPTY, Observable, of, tap, toArray } from 'rxjs';
import { ICart, ICartProduct, IGuestCartItem } from '../model/cart.model';
import { CartService } from './cart.service';

// cart of a visitor who is not logged in: it lives in the browser (localStorage)
// and is moved to the real cart when the visitor logs in
@Service()
export class GuestCartService {
  private _cart = inject(CartService);
  private storageKey = 'guestCart';

  getItems(): IGuestCartItem[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? (JSON.parse(raw) as IGuestCartItem[]) : [];
    } catch {
      return [];
    }
  }

  // same shape as the api cart, so the cart page can show both the same way
  toCart(): ICart {
    const items = this.getItems().map((i) => ({
      productId: i.product,
      quantity: i.quantity,
      currentPrice: i.product.price,
      productPrice: i.product.price,
      isAvailable: true,
    }));

    let totalPrice = 0;
    for (const item of this.getItems()) totalPrice += item.product.price * item.quantity;

    return { items, totalPrice };
  }

  add(product: ICartProduct, quantity: number) {
    const items = this.getItems();
    const found = items.find((i) => i.product._id === product._id);

    if (found) {
      found.product = product;
      found.quantity = this.limit(found.quantity + quantity, product.stock);
    } else {
      items.push({ product, quantity: this.limit(quantity, product.stock) });
    }

    this.save(items);
  }

  increase(productId: string) {
    this.save(
      this.getItems().map((i) =>
        i.product._id === productId
          ? { ...i, quantity: this.limit(i.quantity + 1, i.product.stock) }
          : i,
      ),
    );
  }

  decrease(productId: string) {
    this.save(
      this.getItems()
        .map((i) => (i.product._id === productId ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0),
    );
  }

  remove(productId: string) {
    this.save(this.getItems().filter((i) => i.product._id !== productId));
  }

  clear() {
    this.save([]);
  }

  refreshCount() {
    this._cart.count$.next(this.countPieces(this.getItems()));
  }

  // after login: add every saved product to the real cart, then forget the local one
  merge(): Observable<unknown> {
    const items = this.getItems();
    if (items.length === 0) return of(null);

    const calls = items.map((i) =>
      this._cart.addToCart(i.product._id, i.quantity).pipe(catchError(() => EMPTY)),
    );

    return concat(...calls).pipe(
      toArray(),
      tap(() => localStorage.removeItem(this.storageKey)),
    );
  }

  private limit(quantity: number, stock?: number): number {
    return stock !== undefined && stock > 0 ? Math.min(quantity, stock) : quantity;
  }

  private countPieces(items: IGuestCartItem[]): number {
    let total = 0;
    for (const item of items) total += item.quantity;
    return total;
  }

  private save(items: IGuestCartItem[]) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(items));
    } catch {
      // storage can be full or blocked: the cart simply is not kept
    }
    this._cart.count$.next(this.countPieces(items));
  }
}
