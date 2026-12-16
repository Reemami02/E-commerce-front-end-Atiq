import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { concat, last, Observable } from 'rxjs';
import { ICart, ICartItem } from '../../../core/model/cart.model';
import { IResponse } from '../../../core/model/response.interface';
import { AuthServiceTs } from '../../../core/service/auth-service.ts';
import { CartService } from '../../../core/service/cart.service';
import { GuestCartService } from '../../../core/service/guest-cart.service';
import { PageTitle } from '../../../shared/components/page-title/page-title';
import { Loader } from '../../../shared/components/loader/loader';
import { EmptyState } from '../../../shared/components/empty-state/empty-state';
import { CartItem } from '../../components/cart-item/cart-item';
import { CartSummary } from '../../components/cart-summary/cart-summary';
import { PriceChangeAlert } from '../../components/price-change-alert/price-change-alert';

@Component({
  imports: [RouterLink, PageTitle, Loader, EmptyState, CartItem, CartSummary, PriceChangeAlert],
  selector: 'app-cart',
  templateUrl: './cart.html',
})
export class Cart implements OnInit {
  private _cdr = inject(ChangeDetectorRef);
  private _cartService = inject(CartService);
  private _guestCart = inject(GuestCartService);
  private _auth = inject(AuthServiceTs);

  // not logged in as a customer: the cart is kept in the browser
  guest = !this._auth.checkIfLogedInWithRole('user');

  cart: ICart = { items: [], totalPrice: 0 };
  loading = true;
  busy = false;

  ngOnInit(): void {
    if (this.guest) {
      this.showGuestCart();
      return;
    }

    this._cartService.getUserCart().subscribe({
      next: (res) => {
        this.cart = res.data;
        this.loading = false;
        this._cdr.markForCheck();
      },
      error: () => { this.loading = false; this._cdr.markForCheck(); },
    });
  }

  increase(productId: string) {
    if (this.guest) {
      this._guestCart.increase(productId);
      this.showGuestCart();
      return;
    }

    this.run(this._cartService.addToCart(productId, 1));
  }

  decrease(productId: string) {
    if (this.guest) {
      this._guestCart.decrease(productId);
      this.showGuestCart();
      return;
    }

    this.run(this._cartService.deleteItem(productId));
  }

  // the api removes one piece per call, so remove the whole line piece by piece
  remove(item: ICartItem) {
    const id = typeof item.productId === 'string' ? item.productId : item.productId._id;

    if (this.guest) {
      this._guestCart.remove(id);
      this.showGuestCart();
      return;
    }

    const calls = Array.from({ length: item.quantity }, () => this._cartService.deleteItem(id));
    this.run(concat(...calls).pipe(last()));
  }

  // the user saw the new prices, so they become the saved cart prices
  acceptPrices() {
    this.run(this._cartService.acceptPrices());
  }

  clear() {
    if (this.guest) {
      this._guestCart.clear();
      this.showGuestCart();
      return;
    }

    this.busy = true;
    this._cartService.clearCart().subscribe({
      next: () => {
        this.cart = { items: [], totalPrice: 0 };
        this.busy = false;
        this._cdr.markForCheck();
      },
      error: () => { this.busy = false; this._cdr.markForCheck(); },
    });
  }

  private run(request: Observable<IResponse<ICart>>) {
    this.busy = true;
    request.subscribe({
      next: (res) => {
        this.cart = res.data;
        this.busy = false;
        this._cdr.markForCheck();
      },
      error: () => { this.busy = false; this._cdr.markForCheck(); },
    });
  }

  private showGuestCart() {
    this.cart = this._guestCart.toCart();
    this.loading = false;
  }
}
